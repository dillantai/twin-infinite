const hexColor = /^#([0-9A-F]{6})$/;

/** Relative luminance where black text and white text contrast equally. Keep in sync with studio/schemaTypes/colorContrast.ts. */
export const lightBackgroundLuminance = 0.179;

export function normalizeHex(value: string) {
  const match = /^#([0-9a-fA-F]{6})$/.exec(value.trim());
  return match ? `#${match[1].toUpperCase()}` : null;
}

function channel(value: number) {
  const srgb = value / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string) {
  const color = normalizeHex(hex);
  if (!color || !hexColor.test(color)) return null;
  const red = channel(Number.parseInt(color.slice(1, 3), 16));
  const green = channel(Number.parseInt(color.slice(3, 5), 16));
  const blue = channel(Number.parseInt(color.slice(5, 7), 16));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function isLightBackground(hex: string) {
  const luminance = relativeLuminance(hex);
  if (luminance === null) return null;
  return luminance > lightBackgroundLuminance;
}
