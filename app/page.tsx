import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import SectionHeading from "@/components/SectionHeading";
import OpenSource from "@/components/OpenSource";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CommandPalette, { type Command } from "@/components/CommandPalette";
import { featuredProjects, projectCategories } from "@/lib/projects";
import { profile } from "@/lib/profile";

// Built on the server; only these small strings reach the client.
const commands: Command[] = [
  { label: "Work", group: "Section", href: "#work", keywords: "projects" },
  { label: "About", group: "Section", href: "#about", keywords: "education skills" },
  { label: "Open source", group: "Section", href: "#open-source", keywords: "vllm semantic-router pull requests contributions upstream" },
  { label: "Contact", group: "Section", href: "#contact", keywords: "email hire" },
  ...featuredProjects.map((p) => ({
    label: p.title,
    group: "Project",
    href: `#project-${p.slug}`,
    keywords: `${p.stack.join(" ")} ${projectCategories.find((c) => c.id === p.category)?.title ?? ""}`
  })),
  { label: "Copy email address", group: "Action", href: `copy:${profile.email}` },
  { label: "Send an email", group: "Link", href: `mailto:${profile.email}` },
  { label: "GitHub profile", group: "Link", href: profile.github },
  { label: "LinkedIn profile", group: "Link", href: profile.linkedin }
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="btn-primary fixed left-4 top-2 z-[60] -translate-y-16 focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="relative">
        <Hero />
        <section id="work" className="relative">
          <div className="section-pad">
            <SectionHeading
              anchor="work"
              eyebrow="Selected work"
              title="Things I've shipped"
              note="each one has a number I'm proud of ↓"
              description="Tap a card to flip it: the headline result on the front, what it is and the stack on the back."
            />
            <Work projects={featuredProjects} categories={projectCategories} />
          </div>
        </section>
        <OpenSource />
        <About />
        <Contact />
      </main>
      <Footer />
      <CommandPalette commands={commands} />
    </>
  );
}
