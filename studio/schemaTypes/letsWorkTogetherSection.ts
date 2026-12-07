import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineField, defineType} from 'sanity'

import {LandingSectionField} from './landingSectionField'
import {richTextContent, richTextMembers, richTextPlain} from './richText'
import {sectionNameField, sectionSlugField} from './sections'

const description =
  'If you’re developing a fundraising strategy, planning your organization’s next phase, navigating organizational change, or strengthening how your team works together, we’d like to hear from you. Tell us where you are and what you’re working toward.'

const email = 'inquiry@twininfinite.org'

export function letsWorkTogetherInitialValue() {
  return {
    name: 'let’s work together',
    slug: {_type: 'slug' as const, current: 'lets-work-together'},
    description: richTextContent([
      {text: description, key: 'descriptionLead'},
      {text: email, key: 'descriptionEmail', href: `mailto:${email}`},
    ]),
  }
}

export const letsWorkTogetherSection = defineType({
  name: 'letsWorkTogetherSection',
  title: 'Let’s work together',
  type: 'object',
  icon: EnvelopeIcon,
  components: {field: LandingSectionField},
  fields: [
    sectionNameField('letsWorkTogether'),
    sectionSlugField('letsWorkTogether'),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      description: 'Image shown with this section.',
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
      name: 'description',
      title: 'Section description',
      type: 'array',
      of: richTextMembers,
      description: 'The text shown under the section name. You can link an email address.',
      initialValue: () => letsWorkTogetherInitialValue().description,
    }),
  ],
  preview: {
    select: {
      name: 'name',
      description: 'description',
      slug: 'slug.current',
      media: 'image',
    },
    prepare({name, description, slug, media}) {
      return {
        title: name || richTextPlain(description) || 'Let’s work together',
        subtitle: slug ? `#${slug}` : 'Let’s work together',
        media: media ?? EnvelopeIcon,
      }
    },
  },
})
