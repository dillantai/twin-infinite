import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

import {richTextMembers, richTextPlain} from './richText'
import {LandingSectionField} from './landingSectionField'
import {sectionNameField, sectionSlugField} from './sections'

export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero',
  type: 'object',
  icon: ImageIcon,
  components: {field: LandingSectionField},
  fields: [
    sectionNameField('hero'),
    sectionSlugField('hero'),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          validation: (rule) =>
            rule.custom((alt, context) => {
              const parent = context.parent
              const asset =
                parent && typeof parent === 'object' && 'asset' in parent ? parent.asset : undefined
              const hasAsset =
                !!asset && typeof asset === 'object' && '_ref' in asset && Boolean(asset._ref)
              if (hasAsset && !alt) return 'Alternative text is required when an image is set'
              return true
            }),
        }),
      ],
    }),
    defineField({
      name: 'textOn',
      title: 'Headline is on',
      type: 'string',
      description:
        'The photo behind the headline. Dark uses the text and link colors for dark backgrounds. Light uses the colors for light backgrounds.',
      options: {
        list: [
          {title: 'Dark', value: 'dark'},
          {title: 'Light', value: 'light'},
        ],
        layout: 'radio',
      },
      initialValue: 'dark',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'text',
      type: 'array',
      of: richTextMembers,
    }),
  ],
  preview: {
    select: {
      text: 'text',
      slug: 'slug.current',
      media: 'image',
    },
    prepare({text, slug, media}) {
      return {
        title: richTextPlain(text) || 'Hero',
        subtitle: slug ? `#${slug}` : 'Hero',
        media: media ?? ImageIcon,
      }
    },
  },
})
