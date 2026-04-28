import { REPO_URL, SITE_NAME } from "@/lib/site";

interface SiteFooterProps {
  lastUpdated: string;
}

export function SiteFooter({ lastUpdated }: SiteFooterProps) {
  return (
    <footer className="border-t border-sea-100 bg-sea-900 py-12 text-sea-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-white">{SITE_NAME}</p>
          <p className="mt-1 text-sea-100/80">
            A demo project built by{" "}
            <span className="font-medium text-white">koh-kood-web-team</span>.
            Content last updated{" "}
            <time dateTime={lastUpdated} className="font-medium text-white">
              {lastUpdated}
            </time>
            .
          </p>
        </div>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          View source
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  );
}
