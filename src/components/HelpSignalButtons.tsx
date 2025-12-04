import React from "react";
import type { SignalType } from "../types";

interface Props {
  sending: boolean;
  lastLabel?: string | null;
  onSend: (type: SignalType) => void;
}

const LABELS: Record<SignalType, string> = {
  FOOD: "I need food",
  SHELTER: "I need shelter",
  MEDICAL: "I need medical help",
  DANGER: "I'm not safe",
};

const EMOJI: Record<SignalType, string> = {
  FOOD: "🍽️",
  SHELTER: "🏠",
  MEDICAL: "⚕️",
  DANGER: "🚨",
};

const COLORS: Record<SignalType, string> = {
  FOOD: "from-emerald-400/50 to-emerald-700/30",
  SHELTER: "from-sky-400/50 to-sky-700/30",
  MEDICAL: "from-violet-400/50 to-violet-700/30",
  DANGER: "from-red-500/60 to-red-800/40",
};

export const HelpSignalButtons: React.FC<Props> = ({
  sending,
  lastLabel,
  onSend,
}) => {
  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
          Quick Signal
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          This does not call 911. It anonymously lets helpers understand what
          kind of support is needed in this area.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {(Object.keys(LABELS) as SignalType[]).map((type) => (
          <button
            key={type}
            disabled={sending}
            onClick={() => onSend(type)}
            className={[
              "relative rounded-full border border-slate-600/70 px-3 py-2 text-sm font-medium",
              "bg-gradient-to-br",
              COLORS[type],
              "shadow-cosmic-soft/30 hover:shadow-cosmic-soft",
              "transition-all duration-150",
              "flex items-center justify-center gap-2",
              sending ? "opacity-60 cursor-wait" : "cursor-pointer",
            ].join(" ")}
          >
            <span className="text-lg">{EMOJI[type]}</span>
            <span>{LABELS[type]}</span>
          </button>
        ))}
      </div>

      {lastLabel && (
        <p className="text-[11px] text-slate-400">
          Last signal sent:{" "}
          <span className="font-semibold text-slate-100">{lastLabel}</span>
        </p>
      )}

      <p className="text-[11px] text-slate-500">
        If you are in immediate danger, call your local emergency number (for
        example, 911 in the U.S.) as soon as it is safe to do so.
      </p>
    </div>
  );
};
