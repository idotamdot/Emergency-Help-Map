// src/db/schema.ts

import { pgTable, serial, text, real, timestamp } from "drizzle-orm/pg-core";

// =========================
// 💬 Signals Table
// =========================
export const signals = pgTable("signals", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(),      // FOOD | SHELTER | MEDICAL | DANGER
  lat: real("lat"),
  lng: real("lng"),
  created_at: timestamp("created_at").defaultNow(),
});

// =========================
// 📍 Resources Table
// =========================
export const resources = pgTable("resources", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),  // FOODBANK | SHELTER | MEDICAL | WIFI...
  address: text("address"),
  lat: real("lat"),
  lng: real("lng"),
  description: text("description"),
  phone: text("phone"),
  website: text("website"),
});
