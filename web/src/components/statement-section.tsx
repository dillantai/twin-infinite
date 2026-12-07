import { stegaClean } from "next-sanity";

import { hasRichText, RichText } from "@/components/rich-text";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type Statement = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["statement"]>;

export function StatementSection({
  statement,
  className,
}: {
  statement: Statement | null;
  className?: string;
}) {
  const id = stegaClean(statement?.slug ?? "") || undefined;

  if (!id && !hasRichText(statement?.statement) && !hasRichText(statement?.description)) return null;

  return (
    <section id={id} className={[className, "px-x py-section"].filter(Boolean).join(" ")}>
      <div className="mx-auto flex w-full max-w-content flex-col gap-section">
        <div className="max-w-[850px] font-sans text-heading font-normal">
          <RichText value={statement?.statement} />
        </div>
        {hasRichText(statement?.description) ? (
          <div className="desktop:pl-[704px]">
            <div className="max-w-[512px]">
              <RichText value={statement?.description} />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
