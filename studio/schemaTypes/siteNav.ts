import {CogIcon} from '@sanity/icons/Cog'
import {LinkIcon} from '@sanity/icons/Link'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {colorThemeFields} from './colorTheme'
import {landingSections, type LandingSectionName} from './sections'
import {SiteSettingsInput} from './siteSettingsInput'

const sectionOptions = landingSections.map((section) => ({
  title: section.title,
  value: section.name,
}))

function sectionTitle(value: string | undefined) {
  return landingSections.find((section) => section.name === value)?.title
}

export const navItem = defineType({
  name: 'navItem',
  title: 'Navigation item',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'Label in the navigation bar. Leave empty to use the section name.',
    }),
    defineField({
      name: 'section',
      type: 'string',
      description: 'Which section this navigation bar link jumps to.',
      options: {list: sectionOptions},
      initialValue: 'hero' satisfies LandingSectionName,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'title', section: 'section'},
    prepare({title, section}) {
      const sectionLabel = sectionTitle(section) ?? 'No section'
      return {
        title: title || sectionLabel,
        subtitle: title ? sectionLabel : undefined,
      }
    },
  },
})

export const navigationBar = defineType({
  name: 'navigationBar',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  __experimental_formPreviewTitle: false,
  components: {input: SiteSettingsInput},
  preview: {
    prepare: () => ({title: 'Site Settings'}),
  },
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'Name shown in the navigation bar.',
      initialValue: 'Twin Infinite',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Navigation Bar Items',
      type: 'array',
      of: [defineArrayMember({type: 'navItem'})],
      initialValue: [{_key: 'hero', _type: 'navItem', section: 'hero'}],
    }),
    defineField({
      name: 'seoTitle',
      title: 'Site title',
      type: 'string',
      description: 'Title in the browser tab and search results. Up to 60 characters.',
      initialValue: 'Twin Infinite',
      validation: (rule) =>
        rule.max(60).warning('Up to 60 characters shows best in search results.'),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Site description',
      type: 'text',
      rows: 3,
      description: 'Summary in search results. Up to 160 characters.',
      initialValue: 'Twin Infinite',
      validation: (rule) =>
        rule.max(160).warning('Up to 160 characters shows best in search results.'),
    }),
    defineField({
      name: 'seoImage',
      title: 'Share image',
      type: 'image',
      description: 'Picture shown when someone shares the site. 1200 by 630 pixels works best.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          description: 'Words that describe the picture.',
        }),
      ],
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines',
      type: 'boolean',
      description: 'Turn this on to keep the site out of search results.',
      initialValue: false,
    }),
    ...colorThemeFields,
    defineField({
      name: 'footerText',
      title: 'Footer text',
      type: 'string',
      description:
        'Text shown in the footer. Options: {{year}} for the current year, {{site-title}} for the title shown in the navigation bar.',
      initialValue: '{{year}} {{site-title}}',
    }),
  ],
})
