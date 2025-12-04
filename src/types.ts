export type SignalType = "FOOD" | "SHELTER" | "MEDICAL" | "DANGER";

export interface HelpSignal {
  id: string;
  type: SignalType;
  createdAt: string | null;
  lat: number | null;
  lng: number | null;
  note: string | null;
}

export interface Resource {
  id: string;
  name: string;
  category: string;
  address?: string | null;
  city?: string | null;
  lat?: number | null;
  lng?: number | null;
  website?: string | null;
  phone?: string | null;
}
