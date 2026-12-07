import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

import { urlFor } from "@/sanity/lib/image";
import { cachedSanity, SanityLive } from "@/sanity/lib/live";
import { SEO_QUERY } from "@/sanity/lib/queries";
import "./globals.css";

const rethinkSans = Rethink_Sans({
  variable: "--font-rethink-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { data: seo } = await cachedSanity({
    query: SEO_QUERY,
    perspective: "published",
    stega: false,
  });

  const title = seo?.title || "Twin Infinite";
  const description = seo?.description || undefined;
  const metadata: Metadata = { title, description };

  const imageUrl = seo?.image?.asset
    ? urlFor(seo.image).width(1200).height(630).fit("crop").url()
    : null;
  if (imageUrl) {
    metadata.openGraph = {
      title,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: seo?.image?.alt ?? "" }],
    };
  }

  if (seo?.noIndex) metadata.robots = { index: false, follow: false };

  return metadata;
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <html
      lang="en"
      className={`${rethinkSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <SanityLive includeDrafts={isDraftMode} />
        {isDraftMode && <VisualEditing />}
      </body>
    </html>
  );
}
