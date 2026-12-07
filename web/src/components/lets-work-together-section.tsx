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
      {image ? (
        <SanityImage className="block h-auto w-full" image={image} sizes="100vw" />
      ) : null}
      {name || hasRichText(letsWorkTogether?.description) ? (
        <div className="px-x pt-section-lg pb-section">
          <div className="mx-auto flex w-full max-w-content flex-col gap-section">
            {name ? <h2 className="font-sans text-heading font-normal">{name}</h2> : null}
            <RichText value={letsWorkTogether?.description} />
          </div>
        </div>
      ) : null}
    </section>
  );
}
