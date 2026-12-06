import {DocumentIcon} from '@sanity/icons/Document'
import {defineField, defineType} from 'sanity'

export const landingPage = defineType({
  name: 'landingPage',
  title: 'Landing page',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'hero',
      type: 'heroSection',
      validation: (rule) => rule.required(),
      initialValue: {
        slug: {_type: 'slug', current: 'hero'},
      },
    }),
  ],
})
