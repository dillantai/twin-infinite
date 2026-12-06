import {DocumentIcon} from '@sanity/icons/Document'
import {defineField, defineType} from 'sanity'

export const landingPage = defineType({
  name: 'landingPage',
  title: 'Landing page',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'The name of the page. More fields land here as the page content is defined.',
      initialValue: 'Twin Infinite',
      validation: (rule) => rule.required(),
    }),
  ],
})
