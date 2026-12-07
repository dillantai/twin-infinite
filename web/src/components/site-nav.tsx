import { stegaClean } from "next-sanity";

import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type Navigation = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["navigation"]>;

function anchorHref(slug: string | null) {
  const id = stegaClean(slug ?? "");
  return id ? `#${id}` : undefined;
}

function linkLabel(item: { title: string | null; name: string | null }) {
  return item.title?.trim() || item.name?.trim() || "";
}

export function SiteNav({
  title,
  items,
  className,
}: {
  title: string | null;
  items: Navigation["items"];
  className?: string;
}) {
  const links = (items ?? []).flatMap((item) => {
    const label = linkLabel(item);
    return label ? [{ ...item, label }] : [];
  });

  if (!title && links.length === 0) return null;

  return (
    <header className={[className, "px-x py-section"].filter(Boolean).join(" ")}>
      <nav aria-label="Primary" className="mx-auto w-full max-w-content">
        {title ? <p className="font-sans text-heading font-normal">{title}</p> : null}
        {links.length > 0 ? (
          <ul>
            {links.map((item) => {
              const href = anchorHref(item.slug);
              return (
                <li key={item._key}>
                  {href ? (
                    <a
                      className="hover:text-(--link-accent) hover:no-underline desktop:text-2xl desktop:leading-[1.05]"
                      href={href}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span className="desktop:text-2xl desktop:leading-[1.05]">{item.label}</span>
                  )}
                </li>
              );
            })}
          </ul>
        ) : null}
      </nav>
    </header>
  );
}
