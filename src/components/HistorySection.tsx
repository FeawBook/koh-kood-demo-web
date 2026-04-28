import { highlightIsUncertain, highlightText } from "@/lib/content";
import type { HistorySection as HistorySectionData } from "@/types/history";

interface HistorySectionProps {
  section: HistorySectionData;
  /** Render with the centerpiece treatment (used for Franco-Siamese). */
  emphasis?: boolean;
  /** Optional eyebrow label rendered above the heading. */
  eyebrow?: string;
}

/**
 * Generic prose section. Renders the JSON `body` array as paragraph blocks.
 * If `highlights` are present, they're rendered as a pull-quote list beside
 * (or beneath, on small screens) the prose.
 */
export function HistorySection({
  section,
  emphasis = false,
  eyebrow,
}: HistorySectionProps) {
  const { id, title, titleTh, body, highlights } = section;
  const hasHighlights = (highlights?.length ?? 0) > 0;

  if (emphasis) {
    return (
      <section
        id={id}
        aria-labelledby={`${id}-heading`}
        className="relative overflow-hidden bg-sea-900 py-20 text-sea-50 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_left,rgba(74,155,191,0.35),transparent_55%)]"
        />
        <div className="mx-auto w-full max-w-3xl px-6">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">
              {eyebrow}
            </p>
          )}
          <h2
            id={`${id}-heading`}
            className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl"
          >
            {title}
            {titleTh && (
              <span lang="th" className="ml-3 block text-xl font-medium text-sand-100 sm:inline sm:text-2xl">
                {titleTh}
              </span>
            )}
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-sea-50/95 sm:text-xl/relaxed">
            {body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {hasHighlights && (
            <ul className="mt-8 grid gap-3 border-t border-sea-400/30 pt-8 sm:grid-cols-3">
              {highlights!.map((h, i) => (
                <li
                  key={i}
                  className="rounded-xl bg-white/5 p-4 text-sm leading-relaxed text-sea-50/90 ring-1 ring-inset ring-white/10"
                >
                  {highlightText(h)}
                  {highlightIsUncertain(h) && (
                    <span className="ml-2 inline-flex items-center rounded-full bg-sand-300/20 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-sand-300">
                      Uncertain
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-b border-sea-100/60 py-16 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 lg:grid-cols-[2fr_1fr]">
        <div>
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sea-600">
              {eyebrow}
            </p>
          )}
          <h2
            id={`${id}-heading`}
            className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-sea-900 sm:text-4xl"
          >
            {title}
            {titleTh && (
              <span lang="th" className="ml-3 block text-lg font-medium text-sea-600 sm:inline sm:text-xl">
                {titleTh}
              </span>
            )}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/85 sm:text-lg">
            {body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {hasHighlights && (
          <aside aria-label={`${title} key facts`} className="self-start">
            <p className="text-xs font-semibold uppercase tracking-wider text-sea-600">
              Key facts
            </p>
            <ul className="mt-3 space-y-3 border-l-2 border-sea-200 pl-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
              {highlights!.map((h, i) => (
                <li key={i}>
                  {highlightText(h)}
                  {highlightIsUncertain(h) && (
                    <span className="ml-2 inline-flex items-center rounded-full bg-sand-100 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-sand-700">
                      Uncertain
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </section>
  );
}
