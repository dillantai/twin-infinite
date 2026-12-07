import { stegaClean } from "next-sanity";

import { hasRichText, RichText } from "@/components/rich-text";
import { SanityImage } from "@/components/sanity-image";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type LetsWorkTogether = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["letsWorkTogether"]>;

export function LetsWorkTogetherSection({
  letsWorkTogether,
  className,
}: {
  letsWorkTogether: LetsWorkTogether | null;
  className?: string;
}) {
  const id = stegaClean(letsWorkTogether?.slug ?? "") || undefined;
  const name = letsWorkTogether?.name?.trim();
  const image = letsWorkTogether?.image?.asset ? letsWorkTogether.image : null;

  if (!id && !name && !hasRichText(letsWorkTogether?.description) && !image) return null;

  return (
    <section id={id} className={className}>
      {name ? <h2>{name}</h2> : null}
      {image ? <SanityImage className="h-auto w-full" image={image} /> : null}
      <RichText value={letsWorkTogether?.description} />
    </section>
  );
}
