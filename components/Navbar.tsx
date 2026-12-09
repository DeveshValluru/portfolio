"use client";

import { useEffect, useRef, useState } from "react";
import { Command, Github, Menu, X } from "lucide-react";
import ModeSwitch from "./ModeSwitch";
import { profile } from "@/lib/profile";

const links = [
  { id: "work", label: "Work" },
  { id: "open-source", label: "Open source" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const viaKeyboard = useRef(false);

  // Hairline under the bar once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: a section is current while it crosses a thin band ~40% down
  // the viewport. In the hero nothing is current.
  useEffect(() => {
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target.id);
          else seen.delete(e.target.id);
        }
        setActive(links.filter((l) => seen.has(l.id)).pop()?.id ?? "");
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    for (const l of links) {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll, move focus in, keep Tab inside the bar,
  // Escape closes and returns focus to the toggle, widening to md closes it.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    // Keyboard open: straight to the first link. Pointer open: focus the sheet
    // itself (no ring), so the next Tab still lands on the first link.
    const sheet = document.getElementById("mobile-nav");
    (viaKeyboard.current ? sheet?.querySelector<HTMLElement>("a") : sheet)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      } else if (e.key === "Tab" && headerRef.current) {
        const f = Array.from(
          headerRef.current.querySelectorAll<HTMLElement>("a[href], button")
        ).filter((el) => el.getClientRects().length > 0);
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onWide = () => mq.matches && setOpen(false);

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b-2 transition-colors duration-base ${
        open || scrolled ? "border-line bg-canvas" : "border-transparent bg-transparent"
      }`}
    >
      <div className="page-x flex h-[var(--nav-h)] items-center justify-between gap-6">
        <a
          href="#top"
          className="-my-2 flex shrink-0 items-center gap-2 whitespace-nowrap py-2 font-display text-[1.05rem] font-bold text-ink transition-colors duration-fast hover:text-signal [[data-mode=play]_&]:font-pixel [[data-mode=play]_&]:text-[0.625rem]"
        >
          <svg aria-hidden width="26" height="26" viewBox="0 0 26 26" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="stroke-ink">
            <circle cx="13" cy="12" r="5" style={{ fill: "rgb(var(--sun))" }} />
            <path d="M2 21h22M5 21l4-5 3 3 4-6 5 8" />
          </svg>
          {profile.name}
        </a>

        <nav aria-label="Sections" className="hidden h-full items-center md:flex lg:gap-1">
          {links.map((l) => {
            const on = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={on ? "location" : undefined}
                className={`relative flex h-full items-center whitespace-nowrap px-2 font-display lg:px-3 text-[0.95rem] font-semibold transition-colors duration-fast hover:text-ink [[data-mode=play]_&]:font-pixel [[data-mode=play]_&]:text-[0.5625rem] ${
                  on ? "text-ink" : "text-ink-3"
                }`}
              >
                {l.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-2 bottom-3 h-[3px] lg:inset-x-3 rounded-full bg-[rgb(var(--sun))] transition-opacity duration-base ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="-mr-2 flex items-center gap-1">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("palette:open"))}
            aria-label="Open command menu"
            aria-keyshortcuts="Control+K Meta+K"
            title="Command menu (Ctrl K / ⌘K)"
            className="icon-btn press hidden md:grid"
          >
            <Command className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="icon-btn press"
          >
            <Github className="h-4 w-4" strokeWidth={1.75} />
          </a>
          <ModeSwitch compact className="ml-2 hidden md:flex" />
          <button
            ref={buttonRef}
            type="button"
            onClick={(e) => {
              viaKeyboard.current = e.detail === 0;
              setOpen((o) => !o);
            }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Menu"
            className="icon-btn press ml-1 text-ink md:hidden"
          >
            <span className="swap" aria-hidden>
              <Menu className="h-5 w-5" strokeWidth={1.75} data-on={String(!open)} />
              <X className="h-5 w-5" strokeWidth={1.75} data-on={String(open)} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        tabIndex={-1}
        data-open={open}
        className="sheet fixed inset-x-0 bottom-0 top-[calc(var(--nav-h)+1px)] overflow-y-auto overscroll-contain bg-canvas md:hidden"
      >
        <nav aria-label="Sections" className="page-x pb-10 pt-2">
          <ul>
            {links.map((l) => {
              const on = active === l.id;
              return (
                <li key={l.id} className="border-b-2 border-line">
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={on ? "location" : undefined}
                    className={`flex items-center gap-3 py-5 font-display text-h3 font-bold transition-colors duration-fast ${
                      on ? "text-ink" : "text-ink-2"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`h-[3px] w-4 rounded-full bg-[rgb(var(--sun))] transition-opacity duration-fast ${
                        on ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    {l.label}
                    <span className="ml-auto font-mono text-mono-xs font-normal text-ink-3">
                      #{l.id}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-col items-start gap-3">
            <span className="t-label">Mode</span>
            <ModeSwitch />
          </div>
        </nav>
      </div>
    </header>
  );
}
