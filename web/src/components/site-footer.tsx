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
}: {
  siteTitle: string | null;
  footerText: string | null;
}) {
  const title = stegaClean(siteTitle ?? "").trim();
  const template = stegaClean(footerText ?? "");
  const year = template.includes(yearToken) ? String(await currentYear()) : "";
  const text = template ? footerLine(template, title, year) : "";

  if (!title && !text) return null;

  return (
    <footer>
      {title ? <p>{title}</p> : null}
      {text ? <p>{text}</p> : null}
    </footer>
  );
}
