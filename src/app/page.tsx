import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { HistorySection } from "@/components/HistorySection";
import { SectionNav } from "@/components/SectionNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SourcesList } from "@/components/SourcesList";
import { Timeline } from "@/components/Timeline";
import { Uncertainties } from "@/components/Uncertainties";
import {
  collectUncertainties,
  getLastUpdated,
  history,
  sortedTimeline,
} from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { FEATURE_SECTION_ID } from "@/types/history";

const TIMELINE_ID = "timeline";
const SOURCES_ID = "sources";
const NOTES_ID = "notes";

export const metadata: Metadata = {
  title: history.seo.title,
  description: history.seo.description,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: history.seo.ogTitle,
    description: history.seo.ogDescription,
    url: SITE_URL,
    type: "article",
  },
};

export default function HomePage() {
  const lastUpdated = getLastUpdated();
  const uncertainties = collectUncertainties();
  const timeline = sortedTimeline();

  const navItems = [
    ...history.sections.map((s) => ({ id: s.id, label: s.title })),
    { id: TIMELINE_ID, label: "Timeline" },
    { id: SOURCES_ID, label: "Sources" },
  ];

  const firstSectionId = history.sections[0]?.id ?? TIMELINE_ID;

  return (
    <>
      <Hero
        nameEn={history.hero.nameEn}
        nameTh={history.hero.nameTh}
        altSpellings={history.hero.altSpellings}
        tagline={history.hero.tagline}
        ctaHref={`#${firstSectionId}`}
        ctaLabel="Read the history"
        lastUpdated={lastUpdated}
      />

      <SectionNav items={navItems} />

      <main id="main">
        {history.sections.map((section) => {
          const isFeature = section.id === FEATURE_SECTION_ID;
          return (
            <HistorySection
              key={section.id}
              section={section}
              emphasis={isFeature}
              eyebrow={isFeature ? "Centerpiece" : undefined}
            />
          );
        })}

        <Timeline
          id={TIMELINE_ID}
          heading="Timeline"
          description="Key events shaping Koh Kood, from the Chong settlement of the eastern mainland through the 1907 treaty to its modern administrative identity."
          entries={timeline}
        />

        <Uncertainties
          id={NOTES_ID}
          heading="Editorial notes & uncertainties"
          items={uncertainties}
        />

        <SourcesList
          id={SOURCES_ID}
          heading="Sources"
          sources={history.sources}
        />
      </main>

      <SiteFooter lastUpdated={lastUpdated} />
    </>
  );
}
