import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/profile";
import { mergedPRCount } from "@/lib/opensource";
import { featuredProjects } from "@/lib/projects";
import DesertScene from "./DesertScene";
import Handheld, { type HandheldItem } from "./Handheld";

/** Stagger index for the one-time CSS load sequence (.rise in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

// Short LCD labels: the part of each title before " · ", uppercased, max 14 chars.
const handheldItems: HandheldItem[] = featuredProjects.map((p) => ({
  slug: p.slug,
  short: p.title.split(" · ")[0].replace(/\(.*\)/, "").trim().toUpperCase().slice(0, 14),
  metric: p.metric,
  label: p.metricLabel
}));

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[linear-gradient(180deg,rgb(var(--sky-1)),rgb(var(--canvas))_78%)]"
    >
      <div className="page-x relative z-10 grid items-center gap-12 pb-56 pt-28 sm:pb-64 md:pt-36 lg:grid-cols-[1.15fr_1fr] lg:pb-72">
        <div className="min-w-0">
          <p className="rise chip mb-7 w-fit gap-2 shadow-[3px_3px_0_rgb(var(--shadow))]" style={step(0)}>
            <span className="status-dot" aria-hidden />
            New Grad 2026 · open to ML / AI Engineer roles · OPT ready
          </p>

          <h1 className="rise" style={step(1)}>
            <span className="sticker inline-block -rotate-2 rounded-[18px_18px_18px_4px] bg-[rgb(var(--sign-bg))] px-6 pb-4 pt-3">
              <span className="block font-display text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-signal [[data-mode=play]_&]:font-pixel [[data-mode=play]_&]:text-[0.5rem] [[data-mode=play]_&]:tracking-normal">
                <span className="not-play">Est. Tempe AZ · New Grad 2026</span>
                <span className="only-play">Player 1 · Lv New Grad</span>
              </span>
              <span className="sign-name block text-[clamp(3rem,7vw,4.75rem)]">{first}</span>
            </span>
            <span className="mt-3 block font-display text-[clamp(2.75rem,6.5vw,4.5rem)] font-bold leading-none text-ink [[data-mode=play]_&]:[text-shadow:4px_4px_0_rgb(var(--sun))]">
              {rest.join(" ")}
            </span>
          </h1>

          <p className="rise t-note mt-4" style={step(2)}>
            <span className="only-day">builds LLM systems that know when they&apos;re wrong</span>
            <span className="only-night">Insert coin · LLM systems that know when they&apos;re wrong</span>
            <span className="only-play blink">Press A to open a project</span>
          </p>

          <p className="rise mt-4 max-w-[46ch] text-body-lg text-ink-2" style={step(3)}>
            ML engineer, MS CS at ASU (4.0 GPA). I build agents that cite their sources, tune vLLM on
            real GPUs, and have {mergedPRCount} merged PRs in vLLM&apos;s Semantic Router.
          </p>

          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={step(4)}>
            <a href="#work" className="btn-primary group">
              <span className="not-play">See my work</span>
              <span className="only-play">Start ▶</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-base group-hover:translate-y-0.5 [[data-mode=play]_&]:hidden" strokeWidth={2.25} />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Github className="h-4 w-4" strokeWidth={2} />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Linkedin className="h-4 w-4" strokeWidth={2} />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right column: a polaroid by day and night, the handheld in play mode. */}
        <div className="rise min-w-0 justify-self-center" style={step(2)}>
          <figure className="not-play">
            <div className="sticker relative w-[min(280px,72vw)] rotate-3 bg-white p-3 pb-12 [[data-mode=night]_&]:bg-[#0F1A30]">
              <div className="relative aspect-[4/5] overflow-hidden border-[1.5px] border-[#1F2433]">
                <Image
                  src="/devesh.jpg"
                  alt={`${profile.name} at the Grand Canyon`}
                  fill
                  sizes="280px"
                  priority
                  className="object-cover object-[60%_60%] [[data-mode=night]_&]:brightness-[.85] [[data-mode=night]_&]:saturate-[.8]"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-2.5 text-center font-hand text-[1.45rem] text-[#26304D] [[data-mode=night]_&]:text-[#FBEFD9]">
                hi from the Grand Canyon!
              </figcaption>
            </div>
          </figure>
          <div className="only-play">
            <Handheld items={handheldItems} />
          </div>
        </div>
      </div>

      <DesertScene />
    </section>
  );
}
