import { Permalink } from "./Copy";

type Props = {
  /** Section id, shown as a copy-link permalink (e.g. "about" renders #about). */
  anchor: string;
  eyebrow: string;
  title: string;
  description?: string;
  /** Handwritten aside by day; becomes a pixel caption at night / in play. */
  note?: string;
};

export default function SectionHeading({ anchor, eyebrow, title, description, note }: Props) {
  return (
    <header className="mb-10 md:mb-14">
      <div className="flex items-baseline justify-between gap-4">
        <span className="pill">{eyebrow}</span>
        <Permalink id={anchor} label={`${eyebrow} section`} />
      </div>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 className="t-section max-w-[22ch] [[data-mode=play]_&]:[text-shadow:3px_3px_0_rgb(var(--sun))]">{title}</h2>
        {note && <p className="t-note -rotate-2">{note}</p>}
      </div>
      {description && <p className="mt-4 max-w-prose text-body-lg text-ink-3">{description}</p>}
    </header>
  );
}
