import { stegaClean } from "next-sanity";

import { hasRichText, RichText } from "@/components/rich-text";
import { SanityImage } from "@/components/sanity-image";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type WhoWeAre = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["whoWeAre"]>;

export function WhoWeAreSection({
  whoWeAre,
  className,
}: {
  whoWeAre: WhoWeAre | null;
  className?: string;
}) {
  const id = stegaClean(whoWeAre?.slug ?? "") || undefined;
  const name = whoWeAre?.name?.trim();
  const profiles = (whoWeAre?.profiles ?? []).filter(
    (profile) => hasRichText(profile.text) || profile.portrait?.asset,
  );

  if (!id && !name && !hasRichText(whoWeAre?.description) && profiles.length === 0) return null;

  return (
    <section id={id} className={[className, "px-x py-section"].filter(Boolean).join(" ")}>
      <div className="mx-auto flex w-full max-w-content flex-col gap-section">
        {name ? <h2 className="font-sans text-heading font-normal">{name}</h2> : null}
        <RichText value={whoWeAre?.description} />
        {profiles.length > 0 ? (
          <div className="grid grid-cols-2">
            {profiles.map((profile) => (
              <div key={profile._key} className="flex min-w-0 flex-col gap-stack">
                {profile.portrait?.asset ? (
                  <SanityImage className="h-auto w-full" image={profile.portrait} />
                ) : null}
                <RichText value={profile.text} />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
