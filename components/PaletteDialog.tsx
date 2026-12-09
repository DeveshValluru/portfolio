"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { copyText } from "./Copy";

/**
 * href: "#id" scrolls to an element, "copy:text" copies, anything else opens
 * (http in a new tab, mailto in place). Built on the server and passed in as
 * props, so project data never ships in the JS bundle.
 */
export type Command = { label: string; group: string; href: string; keywords?: string };

/** Loaded on demand by CommandPalette, so it costs nothing at first load. */
export default function PaletteDialog({
  commands,
  open,
  setOpen
}: {
  commands: Command[];
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState("");

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return commands.filter((c) => {
      const hay = `${c.label} ${c.group} ${c.keywords ?? ""}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [q, commands]);

  // Native modal dialog: top layer, inert page, Escape, focus return.
  // No open/close animation: it is a keyboard tool.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      setQ("");
      setActive(0);
      setCopied("");
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open) {
      if (d.open) d.close();
      document.documentElement.style.overflow = "";
    }
  }, [open]);

  // Native listeners keep React state in sync however the dialog closes.
  // Escape fires "cancel" (its "close" can arrive a task later, possibly
  // after a quick reopen, so a "close" while open is stale and ignored).
  useEffect(() => {
    const d = dialog.current;
    const onClose = () => {
      if (d?.open) return;
      setOpen(false);
      document.documentElement.style.overflow = "";
    };
    const onCancel = () => setOpen(false);
    d?.addEventListener("cancel", onCancel);
    d?.addEventListener("close", onClose);
    return () => {
      d?.removeEventListener("cancel", onCancel);
      d?.removeEventListener("close", onClose);
    };
  }, [setOpen]);

  useEffect(() => {
    document.getElementById(`cmd-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (c: Command | undefined) => {
    if (!c) return;
    const h = c.href;
    if (h.startsWith("copy:")) {
      void copyText(h.slice(5)).then((ok) => setCopied(ok ? c.label : ""));
      return;
    }
    setOpen(false);
    dialog.current?.close();
    document.documentElement.style.overflow = "";
    if (h.startsWith("#")) {
      const el = document.getElementById(h.slice(1));
      if (!el) return;
      history.replaceState(null, "", h);
      el.scrollIntoView();
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    } else if (h.startsWith("http")) {
      window.open(h, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = h;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = results.length;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (n) setActive((a) => (a + (e.key === "ArrowDown" ? 1 : n - 1)) % n);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      setActive(e.key === "Home" ? 0 : Math.max(n - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    }
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Command menu"
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      className="palette mx-auto mb-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] max-w-none rounded border border-line-strong bg-surface p-0 text-ink-2"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search className="h-4 w-4 shrink-0 text-ink-4" strokeWidth={1.75} aria-hidden />
        <input
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmd-list"
          aria-autocomplete="list"
          aria-activedescendant={results.length ? `cmd-${active}` : undefined}
          aria-label="Jump to a section, project or link"
          placeholder="Jump to a section, project or link…"
          spellCheck={false}
          autoComplete="off"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
            setCopied("");
          }}
          onKeyDown={onKeyDown}
          className="h-12 w-full bg-transparent text-body text-ink placeholder:text-ink-3 focus-visible:outline-none"
        />
      </div>

      <ul
        id="cmd-list"
        role="listbox"
        aria-label="Results"
        className="max-h-[min(22rem,55vh)] overflow-y-auto overscroll-contain p-1.5"
      >
        {results.map((c, i) => (
          <li
            key={c.href + c.label}
            id={`cmd-${i}`}
            role="option"
            aria-selected={i === active}
            onMouseMove={() => i !== active && setActive(i)}
            onClick={() => run(c)}
            className={`flex cursor-pointer items-center justify-between gap-4 rounded-sm px-3 py-2.5 text-small ${
              i === active ? "bg-subtle text-ink" : ""
            }`}
          >
            <span className="min-w-0 truncate">{c.label}</span>
            <span
              className={`shrink-0 font-mono text-mono-xs ${
                copied === c.label ? "text-signal" : "text-ink-3"
              }`}
            >
              {copied === c.label ? "Copied" : c.group}
            </span>
          </li>
        ))}
      </ul>
      {results.length === 0 && (
        <p className="px-4 pb-6 pt-4 text-small text-ink-3">No matches for “{q}”.</p>
      )}

      <p role="status" className="sr-only">
        {copied ? `${copied}: copied` : q ? `${results.length} results` : ""}
      </p>

      <div
        aria-hidden
        className="hidden items-center gap-4 border-t border-line px-4 py-2.5 text-mono-xs text-ink-3 sm:flex"
      >
        <span className="flex items-center gap-1.5">
          <kbd className="kbd">↑</kbd>
          <kbd className="kbd">↓</kbd>
          move
        </span>
        <span className="flex items-center gap-1.5">
          <kbd className="kbd">↵</kbd>
          open
        </span>
        <span className="flex items-center gap-1.5">
          <kbd className="kbd">esc</kbd>
          close
        </span>
      </div>
    </dialog>
  );
}
