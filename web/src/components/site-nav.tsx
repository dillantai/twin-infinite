import { stegaClean } from "next-sanity";

import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type Navigation = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["navigation"]>;

function anchorHref(slug: string | null) {
  const id = stegaClean(slug ?? "");
  return id ? `#${id}` : undefined;
}

export function SiteNav({
  title,
  items,
}: {
  title: string | null;
  items: Navigation["items"];
}) {
  const links = (items ?? []).filter((item) => item.title);

  if (!title && links.length === 0) return null;

  return (
    <header>
      <nav aria-label="Primary">
        {title ? <p>{title}</p> : null}
        {links.length > 0 ? (
          <ul>
            {links.map((item) => {
              const href = anchorHref(item.slug);
              return (
                <li key={item._key}>
                  {href ? <a href={href}>{item.title}</a> : <span>{item.title}</span>}
                </li>
              );
            })}
          </ul>
        ) : null}
      </nav>
    </header>
  );
}
