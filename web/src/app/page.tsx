import { HeroSection } from "@/components/hero-section";
import { regionClassName, themeVariables } from "@/lib/region-style";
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

  const theme = landingPage?.theme;
  const themeCss = themeVariables(theme);

  return (
    <>
      {themeCss ? <style href="color-theme">{themeCss}</style> : null}
      <SiteNav
        title={landingPage?.navigation?.title ?? null}
        items={landingPage?.navigation?.items ?? null}
        className={regionClassName("navigation")}
      />
      <main>
        <HeroSection hero={landingPage?.hero ?? null} className={regionClassName("hero")} />
        <StatementSection
          statement={landingPage?.statement ?? null}
          className={regionClassName("statement")}
        />
        <WhatWeDoSection
          whatWeDo={landingPage?.whatWeDo ?? null}
          className={regionClassName("whatWeDo")}
        />
        <HowWeWorkSection
          howWeWork={landingPage?.howWeWork ?? null}
          className={regionClassName("howWeWork")}
        />
        <WhoWeWorkWithSection
          whoWeWorkWith={landingPage?.whoWeWorkWith ?? null}
          className={regionClassName("whoWeWorkWith")}
        />
        <WhoWeAreSection
          whoWeAre={landingPage?.whoWeAre ?? null}
          className={regionClassName("whoWeAre")}
        />
        <SelectProjectsSection
          selectProjects={landingPage?.selectProjects ?? null}
          className={regionClassName("selectProjects")}
        />
        <LetsWorkTogetherSection
          letsWorkTogether={landingPage?.letsWorkTogether ?? null}
          className={regionClassName("letsWorkTogether")}
        />
      </main>
      <SiteFooter
        siteTitle={landingPage?.navigation?.title ?? null}
        footerText={landingPage?.footer?.footerText ?? null}
        className={regionClassName("footer")}
      />
    </>
  );
}
