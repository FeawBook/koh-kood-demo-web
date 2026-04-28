interface UncertaintiesProps {
  id: string;
  heading: string;
  items: string[];
}

/**
 * Editorial notes / uncertainties surfaced from the research content.
 * Rendered in a `<details>` element so the page stays compact by default but
 * the notes remain available without JavaScript.
 */
export function Uncertainties({ id, heading, items }: UncertaintiesProps) {
  if (items.length === 0) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-sand-50/70 py-12"
    >
      <div className="mx-auto w-full max-w-3xl px-6">
        <details className="group rounded-2xl border border-sand-300/60 bg-white/70 p-6 shadow-sm">
          <summary className="cursor-pointer list-none text-sm font-semibold uppercase tracking-wider text-sand-700 outline-none focus-visible:ring-2 focus-visible:ring-sand-500">
            <span className="flex items-center justify-between gap-4">
              <span id={`${id}-heading`}>{heading}</span>
              <span
                aria-hidden="true"
                className="text-base transition-transform group-open:rotate-90"
              >
                ›
              </span>
            </span>
          </summary>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-foreground/80 marker:text-sand-500 sm:text-base">
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
