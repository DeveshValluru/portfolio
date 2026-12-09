import SectionHeading from "./SectionHeading";
import { skillGroups, education, certifications } from "@/lib/skills";

const focusChips = [
  "New Grad 2026",
  "LLM-as-judge",
  "Guardrails & grounding",
  "HITL agents",
  "Observability-driven AI"
];

/** Emphasis for a claim inside prose. Metrics use the .metric class instead. */
function Em({ children }: { children: React.ReactNode }) {
  return <strong className="font-medium text-ink">{children}</strong>;
}

export default function About() {
  return (
    <section id="about" className="relative">
      <div className="section-pad">
        <SectionHeading
          anchor="about"
          eyebrow="About"
          title="New grad AI engineer focused on LLM systems."
          description="MS Computer Science candidate at ASU (4.0 GPA, May 2026) targeting early-career AI/ML engineering roles across LLM applications, inference systems, and GPU-aware machine learning."
        />

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="max-w-prose space-y-5 text-body-lg text-ink-2 lg:col-span-7">
            <p>
              I&apos;m a <Em>new-grad AI engineer</Em> who builds across the ML lifecycle — data
              pipelines, model training, LLM-powered applications, evaluation frameworks, and
              deployment. I like the messy middle: real data, real users, real GPU budgets.
            </p>
            <p>
              My focus is building <Em>production-grade LLM systems</Em> with{" "}
              <Em>
                observability, guardrails, human-in-the-loop oversight, and LLM-as-judge
                verification
              </Em>
              . In my latest project — the <Em>arXiv Research Agent</Em> (October 2026) — I shipped
              a <Em>cross-family LLM-as-judge</Em> that grounds every generated claim against its
              cited evidence via hybrid retrieval (dense + BM25 + cross-encoder reranker):{" "}
              <span className="metric">94% hallucination detection</span> on planted errors with{" "}
              <span className="metric">zero false alarms</span>, and a grounded repair-or-remove loop
              that lifts answer correctness from <span className="metric">0.31 → 0.93</span>. A
              regex + classifier guard hardened it against{" "}
              <Em>105 red-teamed prompt-injection attacks</Em>. The same discipline — grounding,
              evals, failure-mode analysis — runs through the rest of my work: a{" "}
              <Em>HITL store-operations agent</Em> on MCP + Gemini 3 Pro converting{" "}
              <Em>Dynatrace observability</Em> into revenue-loss signals before any
              auto-remediation; a multi-agent scientific-ideation pipeline that beat the
              Llama-3.3-70B baseline on SCIMON and IdeaBench; and a multi-hop relational-table
              benchmark quantifying a <span className="metric">~35% accuracy drop</span> on
              real-world schemas.
            </p>
            <p className="text-ink-3">
              I&apos;m using the rest of my MS to{" "}
              <Em>level up on the GPU side of model serving</Em> — vLLM internals (recent H100 and
              RTX 4060 progression studies), batching and throughput tradeoffs, and the basics of
              CUDA / GPU kernel programming. I&apos;m honest about being early on that journey; the
              goal is to be a stronger ML engineer at the inference layer, not to claim it&apos;s
              already a specialty.
            </p>

            <ul className="flex flex-wrap gap-2 pt-3" aria-label="Focus">
              {focusChips.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-12 lg:col-span-4 lg:col-start-9">
            <div>
              <h3 className="t-label">Certifications</h3>
              <ul className="mt-4 border-t border-line">
                {certifications.map((c) => (
                  <li key={c.name} className="border-b border-line py-4">
                    <div className="font-medium text-ink">{c.name}</div>
                    <div className="mt-0.5 text-small text-ink-3">{c.issuer}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="t-label">Leadership</h3>
              <div className="mt-4 border-y border-line py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="font-medium text-ink">Chairman, PROBE</span>
                  <span className="t-meta">2020–2021</span>
                </div>
                <div className="mt-0.5 text-small text-ink-3">NIT Tiruchirappalli</div>
                <p className="mt-3 text-small text-ink-2">
                  Secured Micron + Qualcomm sponsorships; ran 15+ events for the first online
                  edition with zero execution issues.
                </p>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-24 md:mt-32">
          <h3 className="text-h3 font-semibold">Education</h3>
          <ul className="mt-6 border-t border-line">
            {education.map((e) => (
              <li
                key={e.school}
                className="grid gap-x-10 gap-y-3 border-b border-line py-6 md:grid-cols-[1fr_auto]"
              >
                <div className="min-w-0">
                  <div className="text-lead font-medium text-ink">{e.school}</div>
                  <div className="mt-0.5 text-ink-3">{e.degree}</div>
                  {e.coursework.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Coursework">
                      {e.coursework.map((c) => (
                        <li key={c} className="chip">
                          {c}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 md:flex-col md:items-end md:text-right">
                  <span className="font-mono text-mono-sm font-medium tabular-nums text-ink">
                    {e.detail}
                  </span>
                  <span className="t-meta">{e.period}</span>
                  <span className="t-meta">{e.location}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-24 md:mt-32">
          <h3 className="text-h3 font-semibold">Technical skills</h3>
          <dl className="mt-6 border-t border-line">
            {skillGroups.map((g) => {
              const isLearning = g.tone === "learning";
              return (
                <div
                  key={g.name}
                  className="grid gap-x-10 gap-y-3 border-b border-line py-5 md:grid-cols-12"
                >
                  <dt className="md:col-span-4 lg:col-span-3">
                    <span className={`text-small font-medium ${isLearning ? "text-ink-3" : "text-ink"}`}>
                      {g.name}
                    </span>
                    {g.note && <p className="mt-1 text-small text-ink-3">{g.note}</p>}
                  </dt>
                  <dd className="md:col-span-8 lg:col-span-9">
                    <ul className="flex flex-wrap gap-1.5">
                      {g.items.map((s) => (
                        <li key={s} className={isLearning ? "chip-pending" : "chip"}>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
