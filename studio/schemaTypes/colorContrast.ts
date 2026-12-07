const hexColor = /^#[0-9A-F]{6}$/

/** Relative luminance where black text and white text contrast equally. */
export const lightBackgroundLuminance = 0.179

const bodyTextContrast = 4.5

export function normalizeHex(value: string) {
  const match = /^#([0-9a-fA-F]{6})$/.exec(value.trim())
  return match ? `#${match[1].toUpperCase()}` : null
}

export function isHexColor(value: unknown): value is string {
  return typeof value === 'string' && hexColor.test(value)
}

function channel(value: number) {
  const srgb = value / 255
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}

export function relativeLuminance(hex: string) {
  const color = normalizeHex(hex)
  if (!color) return null
  const red = channel(Number.parseInt(color.slice(1, 3), 16))
  const green = channel(Number.parseInt(color.slice(3, 5), 16))
  const blue = channel(Number.parseInt(color.slice(5, 7), 16))
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

export function isLightBackground(hex: string) {
  const luminance = relativeLuminance(hex)
  if (luminance === null) return null
  return luminance > lightBackgroundLuminance
}

export function contrastRatio(background: string, foreground: string) {
  const backgroundLuminance = relativeLuminance(background)
  const foregroundLuminance = relativeLuminance(foreground)
  if (backgroundLuminance === null || foregroundLuminance === null) return null
  const lighter = Math.max(backgroundLuminance, foregroundLuminance)
  const darker = Math.min(backgroundLuminance, foregroundLuminance)
  return (lighter + 0.05) / (darker + 0.05)
}

type ContrastWarning = {message: string; level: 'warning'}

function readHex(document: unknown, field: string) {
  if (!document || typeof document !== 'object' || !(field in document)) return null
  const value = document[field as keyof typeof document]
  return typeof value === 'string' ? normalizeHex(value) : null
}

export function backgroundContrastWarnings(
  background: string,
  document: unknown,
): ContrastWarning[] {
  const light = isLightBackground(background)
  if (light === null) return []

  const tone = light ? 'light' : 'dark'
  const text = readHex(document, light ? 'textOnLight' : 'textOnDark')
  const link = readHex(document, light ? 'linkOnLight' : 'linkOnDark')
  const warnings: ContrastWarning[] = []

  const textRatio = text ? contrastRatio(background, text) : null
  if (textRatio !== null && textRatio < bodyTextContrast) {
    warnings.push({
      level: 'warning',
      message: `Text on ${tone} backgrounds is ${textRatio.toFixed(1)}:1 on this color. Aim for ${bodyTextContrast}:1.`,
    })
  }

  const linkRatio = link ? contrastRatio(background, link) : null
  if (linkRatio !== null && linkRatio < bodyTextContrast) {
    warnings.push({
      level: 'warning',
      message: `Link accent on ${tone} backgrounds is ${linkRatio.toFixed(1)}:1 on this color. Aim for ${bodyTextContrast}:1.`,
    })
  }

  return warnings
}
