import { HeroSection } from "@/components/hero-section";
import { LetsWorkTogetherSection } from "@/components/lets-work-together-section";
import { HowWeWorkSection } from "@/components/how-we-work-section";
import { SelectProjectsSection } from "@/components/select-projects-section";
import { StatementSection } from "@/components/statement-section";
import { WhatWeDoSection } from "@/components/what-we-do-section";
import { WhoWeAreSection } from "@/components/who-we-are-section";
import { WhoWeWorkWithSection } from "@/components/who-we-work-with-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { cachedSanity } from "@/sanity/lib/live";
import { LANDING_PAGE_QUERY } from "@/sanity/lib/queries";

export default async function Home() {
  const { data: landingPage } = await cachedSanity({
    query: LANDING_PAGE_QUERY,
    perspective: "published",
    stega: false,
  });

  return (
    <>
      <SiteNav
        title={landingPage?.navigation?.title ?? null}
        items={landingPage?.navigation?.items ?? null}
      />
      <main>
        <HeroSection hero={landingPage?.hero ?? null} />
        <StatementSection statement={landingPage?.statement ?? null} />
        <WhatWeDoSection whatWeDo={landingPage?.whatWeDo ?? null} />
        <HowWeWorkSection howWeWork={landingPage?.howWeWork ?? null} />
        <WhoWeWorkWithSection whoWeWorkWith={landingPage?.whoWeWorkWith ?? null} />
        <WhoWeAreSection whoWeAre={landingPage?.whoWeAre ?? null} />
        <SelectProjectsSection selectProjects={landingPage?.selectProjects ?? null} />
        <LetsWorkTogetherSection letsWorkTogether={landingPage?.letsWorkTogether ?? null} />
      </main>
      <SiteFooter
        siteTitle={landingPage?.navigation?.title ?? null}
        footerText={landingPage?.footer?.footerText ?? null}
      />
    </>
  );
}
