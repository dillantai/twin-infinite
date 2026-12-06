import { stegaClean } from "next-sanity";

import { SanityImage } from "@/components/sanity-image";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type Hero = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["hero"]>;

export function HeroSection({ hero }: { hero: Hero | null }) {
  const id = stegaClean(hero?.slug ?? "") || undefined;
  const image = hero?.image?.asset ? hero.image : null;

  if (!id && !hero?.text && !image) return null;

  return (
    <section id={id}>
      {image ? <SanityImage image={image} /> : null}
      {hero?.text ? <h1>{hero.text}</h1> : null}
    </section>
  );
}
