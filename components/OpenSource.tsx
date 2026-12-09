import { ArrowUpRight } from "lucide-react";
import { Permalink } from "./Copy";
import { openSource, mergedPRCount } from "@/lib/opensource";

/**
 * A dusk-colored band in every mode. PRs are stops on a dashed trail,
 * the same "desert path" motif as the hero.
 */
export default function OpenSource() {
  return (
    <section id="open-source" className="relative">
      <div className="page-x py-10 md:py-16">
        <div className="sticker relative overflow-hidden rounded-xl bg-[rgb(var(--band))] px-6 py-10 text-[rgb(var(--band-ink))] md:px-12 md:py-14 [[data-mode=night]_&]:border-[rgb(var(--line-strong))]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-4">
                <span className="pill !border-[rgb(var(--band-ink)/0.6)] !bg-transparent !text-[rgb(var(--band-ink))]">Open source</span>
                <Permalink id="open-source" label="Open source section" />
              </div>
              <h2 className="mt-5 max-w-[18ch] font-display text-h2 font-bold !text-[rgb(var(--band-ink))]">
                Merged into vLLM&apos;s Semantic Router
              </h2>
              <p className="mt-3 max-w-prose text-[rgb(var(--band-ink)/0.75)]">
                Fixes and features in production LLM-routing infrastructure: Helm charts, Kubernetes
                operators, model runtime limits and reproducible training environments.
              </p>
            </div>
            <div className="text-right">
              <div className="font-display text-[7rem] font-bold leading-[0.8] text-[rgb(var(--sun))] [[data-mode=night]_&]:font-pixel [[data-mode=night]_&]:text-[4.5rem] [[data-mode=night]_&]:[text-shadow:0_0_18px_rgb(255_138_61/0.6)] [[data-mode=play]_&]:font-pixel [[data-mode=play]_&]:text-[4.5rem]">
                {mergedPRCount}
              </div>
              <p className="mt-2 font-display text-small font-semibold text-[rgb(var(--band-ink)/0.75)]">merged PRs</p>
            </div>
          </div>

          {openSource.map((p) => (
            <div key={p.repo} className="mt-10">
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-mono text-mono-sm font-medium text-[rgb(var(--band-ink))] underline decoration-[rgb(var(--sun))] decoration-2 underline-offset-4"
              >
                {p.repo}
                <span className="opacity-70">· {p.stars} stars</span>
                <ArrowUpRight className="nudge h-4 w-4" strokeWidth={2} />
              </a>

              <ol className="mt-6 grid gap-x-10 border-l-2 border-dashed border-[rgb(var(--band-ink)/0.35)] pl-7 md:grid-cols-2 md:border-l-0 md:pl-0">
                {p.contributions.map((c) => (
                  <li key={c.number} className="relative md:border-l-2 md:border-dashed md:border-[rgb(var(--band-ink)/0.35)] md:pl-7">
                    <span
                      aria-hidden
                      className="absolute -left-[2.15rem] top-[1.05rem] h-3 w-3 rounded-full border-2 border-[rgb(var(--band))] bg-[rgb(var(--sun))] shadow-[0_0_0_2px_rgb(var(--sun))] md:-left-[0.45rem]"
                    />
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group -mx-2 flex flex-col gap-0.5 rounded-lg px-2 py-2.5 transition-colors hover:bg-white/[0.06]"
                    >
                      <span className="flex items-center gap-3 font-mono text-mono-xs text-[rgb(var(--band-ink)/0.65)]">
                        <span className="font-medium text-[rgb(var(--sun))]">#{c.number}</span>
                        {c.kind} · {c.area} · {c.date.slice(0, 7)}
                      </span>
                      <span className="flex items-start gap-1 font-semibold text-[rgb(var(--band-ink))]">
                        <span className="group-hover:underline group-hover:decoration-[rgb(var(--sun))] group-hover:underline-offset-4">{c.title}</span>
                        <ArrowUpRight className="nudge mt-1 h-3.5 w-3.5 shrink-0 opacity-60" strokeWidth={2} />
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
