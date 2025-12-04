// src/db/schema.ts
import {
  pgTable,
  uuid,
  text,
  timestamp,
  doublePrecision,
} from "drizzle-orm/pg-core";

export const helpSignals = pgTable("help_signals", {
  id: uuid("id").defaultRandom().primaryKey(),
  type: text("type").notNull(), // "FOOD" | "SHELTER" | "MEDICAL" | "DANGER"
  createdAt: timestamp("created_at").defaultNow(),
  lat: doublePrecision("lat"),
  lng: doublePrecision("lng"),
  note: text("note"),
});

export const resources = pgTable("resources", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(), // "food" | "shelter" | etc.
  address: text("address"),
  city: text("city"),
  lat: doublePrecision("lat"),
  lng: doublePrecision("lng"),
  website: text("website"),
  phone: text("phone"),
});
