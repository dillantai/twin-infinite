import { stegaClean } from "next-sanity";

import { IndentedColumns } from "@/components/indented-columns";
import { hasRichText, RichText } from "@/components/rich-text";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type HowWeWork = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["howWeWork"]>;

export function HowWeWorkSection({
  howWeWork,
  className,
}: {
  howWeWork: HowWeWork | null;
  className?: string;
}) {
  const id = stegaClean(howWeWork?.slug ?? "") || undefined;
  const name = howWeWork?.name?.trim();
  const items = (howWeWork?.items ?? []).filter(
    (item) => hasRichText(item.heading) || hasRichText(item.text),
  );

  if (!id && !name && !hasRichText(howWeWork?.description) && items.length === 0) return null;

  return (
    <section id={id} className={[className, "px-x py-section"].filter(Boolean).join(" ")}>
      <div className="mx-auto flex w-full max-w-content flex-col gap-section">
        {name || hasRichText(howWeWork?.description) ? (
          <IndentedColumns
            heading={
              name ? <h2 className="font-sans text-heading font-normal">{name}</h2> : undefined
            }
          >
            <RichText value={howWeWork?.description} />
          </IndentedColumns>
        ) : null}
        {items.length > 0 ? (
          <ol className="list-none">
            {items.map((item, index) => (
              <li key={item._key} className="border-t border-current">
                <div className="flex flex-col gap-6 py-6 tablet:gap-8 tablet:py-8 desktop:flex-row desktop:items-start desktop:gap-x desktop:py-12">
                  <div className="flex min-w-0 items-start gap-2 tablet:gap-10 desktop:w-[720px] desktop:shrink-0 desktop:gap-x">
                    <span className="w-8 shrink-0 font-sans text-heading font-normal opacity-60 tablet:w-12 desktop:w-[70px]">
                      {index + 1}
                    </span>
                    <div className="min-w-0 font-sans text-heading font-normal">
                      <RichText value={item.heading} />
                    </div>
                  </div>
                  <div className="min-w-0 desktop:flex-1">
                    <RichText value={item.text} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  );
}
