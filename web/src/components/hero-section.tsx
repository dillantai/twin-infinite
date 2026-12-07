import { stegaClean } from "next-sanity";

import { hasRichText, RichText } from "@/components/rich-text";
import { SanityImage } from "@/components/sanity-image";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type Hero = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["hero"]>;

const onLightTone = "text-(--text-on-light) [--link-accent:var(--link-on-light)]";
const onDarkTone = "text-(--text-on-dark) [--link-accent:var(--link-on-dark)]";

export function HeroSection({ hero, className }: { hero: Hero | null; className?: string }) {
  const id = stegaClean(hero?.slug ?? "") || undefined;
  const image = hero?.image?.asset ? hero.image : null;
  const onLight = stegaClean(hero?.textOn ?? "") === "light";
  const tone = onLight ? onLightTone : onDarkTone;

  if (!id && !hasRichText(hero?.text) && !image) return null;

  const headline = hasRichText(hero?.text) ? (
    <div className={["relative max-w-[780px] font-sans text-heading font-normal", tone].join(" ")}>
      <RichText value={hero?.text} />
    </div>
  ) : null;

  if (!image) {
    return (
      <section id={id} className={className}>
        <div className="px-x py-section">
          <div className="mx-auto w-full max-w-content">{headline}</div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className={className}>
      <div className="relative flex h-[800px] flex-col justify-end overflow-hidden px-x pb-12 tablet:h-[650px] desktop:h-[774px] desktop:pb-section">
        <SanityImage
          className="object-cover"
          fill
          image={image}
          sizes="100vw"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_45%,rgba(0,0,0,0.55))]"
        />
        {headline ? (
          <div className="relative mx-auto w-full max-w-content">{headline}</div>
        ) : null}
      </div>
    </section>
  );
}
