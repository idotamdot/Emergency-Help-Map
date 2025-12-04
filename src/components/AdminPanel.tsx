import React, { useEffect, useState } from "react";
import type { HelpSignal, SignalType } from "../types";

export const AdminPanel: React.FC = () => {
  const [signals, setSignals] = useState<HelpSignal[]>([]);
  const [loading, setLoading] = useState(false);

  const loadSignals = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/signals");
      const data = await res.json();
      setSignals(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSignals();
  }, []);

  const counts: Record<SignalType, number> = {
    FOOD: 0,
    SHELTER: 0,
    MEDICAL: 0,
    DANGER: 0,
  };

  signals.forEach((s) => {
    if (counts[s.type as SignalType] !== undefined) {
      counts[s.type as SignalType] += 1;
    }
  });

  return (
    <div className="mt-6 rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4 shadow-cosmic-card">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
            Admin Dashboard
          </h2>
          <p className="text-[11px] text-slate-500">
            Anonymous, aggregated signals. Use to understand trends—not to track
            individuals.
          </p>
        </div>
        <button
          onClick={loadSignals}
          disabled={loading}
          className="rounded-full border border-slate-600/70 px-3 py-1 text-[11px] text-slate-100 hover:border-aurora-blue hover:text-aurora-blue transition-colors"
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3 text-center">
        <Stat label="Food needed" value={counts.FOOD} />
        <Stat label="Shelter needed" value={counts.SHELTER} />
        <Stat label="Medical help" value={counts.MEDICAL} />
        <Stat label="Safety concerns" value={counts.DANGER} />
      </div>

      <div className="mt-2 max-h-48 overflow-y-auto text-[11px]">
        {signals.length === 0 && (
          <p className="text-slate-500">No signals yet.</p>
        )}
        {signals.map((s) => (
          <div
            key={s.id}
            className="border-b border-slate-800/80 py-1 flex flex-wrap items-center gap-1"
          >
            <span className="inline-flex items-center rounded-full border border-slate-600/70 px-2 py-[1px] text-[10px] uppercase tracking-[0.14em] text-slate-200">
              {s.type}
            </span>
            <span className="text-slate-400">
              {s.created_at
                ? new Date(s.created_at).toLocaleString()
                : "Unknown time"}
            </span>
            {s.lat != null && s.lng != null && (
              <span className="text-slate-500">
                · ({s.lat.toFixed(3)}, {s.lng.toFixed(3)})
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const Stat: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 px-2 py-2 shadow-sm">
    <div className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
      {label}
    </div>
    <div className="text-lg font-semibold text-slate-50 mt-1">{value}</div>
  </div>
);
