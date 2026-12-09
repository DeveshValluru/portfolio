"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { Check, Copy } from "lucide-react";

type CopyState = "idle" | "copied" | "failed";

/** Clipboard API first; falls back to execCommand for non-secure contexts. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const t = document.createElement("textarea");
      t.value = text;
      t.setAttribute("readonly", "");
      t.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(t);
      t.select();
      const ok = document.execCommand("copy");
      t.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

/** Copy with a self-resetting state for brief inline feedback. */
export function useCopy(ms = 1600) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = useCallback(
    async (text: string) => {
      const ok = await copyText(text);
      setState(ok ? "copied" : "failed");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setState("idle"), ms);
    },
    [ms]
  );
  return [state, copy] as const;
}

/** Quiet "Copy" button with an icon + label swap. Width never changes. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, copy] = useCopy();
  const done = state === "copied";
  return (
    <>
      <button
        type="button"
        onClick={() => copy(text)}
        aria-label={`Copy ${label}`}
        className="press inline-flex h-10 shrink-0 items-center gap-2 rounded px-3 text-small font-medium text-ink-3 hover:bg-subtle hover:text-ink"
      >
        <span className="swap" aria-hidden>
          <Copy className="h-4 w-4" strokeWidth={1.75} data-on={String(!done)} />
          <Check className="h-4 w-4 text-signal" strokeWidth={2} data-on={String(done)} />
        </span>
        <span className="swap swap-text hidden sm:inline-grid" aria-hidden>
          <span data-on={String(state === "idle")}>Copy</span>
          <span data-on={String(done)} className="text-signal">
            Copied
          </span>
          <span data-on={String(state === "failed")}>Failed</span>
        </span>
      </button>
      <span role="status" className="sr-only">
        {done ? `Copied ${label}` : state === "failed" ? "Couldn't copy" : ""}
      </span>
    </>
  );
}

/**
 * Section permalink. A plain click copies the full URL and updates the hash
 * without jumping; modified clicks (new tab, etc.) behave like a normal link.
 */
export function Permalink({ id, label }: { id: string; label: string }) {
  const [state, copy] = useCopy();
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    history.replaceState(null, "", `#${id}`);
    void copy(location.href);
  };
  return (
    <>
      <a
        href={`#${id}`}
        onClick={onClick}
        aria-label={`Copy link to ${label}`}
        className="group/p relative -my-2 py-2 font-mono text-mono-xs text-ink-4 transition-colors duration-fast hover:text-signal"
      >
        <span
          aria-hidden
          className={`pointer-events-none absolute right-full top-2 mr-3 whitespace-nowrap font-sans font-medium transition-opacity duration-fast ${
            state === "idle"
              ? "text-ink-3 opacity-0 group-hover/p:opacity-100 group-focus-visible/p:opacity-100"
              : "text-signal opacity-100"
          }`}
        >
          {state === "copied" ? "Link copied" : state === "failed" ? "Couldn't copy" : "Copy link"}
        </span>
        #{id}
      </a>
      <span role="status" className="sr-only">
        {state === "copied" ? "Link copied" : ""}
      </span>
    </>
  );
}
