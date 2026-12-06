import { stegaClean } from "next-sanity";

import { hasRichText, RichText } from "@/components/rich-text";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type Statement = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["statement"]>;

export function StatementSection({ statement }: { statement: Statement | null }) {
  const id = stegaClean(statement?.slug ?? "") || undefined;

  if (!id && !hasRichText(statement?.statement) && !hasRichText(statement?.description)) return null;

  return (
    <section id={id}>
      <RichText value={statement?.statement} />
      <RichText value={statement?.description} />
    </section>
  );
}
