import { stegaClean } from "next-sanity";

import { isLightBackground, normalizeHex } from "@/lib/color-contrast";

export const pageRegions = [
  "navigation",
  "hero",
  "statement",
  "whatWeDo",
  "howWeWork",
  "whoWeWorkWith",
  "whoWeAre",
  "selectProjects",
  "letsWorkTogether",
  "footer",
] as const;

export type PageRegion = (typeof pageRegions)[number];

export type ColorTheme = {
  textOnDark?: string | null;
  textOnLight?: string | null;
  linkOnDark?: string | null;
  linkOnLight?: string | null;
  backgroundColors?: Array<{
    _key: string;
    name?: string | null;
    value?: string | null;
  }> | null;
  sectionBackgrounds?: Partial<Record<PageRegion, string | null>> | null;
} | null;

const regionClasses = {
  navigation:
    "bg-(--navigation-bg) text-(--navigation-text) [--link-accent:var(--navigation-link)]",
  hero: "bg-(--hero-bg) text-(--hero-text) [--link-accent:var(--hero-link)]",
  statement:
    "bg-(--statement-bg) text-(--statement-text) [--link-accent:var(--statement-link)]",
  whatWeDo:
    "bg-(--whatWeDo-bg) text-(--whatWeDo-text) [--link-accent:var(--whatWeDo-link)]",
  howWeWork:
    "bg-(--howWeWork-bg) text-(--howWeWork-text) [--link-accent:var(--howWeWork-link)]",
  whoWeWorkWith:
    "bg-(--whoWeWorkWith-bg) text-(--whoWeWorkWith-text) [--link-accent:var(--whoWeWorkWith-link)]",
  whoWeAre:
    "bg-(--whoWeAre-bg) text-(--whoWeAre-text) [--link-accent:var(--whoWeAre-link)]",
  selectProjects:
    "bg-(--selectProjects-bg) text-(--selectProjects-text) [--link-accent:var(--selectProjects-link)]",
  letsWorkTogether:
    "bg-(--letsWorkTogether-bg) text-(--letsWorkTogether-text) [--link-accent:var(--letsWorkTogether-link)]",
  footer: "bg-(--footer-bg) text-(--footer-text) [--link-accent:var(--footer-link)]",
} as const satisfies Record<PageRegion, string>;

function cleanHex(value: string | null | undefined) {
  return normalizeHex(stegaClean(value ?? ""));
}

function regionColors(theme: ColorTheme | null | undefined, region: PageRegion) {
  const colorKey = stegaClean(theme?.sectionBackgrounds?.[region] ?? "");
  const backgroundColor = theme?.backgroundColors?.find(
    (color) => stegaClean(color._key) === colorKey,
  );
  const background = cleanHex(backgroundColor?.value);
  if (!background) return null;

  const light = isLightBackground(background);
  return {
    background,
    text: cleanHex(light ? theme?.textOnLight : theme?.textOnDark),
    link: cleanHex(light ? theme?.linkOnLight : theme?.linkOnDark),
  };
}

export function regionClassName(region: PageRegion) {
  return regionClasses[region];
}

export function themeVariables(theme: ColorTheme | null | undefined) {
  const declarations: string[] = [];
  const textOnDark = cleanHex(theme?.textOnDark);
  const textOnLight = cleanHex(theme?.textOnLight);
  const linkOnDark = cleanHex(theme?.linkOnDark);
  const linkOnLight = cleanHex(theme?.linkOnLight);

  if (textOnDark) declarations.push(`--text-on-dark: ${textOnDark};`);
  if (textOnLight) declarations.push(`--text-on-light: ${textOnLight};`);
  if (linkOnDark) declarations.push(`--link-on-dark: ${linkOnDark};`);
  if (linkOnLight) declarations.push(`--link-on-light: ${linkOnLight};`);

  for (const region of pageRegions) {
    const colors = regionColors(theme, region);
    if (!colors) continue;
    declarations.push(`--${region}-bg: ${colors.background};`);
    if (colors.text) declarations.push(`--${region}-text: ${colors.text};`);
    if (colors.link) declarations.push(`--${region}-link: ${colors.link};`);
  }

  return declarations.length > 0 ? `:root { ${declarations.join(" ")} }` : "";
}
