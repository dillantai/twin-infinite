import { stegaClean } from "next-sanity";

import { hasRichText, RichText } from "@/components/rich-text";
import { SanityImage } from "@/components/sanity-image";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type Hero = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["hero"]>;

export function HeroSection({ hero, className }: { hero: Hero | null; className?: string }) {
  const id = stegaClean(hero?.slug ?? "") || undefined;
  const image = hero?.image?.asset ? hero.image : null;

  if (!id && !hasRichText(hero?.text) && !image) return null;

  return (
    <section id={id} className={className}>
      {image ? (
        <SanityImage className="block h-auto w-full" image={image} sizes="100vw" />
      ) : null}
      {hasRichText(hero?.text) ? (
        <div className="mx-auto w-full max-w-content px-x">
          <RichText value={hero?.text} />
        </div>
      ) : null}
    </section>
  );
}
