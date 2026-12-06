import { cachedSanity } from "@/sanity/lib/live";
import { LANDING_PAGE_QUERY } from "@/sanity/lib/queries";

export default async function Home() {
  const { data: landingPage } = await cachedSanity({
    query: LANDING_PAGE_QUERY,
    perspective: "published",
    stega: false,
  });

  return (
    <main className="flex flex-1 items-center justify-center px-6">
      <h1 className="text-4xl font-semibold tracking-tight">
        {landingPage?.title ?? "Twin Infinite"}
      </h1>
    </main>
  );
}
