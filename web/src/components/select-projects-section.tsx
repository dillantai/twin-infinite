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
    <section id={id} className={className}>
      {name ? <h2>{name}</h2> : null}
      {projects.map((project) => (
        <div key={project._key}>
          {project.year?.trim() ? <p>{project.year}</p> : null}
          <RichText value={project.title} />
          <RichText value={project.description} />
        </div>
      ))}
    </section>
  );
}
