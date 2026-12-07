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
        {projects.map((project) => (
          <div key={project._key} className="flex flex-col gap-stack">
            {project.year?.trim() ? <p>{project.year}</p> : null}
            <div className="font-sans text-body font-normal">
              <RichText value={project.title} />
            </div>
            <RichText value={project.description} />
          </div>
        ))}
      </div>
    </section>
  );
}
