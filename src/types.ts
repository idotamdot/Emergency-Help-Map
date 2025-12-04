// =============================================================
// 🌍 Emergency Help Map — Shared Types
// These types are used by both the Frontend and the API backend.
// =============================================================

// 🔥 All valid help signal categories
export type SignalType =
  | "FOOD"
  | "SHELTER"
  | "MEDICAL"
  | "DANGER";

// 📌 Structure of a help signal record
export interface HelpSignal {
  id?: number;          // DB primary key
  type: SignalType;     // Category of request
  lat: number;          // Latitude (optional by design)
  lng: number;          // Longitude
  note?: string;        // Optional user message
  created_at?: string;  // Timestamp from database
}

// 📍 Resource listing for community aid
export interface Resource {
  city: string;
  id?: number;
  name: string;
  category: string;      // "FOODBANK" | "SHELTER" | "MEDICAL" | "WIFI" etc.
  address?: string;
  lat?: number;
  lng?: number;
  description?: string;
  phone?: string;
  website?: string;
}

// 🌐 Generic API response
