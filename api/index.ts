// api/index.ts

import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { sql } from "drizzle-orm";
import * as schema from "../src/db/schema";

const db = drizzle(neon(process.env.DATABASE_URL!), { schema });

export default async function handler(req: Request): Promise<Response> {
  try {
    const url = new URL(req.url);
    const pathname = url.pathname;

    // -------------------------
    // GET /api/resources
    // -------------------------
    if (pathname.endsWith("/resources")) {
      const all = await db.select().from(schema.resources);
      return Response.json(all, { status: 200 });
    }

    // -------------------------
    // POST /api/signals
    // -------------------------
    if (pathname.endsWith("/signals") && req.method === "POST") {
      const body = await req.json();
      const { type, lat, lng } = body;

      if (!type) {
        return Response.json({ error: "Missing signal type" }, { status: 400 });
      }

      const result = await db
        .insert(schema.signals)
        .values({
          type,
          lat: lat ?? null,
          lng: lng ?? null,
        })
        .returning();

      return Response.json(result[0], { status: 201 });
    }

    return Response.json({ error: "Not Found" }, { status: 404 });
  } catch (err: any) {
    console.error("API ERROR:", err);
    return Response.json(
      { error: "Server error", detail: err.message ?? String(err) },
      { status: 500 }
    );
  }
}
