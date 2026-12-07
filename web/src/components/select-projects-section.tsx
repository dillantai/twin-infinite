import { stegaClean } from "next-sanity";

import { hasRichText, RichText } from "@/components/rich-text";
import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type SelectProjects = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["selectProjects"]>;

export function SelectProjectsSection({
  selectProjects,
  className,
}: {
  selectProjects: SelectProjects | null;
  className?: string;
}) {
  const id = stegaClean(selectProjects?.slug ?? "") || undefined;
  const name = selectProjects?.name?.trim();
  const projects = (selectProjects?.projects ?? []).filter(
    (project) =>
      project.year?.trim() || hasRichText(project.title) || hasRichText(project.description),
  );

  if (!id && !name && projects.length === 0) return null;

  return (
    <section id={id} className={[className, "px-x py-section"].filter(Boolean).join(" ")}>
      <div className="mx-auto flex w-full max-w-content flex-col gap-section">
        {name ? <h2 className="font-sans text-heading font-normal">{name}</h2> : null}
        {projects.length > 0 ? (
          <div>
            {projects.map((project) => {
              const year = project.year?.trim();
              return (
                <article key={project._key} className="border-t border-current">
                  <div className="flex flex-col gap-6 py-6 tablet:gap-8 tablet:py-8 desktop:flex-row desktop:items-start desktop:gap-0 desktop:py-12">
                    {year || hasRichText(project.title) ? (
                      <div className="flex min-w-0 flex-col gap-2 desktop:w-1/2 desktop:flex-row desktop:gap-x">
                        {year ? (
                          <p className="opacity-60 desktop:w-[181px] desktop:shrink-0">{year}</p>
                        ) : null}
                        <div className="min-w-0 font-sans text-body font-normal desktop:flex-1">
                          <RichText value={project.title} />
                        </div>
                      </div>
                    ) : null}
                    <div className="min-w-0 desktop:w-1/2">
                      <RichText value={project.description} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
