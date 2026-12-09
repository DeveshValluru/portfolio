import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="page-x flex flex-col justify-between gap-4 py-8 text-small text-ink-3 md:flex-row md:items-center">
        <div className="flex flex-col gap-1">
          <span>
            © {year} {profile.name}. Built with Next.js and Tailwind.
          </span>
          <span className="t-meta">Deployed on Vercel · v1.0</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden items-center gap-1.5 md:flex">
            <kbd className="kbd">⌘K</kbd>
            <span className="text-ink-3">or</span>
            <kbd className="kbd">Ctrl K</kbd>
            <span>to jump anywhere</span>
          </span>
          <a href="#top" className="link-quiet group h-10">
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-base ease-out group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
