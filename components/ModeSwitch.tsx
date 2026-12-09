"use client";

import { useEffect, useState } from "react";

export type Mode = "day" | "night" | "play";

const modes: { id: Mode; label: string; icon: string }[] = [
  { id: "day", label: "Day", icon: "☀" },
  { id: "night", label: "Night", icon: "☾" },
  { id: "play", label: "Play", icon: "🎮" }
];

/** Read/write the site mode. The pre-paint script in layout.tsx sets the first value. */
export function useMode() {
  const [mode, setModeState] = useState<Mode>("day");

  useEffect(() => {
    const read = () => setModeState((document.documentElement.dataset.mode as Mode) || "day");
    read();
    window.addEventListener("mode:change", read);
    return () => window.removeEventListener("mode:change", read);
  }, []);

  const setMode = (m: Mode) => {
    document.documentElement.dataset.mode = m;
    try {
      localStorage.setItem("mode", m);
    } catch {}
    window.dispatchEvent(new Event("mode:change"));
  };

  return [mode, setMode] as const;
}

/** Segmented Day · Night · Play pill. A radio group, so arrow keys move between modes. */
/** `compact`: icons only below lg (labels stay for screen readers). */
export default function ModeSwitch({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const [mode, setMode] = useMode();

  return (
    <div
      role="radiogroup"
      aria-label="Site mode"
      className={`flex overflow-hidden rounded-full border-2 border-line-strong bg-surface shadow-[0_3px_0_rgb(var(--shadow))] [[data-mode=play]_&]:rounded-none ${className}`}
      onKeyDown={(e) => {
        const i = modes.findIndex((m) => m.id === mode);
        const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const next = modes[(i + d + modes.length) % modes.length];
        setMode(next.id);
        (e.currentTarget.querySelector(`[data-m="${next.id}"]`) as HTMLElement | null)?.focus();
      }}
    >
      {modes.map((m) => {
        const on = m.id === mode;
        return (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={on}
            data-m={m.id}
            tabIndex={on ? 0 : -1}
            onClick={() => setMode(m.id)}
            className={`press flex items-center gap-1 px-3 py-1.5 font-display text-[0.8125rem] font-semibold transition-colors [[data-mode=play]_&]:font-pixel [[data-mode=play]_&]:text-[0.5rem] ${
              on ? "bg-[rgb(var(--sun))] text-[#1F2433]" : "text-ink-3 hover:text-ink"
            }`}
          >
            <span aria-hidden>{m.icon}</span>
            <span className={compact ? "max-lg:sr-only" : ""}>{m.label}</span>
          </button>
        );
      })}
    </div>
  );
}
