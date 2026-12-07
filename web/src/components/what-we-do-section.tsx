import { stegaClean } from "next-sanity";

import { hasRichText, RichText } from "@/components/rich-text";
import { SanityImage } from "@/components/sanity-image";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type WhatWeDo = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["whatWeDo"]>;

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

  if (
    !id &&
    !name &&
    !hasRichText(whatWeDo?.topLeftText) &&
    !hasRichText(whatWeDo?.bottomRightText) &&
    !topRightImage &&
    !bottomLeftImage
  ) {
    return null;
  }

  return (
    <section id={id} className={className}>
      {name ? <h2>{name}</h2> : null}
      <div className="grid grid-cols-2">
        <div className="min-w-0">
          <RichText value={whatWeDo?.topLeftText} />
        </div>
        <div className="min-w-0">
          {topRightImage ? <SanityImage className="h-auto w-full" image={topRightImage} /> : null}
        </div>
        <div className="min-w-0">
          {bottomLeftImage ? (
            <SanityImage className="h-auto w-full" image={bottomLeftImage} />
          ) : null}
        </div>
        <div className="min-w-0">
          <RichText value={whatWeDo?.bottomRightText} />
        </div>
      </div>
    </section>
  );
}
