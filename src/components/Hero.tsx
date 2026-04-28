interface HeroProps {
  nameEn: string;
  nameTh: string;
  altSpellings: string[];
  tagline: string;
  ctaHref: string;
  ctaLabel: string;
  lastUpdated: string;
}

/**
 * Full-width hero with a CSS-only sea/sand gradient treatment in lieu of
 * licensed photography. The Thai island name is rendered in Noto Sans Thai
 * via the `:lang(th)` rule in globals.css.
 */
export function Hero({
  nameEn,
  nameTh,
  altSpellings,
  tagline,
  ctaHref,
  ctaLabel,
  lastUpdated,
}: HeroProps) {
  return (
    <header
      className="relative isolate overflow-hidden text-white"
      aria-labelledby="hero-title"
    >
      {/* Decorative gradient: deep sea → shallows → sand horizon. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-sea-900 via-sea-600 to-sand-300"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.18),transparent_60%)]"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-24 sm:py-32 lg:py-40">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-sea-100/90">
          A history of a Thai island
        </p>

        <h1
          id="hero-title"
          className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl"
        >
          {nameEn}
          <span
            lang="th"
            className="ml-3 align-middle text-2xl font-medium text-sand-100 sm:text-4xl"
          >
            {nameTh}
          </span>
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed text-sea-50/95 sm:text-xl">
          {tagline}
        </p>

        {altSpellings.length > 0 && (
          <p className="text-sm text-sea-100/80">
            Also romanised as{" "}
            {altSpellings.map((s, i) => (
              <span key={s}>
                <span className="font-medium text-white">{s}</span>
                {i < altSpellings.length - 1 ? ", " : ""}
              </span>
            ))}
            .
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={ctaHref}
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-sea-900 shadow-md shadow-sea-900/20 transition-colors hover:bg-sand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {ctaLabel}
            <span aria-hidden="true" className="ml-2">
              ↓
            </span>
          </a>
          <p className="text-xs uppercase tracking-widest text-sea-100/80">
            Sources accessed{" "}
            <time dateTime={lastUpdated} className="font-medium text-white">
              {lastUpdated}
            </time>
          </p>
        </div>
      </div>
    </header>
  );
}
