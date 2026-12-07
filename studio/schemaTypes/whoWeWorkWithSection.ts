import {UsersIcon} from '@sanity/icons/Users'
import {defineField, defineType} from 'sanity'

import {LandingSectionField} from './landingSectionField'
import {richTextContent, richTextMembers, richTextPlain} from './richText'
import {sectionNameField, sectionSlugField} from './sections'

const firstParagraph =
  'Lorem ipsum dolor sit amet consectetur adipiscing elit vero mollitia minus dolorem officia corrupti maxime. Odio iusto dolore nisi quis excepteur velit laborum dolores id.'
const secondParagraph =
  'Sint in dolorum odio blanditiis at cum iusto nulla quibusdam molestias et in adipiscing dolor dolor quis rerum officia et incididunt ipsum in quos id.'

export function whoWeWorkWithInitialValue() {
  return {
    name: 'who we work with',
    slug: {_type: 'slug' as const, current: 'who-we-work-with'},
    description: richTextContent([
      {text: firstParagraph, key: 'descriptionLead'},
      {text: secondParagraph, key: 'descriptionBody'},
    ]),
  }
}

export const whoWeWorkWithSection = defineType({
  name: 'whoWeWorkWithSection',
  title: 'Who we work with',
  type: 'object',
  icon: UsersIcon,
  components: {field: LandingSectionField},
  fields: [
    sectionNameField('whoWeWorkWith'),
    sectionSlugField('whoWeWorkWith'),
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
      description: 'The text shown under the section name.',
      initialValue: () => whoWeWorkWithInitialValue().description,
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
        title: name || richTextPlain(description) || 'Who we work with',
        subtitle: slug ? `#${slug}` : 'Who we work with',
        media: media ?? UsersIcon,
      }
    },
  },
})
