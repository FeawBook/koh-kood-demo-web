import type { SourceEntry } from "@/types/history";

interface SourcesListProps {
  id: string;
  heading: string;
  sources: SourceEntry[];
}

/**
 * Citations list. External links open in a new tab with `rel="noopener
 * noreferrer"`; the publisher and access date are surfaced below each title.
 */
export function SourcesList({ id, heading, sources }: SourcesListProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t border-sea-100 bg-background py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-3xl px-6">
        <h2
          id={`${id}-heading`}
          className="text-2xl font-semibold tracking-tight text-sea-900 sm:text-3xl"
        >
          {heading}
        </h2>
        <p className="mt-3 text-sm text-foreground/70">
          All factual claims on this page are drawn from the following sources.
          Wikipedia is used as a navigational reference; specific historical
          claims are corroborated against the primary and academic sources
          below where possible.
        </p>

        <ol className="mt-8 space-y-6 text-sm sm:text-base">
          {sources.map((source, i) => (
            <li
              key={source.id}
              id={`source-${source.id}`}
              className="leading-relaxed"
            >
              <p>
                <span
                  aria-hidden="true"
                  className="mr-2 inline-block w-6 text-right font-mono text-xs text-sea-600"
                >
                  {i + 1}.
                </span>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-sea-700 underline decoration-sea-300 underline-offset-4 transition-colors hover:text-sea-900 hover:decoration-sea-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-600"
                >
                  {source.title}
                </a>
              </p>
              <p className="mt-1 pl-8 text-xs text-foreground/60">
                <span className="font-medium text-foreground/75">
                  {source.publisher}
                </span>
                {" · accessed "}
                <time dateTime={source.accessedDate}>{source.accessedDate}</time>
                {" · id "}
                <code className="font-mono">{source.id}</code>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
