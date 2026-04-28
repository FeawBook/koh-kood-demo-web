import type { TimelineEntry } from "@/types/history";

interface TimelineProps {
  id: string;
  heading: string;
  description?: string;
  entries: TimelineEntry[];
}

/**
 * Vertical timeline. The dated marker sits on a continuous spine on the left,
 * with the event label and description to the right. Rendered as an ordered
 * list for semantic correctness.
 */
export function Timeline({ id, heading, description, entries }: TimelineProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-sand-50 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-4xl px-6">
        <h2
          id={`${id}-heading`}
          className="text-3xl font-semibold leading-tight tracking-tight text-sea-900 sm:text-4xl"
        >
          {heading}
        </h2>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
            {description}
          </p>
        )}

        <ol className="relative mt-10 border-l-2 border-sea-200 pl-6 sm:pl-8">
          {entries.map((entry, i) => (
            <li
              key={`${entry.year}-${i}`}
              className="relative pb-10 last:pb-0"
            >
              {/* Marker dot on the spine. */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-sea-600 ring-4 ring-sand-50 sm:-left-[35px]"
              />
              <p className="text-sm font-semibold uppercase tracking-wider text-sea-700">
                {entry.year}
                {entry.uncertain && (
                  <span
                    className="ml-2 inline-flex items-center rounded-full bg-sand-100 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-sand-700"
                    title="Date or detail not firmly attested"
                  >
                    Uncertain
                  </span>
                )}
              </p>
              <p className="mt-1 text-lg font-semibold text-sea-900">
                {entry.label}
              </p>
              <p className="mt-2 text-base leading-relaxed text-foreground/85 sm:text-lg">
                {entry.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
