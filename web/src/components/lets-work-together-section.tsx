import { stegaClean } from "next-sanity";

import { IndentedColumns } from "@/components/indented-columns";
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
  const hasText = Boolean(name || hasRichText(letsWorkTogether?.description));

  if (!id && !hasText && !image) return null;

  return (
    <section id={hasText ? undefined : id} className={className}>
      {image ? <SanityImage className="block h-auto w-full" image={image} sizes="100vw" /> : null}
      {hasText ? (
        <div id={id} className="px-x pt-section-lg pb-section">
          <div className="mx-auto w-full max-w-content">
            <IndentedColumns
              heading={
                name ? <h2 className="font-sans text-heading font-normal">{name}</h2> : undefined
              }
            >
              <RichText value={letsWorkTogether?.description} />
            </IndentedColumns>
          </div>
        </div>
      ) : null}
    </section>
  );
}
