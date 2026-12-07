import {ColorWheelIcon} from '@sanity/icons/ColorWheel'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {backgroundContrastWarnings, isHexColor, normalizeHex} from './colorContrast'
import {ColorSwatch, HexColorInput} from './hexColorInput'
import {PaletteColorInput} from './paletteColorInput'
import {SectionBackgroundField} from './sectionBackgroundField'
import {landingSections, type LandingSectionName} from './sections'

const deepWalnut = 'deep-walnut'
const oliveWood = 'olive-wood'
const coffeeBean = 'coffee-bean'
const paleSky = 'pale-sky'

const pageSurfaces = [
  {name: 'navigation', title: 'Header'},
  ...landingSections.map((section) => ({name: section.name, title: section.title})),
  {name: 'footer', title: 'Footer'},
] as const

function hexField(name: string, title: string, description: string) {
  return defineField({
    name,
    title,
    type: 'string',
    description,
    components: {input: HexColorInput},
    validation: (rule) =>
      rule.required().custom((value) => {
        if (!value) return true
        return isHexColor(normalizeHex(value) ?? '') || 'Use a color like #4A341B.'
      }),
  })
}

export const backgroundColor = defineType({
  name: 'backgroundColor',
  title: 'Background color',
  type: 'object',
  icon: ColorWheelIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      description: 'Name shown when choosing this color for a section.',
      validation: (rule) =>
        rule
          .required()
          .max(40)
          .custom((value, context) => {
            const name = value?.trim()
            if (!name) return true

            const colors = context.document?.backgroundColors
            if (!Array.isArray(colors)) return true

            const parent = context.parent
            const ownKey =
              parent &&
              typeof parent === 'object' &&
              '_key' in parent &&
              typeof parent._key === 'string'
                ? parent._key
                : undefined
            const duplicate = colors.some((item) => {
              if (!item || typeof item !== 'object' || !('name' in item)) return false
              if ('_key' in item && item._key === ownKey) return false
              return (
                typeof item.name === 'string' &&
                item.name.trim().toLowerCase() === name.toLowerCase()
              )
            })

            return duplicate ? 'Another background color already uses this name.' : true
          }),
    }),
    defineField({
      name: 'value',
      title: 'Color',
      type: 'string',
      description:
        'A dark or light section background. Dark backgrounds use the dark text and link colors. Light backgrounds use the light text and link colors.',
      components: {input: HexColorInput},
      validation: (rule) => [
        rule.required().custom((value) => {
          if (!value) return true
          const color = normalizeHex(value)
          return (Boolean(color) && isHexColor(color)) || 'Use a color like #4A341B.'
        }),
        rule
          .custom((value, context) => {
            if (typeof value !== 'string' || !value) return true
            const color = normalizeHex(value)
            if (!color || !isHexColor(color)) return true
            const warnings = backgroundContrastWarnings(color, context.document)
            return warnings.length > 0 ? warnings : true
          })
          .warning(),
      ],
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'value'},
    prepare({title, subtitle}) {
      const color = typeof subtitle === 'string' ? (normalizeHex(subtitle) ?? undefined) : undefined
      return {
        title: title || 'Untitled color',
        subtitle: color,
        media: <ColorSwatch color={color} />,
      }
    },
  },
})

function isLandingSection(name: string): name is LandingSectionName {
  return landingSections.some((section) => section.name === name)
}

function chosenColor(value: unknown, colors: unknown) {
  if (typeof value !== 'string' || !value) return true
  if (!Array.isArray(colors)) return 'Add a background color first.'
  const match = colors.some(
    (item) => item && typeof item === 'object' && '_key' in item && item._key === value,
  )
  return match || 'That color is no longer in the background colors list.'
}

export const sectionBackgrounds = defineType({
  name: 'sectionBackgrounds',
  title: 'Section backgrounds',
  type: 'object',
  description: 'Pick one of the background colors above for each part of the page.',
  fields: pageSurfaces.map((surface) =>
    defineField({
      name: surface.name,
      title: surface.title,
      type: 'string',
      components: {
        input: PaletteColorInput,
        ...(isLandingSection(surface.name) ? {field: SectionBackgroundField} : {}),
      },
      validation: (rule) =>
        rule
          .required()
          .custom((value, context) => chosenColor(value, context.document?.backgroundColors)),
    }),
  ),
})

export const colorThemeFields = [
  hexField(
    'textOnDark',
    'Text on dark backgrounds',
    'Text color when a section background is dark.',
  ),
  hexField(
    'textOnLight',
    'Text on light backgrounds',
    'Text color when a section background is light.',
  ),
  hexField(
    'linkOnDark',
    'Link accent on dark backgrounds',
    'Link color when a section background is dark.',
  ),
  hexField(
    'linkOnLight',
    'Link accent on light backgrounds',
    'Link color when a section background is light.',
  ),
  defineField({
    name: 'backgroundColors',
    title: 'Background colors',
    type: 'array',
    description: 'Name up to 5 colors. Each part of the page picks one of these.',
    of: [defineArrayMember({type: 'backgroundColor'})],
    validation: (rule) => rule.required().min(1).max(5).error('Add 1 to 5 background colors.'),
    initialValue: [
      {_key: deepWalnut, _type: 'backgroundColor', name: 'color/cumberland-silt', value: '#4A341B'},
      {_key: oliveWood, _type: 'backgroundColor', name: 'color/dickson-loam', value: '#715A3F'},
      {_key: coffeeBean, _type: 'backgroundColor', name: 'color/pocosin-peat', value: '#190A04'},
      {_key: paleSky, _type: 'backgroundColor', name: 'color/smoky-haze', value: '#C6D3E4'},
    ],
  }),
  defineField({
    name: 'sectionBackgrounds',
    type: 'sectionBackgrounds',
    initialValue: {
      navigation: coffeeBean,
      hero: coffeeBean,
      statement: paleSky,
      whatWeDo: deepWalnut,
      howWeWork: coffeeBean,
      whoWeWorkWith: oliveWood,
      whoWeAre: paleSky,
      selectProjects: deepWalnut,
      letsWorkTogether: coffeeBean,
      footer: coffeeBean,
    },
  }),
]
