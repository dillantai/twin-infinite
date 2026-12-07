import { stegaClean } from "next-sanity";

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
        {name ? <h2 className="font-sans text-heading font-normal">{name}</h2> : null}
        <RichText value={howWeWork?.description} />
        {items.length > 0 ? (
          <ol className="flex list-decimal flex-col gap-stack pl-5">
            {items.map((item) => (
              <li key={item._key} className="flex flex-col gap-stack">
                <RichText value={item.heading} />
                <RichText value={item.text} />
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  );
}
