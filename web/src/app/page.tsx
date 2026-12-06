import { cachedSanity } from "@/sanity/lib/live";
import { DOCUMENT_COUNT_QUERY } from "@/sanity/lib/queries";

export default async function Home() {
  const { data: documentCount } = await cachedSanity({
    query: DOCUMENT_COUNT_QUERY,
    perspective: "published",
    stega: false,
  });

  return (
    <main className="flex flex-1 items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <h1 className="text-4xl font-semibold tracking-tight">Twin Infinite</h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          Sanity is connected
          {typeof documentCount === "number" ? ` · ${documentCount} documents.` : "."}
        </p>
      </div>
    </main>
  );
}
