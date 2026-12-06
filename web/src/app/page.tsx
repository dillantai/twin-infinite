import { HeroSection } from "@/components/hero-section";
import { StatementSection } from "@/components/statement-section";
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
      </main>
    </>
  );
}
