import { Mail, Github, Linkedin, Phone, MapPin, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { CopyButton } from "./Copy";
import { profile } from "@/lib/profile";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    copy: profile.email
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/dvallur2",
    href: profile.linkedin,
    icon: Linkedin
  },
  {
    label: "GitHub",
    value: `github.com/${profile.githubUsername}`,
    href: profile.github,
    icon: Github
  }
];

export default function Contact() {
  return (
    <section id="contact" className="relative">
      <div className="section-pad">
        <SectionHeading
          anchor="contact"
          eyebrow="Get in touch"
          title="Let's build something."
          description="Best reached by email. New Grad 2026 — open to full-time ML Engineer, AI Engineer, or Applied Scientist roles in the US (OPT available, Summer/Fall 2026)."
        />

        <ul className="border-t border-line">
          {channels.map((c) => {
            const Icon = c.icon;
            const external = c.href.startsWith("http");
            return (
              <li key={c.label} className="relative border-b border-line">
                <a
                  href={c.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="cell-link group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 px-1 py-5 sm:grid-cols-[10rem_1fr_auto] sm:px-4 md:py-6"
                >
                  <span className="flex items-center gap-3 text-small font-medium text-ink-3">
                    <Icon className="h-4 w-4 text-ink-4 group-hover:text-ink" strokeWidth={1.75} />
                    <span className="hidden sm:inline">{c.label}</span>
                  </span>
                  <span className="min-w-0 truncate font-mono text-[0.9375rem] text-ink sm:text-lead">
                    {c.value}
                  </span>
                  <ArrowUpRight
                    className="nudge h-4 w-4 text-ink-4 group-hover:text-ink"
                    strokeWidth={1.75}
                  />
                </a>
                {"copy" in c && c.copy && (
                  // A sibling laid over the row (links can't contain buttons).
                  <div className="pointer-events-none absolute inset-y-0 right-8 flex items-center sm:right-12 [&>button]:pointer-events-auto">
                    <CopyButton text={c.copy} label="email address" />
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="t-meta flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-ink-4" strokeWidth={1.75} />
              {profile.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-ink-4" strokeWidth={1.75} />
              {profile.phone}
            </span>
          </div>
          <a href={`mailto:${profile.email}`} className="btn-primary">
            <Mail className="h-4 w-4" strokeWidth={1.75} />
            Say hello
          </a>
        </div>
      </div>
    </section>
  );
}
