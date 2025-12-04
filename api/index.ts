// api/index.ts
// 🚨 MASTER ONE-FILE BACKEND FOR EMERGENCY HELP MAP
// Fully compatible with Vercel/Netlify/Replit/etc.

import { db } from "../src/db/client";
import { helpSignals, resources } from "../src/db/schema";
import { desc, gt } from "drizzle-orm";

// -------------------------------
// UTILITIES
// -------------------------------

const json = (data: any, init: ResponseInit = {}) =>
  new Response(JSON.stringify(data), {
    ...init,
    headers: { "Content-Type": "application/json", ...(init.headers || {}) },
  });

function now() {
  return new Date().toISOString();
}

async function cleanupOldSignals() {
  const cutoff = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000); // 7 days
  try {
    await db
      .delete(helpSignals)
      .where(gt(helpSignals.createdAt, cutoff.toISOString()));
  } catch {}
}

// -------------------------------
// RATE LIMIT (simple & safe)
// -------------------------------
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 20; // 20 requests per minute per IP
const rateLimitMap = new Map<string, { count: number; time: number }>();

function checkRateLimit(ip: string) {
  const entry = rateLimitMap.get(ip);
  const nowT = Date.now();

  if (!entry) {
    rateLimitMap.set(ip, { count: 1, time: nowT });
    return true;
  }

  // reset window after 1 minute
  if (nowT - entry.time > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, time: nowT });
    return true;
  }

  // too many
  if (entry.count >= RATE_LIMIT_MAX) return false;

  entry.count++;
  return true;
}

// -------------------------------
// MAIN REQUEST ROUTER
// -------------------------------

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const ip = request.headers.get("x-forwarded-for") || "unknown";

    if (!checkRateLimit(ip)) {
      return json({ error: "Too many requests" }, { status: 429 });
    }

    // -------- GET /api/resources --------
    if (url.pathname.endsWith("/resources")) {
      const rows = await db.select().from(resources);
      return json(rows);
    }

    // -------- GET /api/signals --------
    if (url.pathname.endsWith("/signals")) {
      const rows = await db
        .select()
        .from(helpSignals)
        .orderBy(desc(helpSignals.createdAt))
        .limit(200);

      return json(rows);
    }

    // fallback
    return json({ error: "Not found" }, { status: 404 });
  } catch (err: any) {
    return json({ error: "Server error", details: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const url = new URL(request.url);

    const ip = request.headers.get("x-forwarded-for") || "unknown";
    if (!checkRateLimit(ip)) {
      return json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    // Cleanup old signals every so often
    if (Math.random() < 0.05) {
      // 5% chance on POST to keep DB clean
      cleanupOldSignals().catch(() => {});
    }

    // -------- POST /api/signals --------
    if (url.pathname.endsWith("/signals")) {
      const body = await request.json();
      const { type, lat, lng, note } = body;

      if (!type) {
        return json({ error: "Missing signal type" }, { status: 400 });
      }

      const created = await db
        .insert(helpSignals)
        .values({ type, lat, lng, note })
        .returning();

      return json({
        ok: true,
        created: created[0],
        timestamp: now(),
      });
    }

    return json({ error: "Not found" }, { status: 404 });
  } catch (err: any) {
    return json({ error: "S
