import {CogIcon} from '@sanity/icons/Cog'
import {LinkIcon} from '@sanity/icons/Link'
import {MenuIcon} from '@sanity/icons/Menu'
import {SearchIcon} from '@sanity/icons/Search'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {landingSections, type LandingSectionName} from './sections'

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
      description: 'Words people see in the navigation bar.',
      validation: (rule) => rule.required(),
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
      return {
        title: title || 'Untitled',
        subtitle: sectionTitle(section) ?? 'No section',
      }
    },
  },
})

export const navigationBar = defineType({
  name: 'navigationBar',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'navigation', title: 'Navigation Bar', icon: MenuIcon, default: true},
    {name: 'seo', title: 'SEO', icon: SearchIcon},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'navigation',
      description: 'Name shown in the navigation bar.',
      initialValue: 'Twin Infinite',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Navigation Bar Items',
      type: 'array',
      group: 'navigation',
      of: [defineArrayMember({type: 'navItem'})],
      initialValue: [{_key: 'hero', _type: 'navItem', title: 'Hero', section: 'hero'}],
    }),
    defineField({
      name: 'seoTitle',
      title: 'Site title',
      type: 'string',
      group: 'seo',
      description: 'Title in the browser tab and search results. Up to 60 characters.',
      initialValue: 'Twin Infinite',
      validation: (rule) => rule.max(60).warning('Up to 60 characters shows best in search results.'),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Site description',
      type: 'text',
      rows: 3,
      group: 'seo',
      description: 'Summary in search results. Up to 160 characters.',
      initialValue: 'Twin Infinite',
      validation: (rule) =>
        rule.max(160).warning('Up to 160 characters shows best in search results.'),
    }),
    defineField({
      name: 'seoImage',
      title: 'Share image',
      type: 'image',
      group: 'seo',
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
      group: 'seo',
      description: 'Turn this on to keep the site out of search results.',
      initialValue: false,
    }),
  ],
})
