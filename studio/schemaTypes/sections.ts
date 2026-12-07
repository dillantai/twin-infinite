import {defineField} from 'sanity'

/**
 * Fixed landing-page sections. Order here is the page order and the
 * Studio sidebar order. Adding a section means a new object type, a field
 * on `landingPage` with the same name, an entry in this list, and a branch
 * in `LANDING_PAGE_QUERY`.
 */
export const landingSections = [
  {name: 'hero', title: 'Hero', defaultSlug: 'hero', nameOnPage: false},
  {name: 'statement', title: 'Statement', defaultSlug: 'statement', nameOnPage: false},
  {name: 'whatWeDo', title: 'What we do', defaultSlug: 'what-we-do', nameOnPage: true},
  {name: 'howWeWork', title: 'How we work', defaultSlug: 'how-we-work', nameOnPage: true},
  {
    name: 'whoWeWorkWith',
    title: 'Who we work with',
    defaultSlug: 'who-we-work-with',
    nameOnPage: true,
  },
  {name: 'whoWeAre', title: 'Who we are', defaultSlug: 'who-we-are', nameOnPage: true},
  {
    name: 'selectProjects',
    title: 'Select projects',
    defaultSlug: 'select-projects',
    nameOnPage: true,
  },
  {
    name: 'letsWorkTogether',
    title: 'Let’s work together',
    defaultSlug: 'lets-work-together',
    nameOnPage: true,
  },
] as const

export type LandingSectionName = (typeof landingSections)[number]['name']

function ordinal(position: number) {
  const lastTwo = position % 100
  if (lastTwo >= 11 && lastTwo <= 13) return `${position}th`
  switch (position % 10) {
    case 1:
      return `${position}st`
    case 2:
      return `${position}nd`
    case 3:
      return `${position}rd`
    default:
      return `${position}th`
  }
}

export function sectionLabel(sectionName: LandingSectionName, name: string | null | undefined) {
  const text = name?.trim()
  if (text) return `${text} section`

  const index = landingSections.findIndex((item) => item.name === sectionName)
  return `${ordinal(index < 0 ? 1 : index + 1)} section (unnamed)`
}

export function sectionNameField(sectionName: LandingSectionName) {
  const section = landingSections.find((item) => item.name === sectionName)

  return defineField({
    name: 'name',
    title: 'Section name',
    type: 'string',
    description: section?.nameOnPage
      ? 'Name in the Studio and the heading on the page. The navigation bar uses it when a link has no title.'
      : 'Name in the Studio. The navigation bar uses it when a link has no title.',
    initialValue: section?.title,
  })
}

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
