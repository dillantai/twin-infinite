import { stegaClean } from "next-sanity";

import { hasRichText, RichText } from "@/components/rich-text";
import { SanityImage } from "@/components/sanity-image";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type WhoWeWorkWith = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["whoWeWorkWith"]>;

export function WhoWeWorkWithSection({
  whoWeWorkWith,
  className,
}: {
  whoWeWorkWith: WhoWeWorkWith | null;
  className?: string;
}) {
  const id = stegaClean(whoWeWorkWith?.slug ?? "") || undefined;
  const name = whoWeWorkWith?.name?.trim();
  const image = whoWeWorkWith?.image?.asset ? whoWeWorkWith.image : null;

  if (!id && !name && !hasRichText(whoWeWorkWith?.description) && !image) return null;

  return (
    <section id={id} className={className}>
      {image ? (
        <SanityImage className="block h-auto w-full" image={image} sizes="100vw" />
      ) : null}
      {name || hasRichText(whoWeWorkWith?.description) ? (
        <div className="px-x py-section">
          <div className="mx-auto flex w-full max-w-content flex-col gap-section">
            {name ? <h2 className="font-sans text-heading font-normal">{name}</h2> : null}
            <RichText value={whoWeWorkWith?.description} />
          </div>
        </div>
      ) : null}
    </section>
  );
}
