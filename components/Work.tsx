"use client";

import { useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project, ProjectCategory } from "@/lib/projects";

const tiles = ["tile-1", "tile-2", "tile-3", "tile-4"];

function FlipCard({ p, category, i }: { p: Project; category: string; i: number }) {
  const [flipped, setFlipped] = useState(false);
  const link = p.links?.[0];

  return (
    <article id={`project-${p.slug}`} className="flip h-[340px]" data-flipped={flipped}>
      <div className="flip-inner">
        {/* Front: the headline number. The whole face is the flip button. */}
        <div className={`flip-face sticker ${tiles[i % 4]}`} aria-hidden={flipped}>
          <button
            type="button"
            onClick={() => setFlipped(true)}
            tabIndex={flipped ? -1 : 0}
            aria-label={`${p.title}: ${p.metric}, ${p.metricLabel}. Show details.`}
            className="flex h-full w-full flex-col p-5 text-left focus-visible:outline-offset-[-6px]"
          >
            <span className="flex w-full items-start justify-between gap-3">
              <span className="pill">{category}</span>
              <span className="t-meta">{p.period}</span>
            </span>
            <span className="mt-4 font-display text-[1.375rem] font-bold leading-tight text-ink [[data-mode=play]_&]:text-[1.2rem]">
              {p.title.split(" · ")[0]}
            </span>
            {p.title.includes(" · ") && (
              <span className="mt-1 text-small font-semibold text-ink-3">{p.title.split(" · ").slice(1).join(" · ")}</span>
            )}
            <span className="card-metric mt-auto">{p.metric}</span>
            <span className="mt-1.5 text-small font-semibold text-ink-2">{p.metricLabel}</span>
            <span className="mt-4 flex w-full items-center justify-between border-t-2 border-dashed border-ink/15 pt-3 font-display text-[0.8125rem] font-semibold text-ink-3">
              <span className="truncate">{p.stack.slice(0, 3).join(" · ")}</span>
              <span className="shrink-0">tap to flip ↻</span>
            </span>
          </button>
        </div>

        {/* Back: what it is and the stack. */}
        <div
          className="flip-face flip-back sticker cursor-pointer bg-surface p-5"
          aria-hidden={!flipped}
          onClick={(e) => {
            // Tapping anywhere on the back (except the GitHub link) flips it back.
            if (!(e.target as HTMLElement).closest("a")) setFlipped(false);
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-[1.0625rem] font-bold leading-snug">{p.title.split(" · ")[0]}</h3>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              tabIndex={flipped ? 0 : -1}
              aria-label={`Back to ${p.title.split(" · ")[0]} summary`}
              className="press -mr-1 -mt-1 inline-flex shrink-0 items-center gap-1 rounded-full border-[1.5px] border-line-strong/60 px-2.5 py-1 font-display text-[0.8125rem] font-semibold text-ink-3 hover:text-ink [[data-mode=play]_&]:rounded-none"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.25} />
              back
            </button>
          </div>
          <p className="mt-2 overflow-y-auto text-[0.9375rem] leading-relaxed text-ink-2">{p.tagline}</p>
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-4" aria-label="Stack">
            {p.stack.map((s) => (
              <li key={s} className="tag">
                {s}
              </li>
            ))}
          </ul>
          {link && (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={flipped ? 0 : -1}
              className="link group mt-4 inline-flex w-fit items-center gap-1"
            >
              View on {link.label}
              <ArrowUpRight className="nudge h-4 w-4" strokeWidth={2} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Work({ projects, categories }: { projects: Project[]; categories: ProjectCategory[] }) {
  const [filter, setFilter] = useState<string>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const short: Record<string, string> = { agentic: "Agentic", gpu: "GPU", genai: "GenAI", eval: "Eval" };

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {[{ id: "all", title: "All" }, ...categories].map((c) => {
          const on = filter === c.id;
          const count = c.id === "all" ? projects.length : projects.filter((p) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c.id)}
              className={`chip press gap-2 py-1.5 ${on ? "!border-line-strong !bg-[rgb(var(--sun))] !text-[#1F2433] shadow-[2px_2px_0_rgb(var(--shadow))]" : "hover:!text-ink"}`}
            >
              {c.title}
              <span className="font-mono text-mono-xs opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {shown.map((p, i) => (
          <FlipCard key={p.slug} p={p} i={i} category={short[p.category] ?? p.category} />
        ))}
      </div>
    </>
  );
}
