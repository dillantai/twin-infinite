import { stegaClean } from "next-sanity";

import { IndentedColumns } from "@/components/indented-columns";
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
        {name || hasRichText(whoWeAre?.description) ? (
          <IndentedColumns
            heading={
              name ? <h2 className="font-sans text-heading font-normal">{name}</h2> : undefined
            }
          >
            <RichText value={whoWeAre?.description} />
          </IndentedColumns>
        ) : null}
        {profiles.length > 0 ? (
          <div className="grid gap-6 tablet:gap-8 desktop:grid-cols-2 desktop:gap-x">
            {profiles.map((profile) => (
              <article key={profile._key} className="flex min-w-0 flex-col gap-stack">
                {profile.portrait?.asset ? (
                  <SanityImage
                    className="aspect-[4/5] h-auto w-full object-cover"
                    image={profile.portrait}
                    sizes="(min-width: 90rem) 40rem, 100vw"
                  />
                ) : null}
                <RichText value={profile.text} />
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
