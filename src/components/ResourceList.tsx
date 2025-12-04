import React from "react";
import type { Resource } from "../types";

interface Props {
  resources: Resource[];
}

const CATEGORY_LABEL: Record<string, string> = {
  shelter: "Shelter",
  food: "Food",
  medical: "Medical",
  wifi: "WiFi / Charging",
};

export const ResourceList: React.FC<Props> = ({ resources }) => {
  if (!resources.length) {
    return (
      <p className="text-xs text-slate-400">
        No resources added yet. Admin partners can register shelters, food
        banks, clinics, and safe spaces.
      </p>
    );
  }

  return (
    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
      {resources.map((r) => {
        const catLabel = CATEGORY_LABEL[r.category] ?? r.category;
        const q = encodeURIComponent(
          `${r.name} ${r.address ?? ""} ${r.city ?? ""}` // Ensure 'city' is optional
        );
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${q}`;

        return (
          <div
            key={r.id}
            className="rounded-xl border border-slate-700/70 bg-slate-900/60 px-3 py-2 text-xs shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="font-medium text-slate-100 text-[13px]">
                {r.name}
              </div>
              <span className="inline-flex items-center rounded-full border border-slate-600/80 px-2 py-[1px] text-[10px] uppercase tracking-[0.14em] text-slate-300">
                {catLabel}
              </span>
            </div>
            <div className="mt-1 text-[11px] text-slate-400 space-x-1">
              {r.address && <span>{r.address}</span>}
              {r.city && <span>· {r.city}</span>} {/* Ensure 'city' is optional */}
              {r.phone && <span>· {r.phone}</span>}
            </div>
            <div className="mt-1 flex items-center gap-3 text-[11px]">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-aurora-blue hover:text-sky-300 underline underline-offset-2"
              >
                Directions
              </a>
              {r.website && (
                <a
                  href={r.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 hover:text-slate-50 underline underline-offset-2"
                >
                  Website
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
