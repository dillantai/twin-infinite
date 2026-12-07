import type { ReactNode } from "react";

/**
 * Heading beside body copy from the desktop breakpoint up.
 * The heading column is the 480px measure used on desktop; below that the
 * body stacks under the heading at the normal section gap.
 */
export function IndentedColumns({
  heading,
  children,
}: {
  heading?: ReactNode;
  children?: ReactNode;
}) {
  if (!heading) return children ? <div className="min-w-0">{children}</div> : null;

  return (
    <div className="flex flex-col gap-section desktop:flex-row desktop:items-start desktop:gap-x">
      <div className="min-w-0 desktop:w-[480px] desktop:shrink-0">{heading}</div>
      {children ? <div className="min-w-0 desktop:flex-1">{children}</div> : null}
    </div>
  );
}
