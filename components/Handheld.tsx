"use client";

import { useState } from "react";

export type HandheldItem = { slug: string; short: string; metric: string; label: string };

/**
 * Play-mode project browser: a generic retro handheld. Arrow keys (or the
 * d-pad) move, A / Enter opens a project's stats, B / Escape goes back, and
 * "Go" jumps to the full card in the Work section.
 */
export default function Handheld({ items }: { items: HandheldItem[] }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const cur = items[i];
  const move = (d: number) => !open && setI((v) => (v + d + items.length) % items.length);
  const go = () => {
    const el = document.getElementById(`project-${cur.slug}`);
    el?.scrollIntoView({ block: "center" });
    el?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
  };

  return (
    <div className="mx-auto w-[300px] max-w-full rounded-[16px_16px_56px_16px] border-[3px] border-[#1F2433] bg-[#E4E0D6] px-[18px] pb-6 pt-[18px] shadow-[8px_8px_0_rgb(var(--shadow))]">
      <div className="rounded-[10px_10px_30px_10px] bg-[#5E6A6E] px-4 py-3.5">
        <div
          role="listbox"
          tabIndex={0}
          aria-label="Projects. Arrow keys to move, Enter to open, Escape to go back."
          aria-activedescendant={open ? undefined : `hh-${cur.slug}`}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
            else if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
            else if (e.key === "Enter" || e.key === "a") { e.preventDefault(); open ? go() : setOpen(true); }
            else if (e.key === "Escape" || e.key === "b") setOpen(false);
          }}
          className="lcd h-[196px] overflow-hidden border-2 border-[#306230] p-2.5 text-[8px] leading-[1.95] focus-visible:outline-[#F28C28]"
        >
          {open ? (
            <div aria-live="polite">
              <div className="mb-1">{cur.short}</div>
              <div className="mt-2 text-[15px] leading-tight">{cur.metric}</div>
              <div className="mt-1 uppercase">{cur.label}</div>
              <div className="mt-3">A: GO TO CARD</div>
              <div>B: BACK</div>
            </div>
          ) : (
            <>
              <div className="mb-1">SELECT PROJECT</div>
              {items.slice(Math.max(0, Math.min(i - 3, items.length - 7)), Math.max(7, Math.min(i + 4, items.length))).map((p) => (
                <div
                  key={p.slug}
                  id={`hh-${p.slug}`}
                  role="option"
                  aria-selected={p.slug === cur.slug}
                  className={p.slug === cur.slug ? "blink" : "pl-[1.3em]"}
                >
                  {p.short}
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      <div className="mt-[18px] flex items-center justify-between">
        <div className="relative h-[60px] w-[60px]" aria-label="Direction pad" role="group">
          <span aria-hidden className="absolute left-5 top-5 h-5 w-5 bg-[#1F2433]" />
          <button type="button" aria-label="Up" onClick={() => move(-1)} className="press absolute left-5 top-0 h-5 w-5 rounded-sm bg-[#1F2433]" />
          <button type="button" aria-label="Down" onClick={() => move(1)} className="press absolute bottom-0 left-5 h-5 w-5 rounded-sm bg-[#1F2433]" />
          <button type="button" aria-label="Previous" onClick={() => move(-1)} className="press absolute left-0 top-5 h-5 w-5 rounded-sm bg-[#1F2433]" />
          <button type="button" aria-label="Next" onClick={() => move(1)} className="press absolute right-0 top-5 h-5 w-5 rounded-sm bg-[#1F2433]" />
        </div>
        <div className="flex -rotate-[20deg] gap-2.5">
          {[
            { k: "B", label: "Back", fn: () => setOpen(false) },
            { k: "A", label: open ? "Go to card" : "Open", fn: () => (open ? go() : setOpen(true)) }
          ].map((b) => (
            <button
              key={b.k}
              type="button"
              aria-label={b.label}
              onClick={b.fn}
              className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#1F2433] bg-[#9B2D5B] font-display text-xs font-bold text-white shadow-[0_3px_0_#1F2433] transition-transform active:translate-y-0.5 active:shadow-[0_1px_0_#1F2433]"
            >
              {b.k}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2.5 text-center font-pixel text-[7px] text-[#5a3420]">↑↓ SELECT · A OPEN · B BACK</p>
    </div>
  );
}
