import React, { useEffect, useState } from "react";
import { HelpSignalButtons } from "./components/HelpSignalButtons";
import { ResourceList } from "./components/ResourceList";
import { AdminPanel } from "./components/AdminPanel";
import type { Resource, SignalType } from "./types";
import { AppLayout } from "./layouts/AppLayout";

const SIGNAL_LABELS: Record<SignalType, string> = {
  FOOD: "I need food",
  SHELTER: "I need shelter",
  MEDICAL: "I need medical help",
  DANGER: "I'm not safe",
};

const App: React.FC = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [sending, setSending] = useState(false);
  const [lastLabel, setLastLabel] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [showAdmin, setShowAdmin] = useState(false);

  // Load resources
  useEffect(() => {
    fetch("/api/resources")
      .then((r) => r.json())
      .then(setResources)
      .catch(console.error);
  }, []);

  // Get geolocation for map + signals
  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        // fallback — center US-ish
        setCoords({ lat: 39.5, lng: -98.35 });
      }
    );
  }, []);

  const sendSignal = async (type: SignalType) => {
    try {
      setSending(true);
      let lat = coords?.lat;
      let lng = coords?.lng;

      // If we didn't get coords earlier, try one more time
      if (!lat || !lng) {
        if (navigator.geolocation) {
          await new Promise<void>((resolve) => {
            navigator.geolocation.getCurrentPosition(
              (pos) => {
                lat = pos.coords.latitude;
                lng = pos.coords.longitude;
                resolve();
              },
              () => resolve()
            );
          });
        }
      }

      await fetch("/api/signals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, lat, lng }),
      });

      setLastLabel(SIGNAL_LABELS[type]);
    } catch (err) {
      console.error(err);
      alert("There was a problem sending your signal.");
    } finally {
      setSending(false);
    }
  };

  const mapSrc = (() => {
    if (!coords) {
      return "https://www.google.com/maps/embed?pb=!1m3!2m1!1shelter%20food%20bank%20clinic";
    }
    const { lat, lng } = coords;
    // generic search near the user
    const q = encodeURIComponent("shelter OR food bank OR clinic");
    return `https://www.google.com/maps/embed/v1/search?key=YOUR_GOOGLE_MAPS_EMBED_API_KEY&center=${lat},${lng}&zoom=12&q=${q}`;
  })();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-cosmic-mid to-cosmic-deep text-slate-100">
      {/* Soft aurora halo */}
      <div className="pointer-events-none fixed inset-0 opacity-60 mix-blend-screen">
        <div className="absolute -top-40 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-aurora-blue blur-3xl" />
        <div className="absolute top-1/3 -left-24 h-64 w-64 rounded-full bg-aurora-pink blur-3xl" />
        <div className="absolute bottom-0 -right-24 h-72 w-72 rounded-full bg-aurora-gold blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-5 sm:py-7">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/70 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-slate-300 shadow-cosmic-card/40">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]" />
              Humanitarian Signal Network
            </div>
            <h1 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
              Emergency Help Map
            </h1>
            <p className="mt-1 text-sm text-slate-300 max-w-xl">
              A lightweight, anonymous way to spot nearby help—and give
              communities a live pulse of what support is needed most.
            </p>
          </div>

          <button
            onClick={() => setShowAdmin((v) => !v)}
            className="self-start rounded-full border border-slate-600/70 bg-slate-900/80 px-3 py-1.5 text-[11px] font-medium text-slate-100 hover:border-aurora-blue hover:text-aurora-blue transition-colors shadow-sm"
          >
            {showAdmin ? "Hide admin view" : "Show admin view"}
          </button>
        </header>

        {/* Main grid */}
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          {/* Map Card */}
          <section className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3 sm:p-4 shadow-cosmic-card backdrop-blur-18">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                  Map
                </h2>
                <p className="text-[11px] text-slate-400">
                  Pan, zoom, and tap results for directions. Your name is never
                  attached to your signals.
                </p>
              </div>
            </div>
            <div className="mt-2 overflow-hidden rounded-xl border border-slate-800/80 bg-black/40 shadow-cosmic-soft">
              {/* If you don't want API key yet, replace src with a generic embed */}
              <iframe
                title="Help Map"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>
            <p className="mt-1 text-[10px] text-slate-500">
              Map is provided via Google Maps and is for discovery only. It does
              not replace emergency services.
            </p>
          </section>

          {/* Signals + Resources */}
          <section className="rounded-2xl border border-slate-800/80 bg-slate-950/80 p-3 sm:p-4 shadow-cosmic-card backdrop-blur-18">
            <HelpSignalButtons
              sending={sending}
              lastLabel={lastLabel}
              onSend={sendSignal}
            />

            <div className="mt-4 pt-3 border-t border-slate-800/80">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                    Nearby Resources
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    Curated by admins and partners: shelters, food banks,
                    clinics, and safe spaces.
                  </p>
                </div>
              </div>
              <ResourceList resources={resources} />
            </div>
          </section>
        </div>

        {showAdmin && <AdminPanel />}

        <footer className="mt-6 text-[10px] text-slate-500 text-center">
          Built as a humanitarian tool. Please treat all data as sacred and use
          it only to reduce suffering.
        </footer>
      </div>
    </div>
  );
};

export default App;
