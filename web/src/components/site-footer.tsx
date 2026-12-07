import { cacheLife } from "next/cache";
import { stegaClean } from "next-sanity";

const yearToken = "{{year}}";
const siteTitleToken = "{{site-title}}";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function footerLine(template: string, siteTitle: string, year: string) {
  return template.replaceAll(yearToken, year).replaceAll(siteTitleToken, siteTitle).trim();
}

export async function SiteFooter({
  siteTitle,
  footerText,
  className,
}: {
  siteTitle: string | null;
  footerText: string | null;
  className?: string;
}) {
  const title = stegaClean(siteTitle ?? "").trim();
  const template = stegaClean(footerText ?? "");
  const year = template.includes(yearToken) ? String(await currentYear()) : "";
  const text = template ? footerLine(template, title, year) : "";

  if (!title && !text) return null;

  return (
    <footer className={[className, "border-t border-current"].filter(Boolean).join(" ")}>
      <div className="px-x py-section">
        <div className="mx-auto flex w-full max-w-content flex-col items-start gap-stack tablet:flex-row tablet:items-baseline tablet:justify-between">
          {title ? <p className="font-sans text-heading font-normal">{title}</p> : null}
          {text ? <p>{text}</p> : null}
        </div>
      </div>
    </footer>
  );
}
