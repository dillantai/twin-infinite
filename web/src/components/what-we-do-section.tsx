import { stegaClean } from "next-sanity";

import { hasRichText, RichText } from "@/components/rich-text";
import { SanityImage } from "@/components/sanity-image";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type WhatWeDo = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["whatWeDo"]>;

const imageClassName = "block h-auto w-full desktop:h-full desktop:object-cover";
const imageSizes = "(min-width: 90rem) 50vw, 100vw";

export function WhatWeDoSection({
  whatWeDo,
  className,
}: {
  whatWeDo: WhatWeDo | null;
  className?: string;
}) {
  const id = stegaClean(whatWeDo?.slug ?? "") || undefined;
  const name = whatWeDo?.name?.trim();
  const topRightImage = whatWeDo?.topRightImage?.asset ? whatWeDo.topRightImage : null;
  const bottomLeftImage = whatWeDo?.bottomLeftImage?.asset ? whatWeDo.bottomLeftImage : null;
  const hasTop = Boolean(name || hasRichText(whatWeDo?.topLeftText) || topRightImage);
  const hasBottom = Boolean(hasRichText(whatWeDo?.bottomRightText) || bottomLeftImage);

  if (!id && !hasTop && !hasBottom) return null;

  return (
    <section id={id} className={className}>
      {hasTop ? (
        <div className={topRightImage ? "content-split" : undefined}>
          <div
            className={[
              "flex min-w-0 flex-col gap-section px-x py-section",
              topRightImage ? "desktop:col-start-2 desktop:pr-x desktop:pl-0" : "mx-auto w-full max-w-content",
            ].join(" ")}
          >
            {name ? <h2 className="font-sans text-heading font-normal">{name}</h2> : null}
            <RichText value={whatWeDo?.topLeftText} />
          </div>
          {topRightImage ? (
            <div className="desktop:col-span-2">
              <SanityImage className={imageClassName} image={topRightImage} sizes={imageSizes} />
            </div>
          ) : null}
        </div>
      ) : null}
      {hasBottom ? (
        <div className={bottomLeftImage ? "content-split" : undefined}>
          <div
            className={[
              "min-w-0 px-x py-section",
              bottomLeftImage
                ? "desktop:col-start-3 desktop:row-start-1 desktop:pr-0 desktop:pl-x"
                : "mx-auto w-full max-w-content",
            ].join(" ")}
          >
            <RichText value={whatWeDo?.bottomRightText} />
          </div>
          {bottomLeftImage ? (
            <div className="desktop:col-span-2 desktop:col-start-1 desktop:row-start-1">
              <SanityImage className={imageClassName} image={bottomLeftImage} sizes={imageSizes} />
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
