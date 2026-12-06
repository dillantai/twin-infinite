import {defineField} from 'sanity'

/**
 * Fixed landing-page sections. Order here is the page order.
 * Adding a section means a new object type, a field on `landingPage`,
 * an entry in this list (so the nav can target it), and a branch in
 * `LANDING_PAGE_QUERY`.
 */
export const landingSections = [
  {name: 'hero', title: 'Hero', defaultSlug: 'hero'},
] as const

export type LandingSectionName = (typeof landingSections)[number]['name']

const slugMaxLength = 40
const slugPattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/

export function sectionSlugField(sectionName: LandingSectionName) {
  const section = landingSections.find((item) => item.name === sectionName)

  return defineField({
    name: 'slug',
    type: 'slug',
    description: `Lowercase words separated by hyphens, up to ${slugMaxLength} characters. The navigation bar uses it to jump here.`,
    initialValue: {current: section?.defaultSlug},
    validation: (rule) =>
      rule.required().custom((value, context) => {
        const current = value?.current
        if (!current) return 'Required'
        if (current.length > slugMaxLength || !slugPattern.test(current)) {
          return `Use lowercase words separated by hyphens, up to ${slugMaxLength} characters.`
        }

        const document = context.document
        const duplicates = landingSections.filter((item) => {
          if (item.name === sectionName || !document) return false
          const sibling = document[item.name]
          if (!sibling || typeof sibling !== 'object') return false
          const slug = 'slug' in sibling ? sibling.slug : undefined
          if (!slug || typeof slug !== 'object' || !('current' in slug)) return false
          return slug.current === current
        })

        if (duplicates.length > 0) {
          return `Already used by ${duplicates.map((item) => item.title).join(', ')}`
        }

        return true
      }),
  })
}
