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
      <div className="content-split">
        <div />
        <div className="flex min-w-0 flex-col gap-section py-section pr-x">
          {name ? <h2 className="font-sans text-heading font-normal">{name}</h2> : null}
          <RichText value={whatWeDo?.topLeftText} />
        </div>
        <div className="col-span-2 min-w-0">
          {topRightImage ? (
            <SanityImage className="block h-auto w-full" image={topRightImage} sizes="50vw" />
          ) : null}
        </div>
        <div className="col-span-2 min-w-0">
          {bottomLeftImage ? (
            <SanityImage className="block h-auto w-full" image={bottomLeftImage} sizes="50vw" />
          ) : null}
        </div>
        <div className="min-w-0 py-section pl-x">
          <RichText value={whatWeDo?.bottomRightText} />
        </div>
        <div />
      </div>
    </section>
  );
}
