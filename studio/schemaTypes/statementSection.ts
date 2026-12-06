import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineField, defineType} from 'sanity'

import {richTextBlocks, richTextMembers, richTextPlain} from './richText'
import {LandingSectionField} from './landingSectionField'
import {sectionNameField, sectionSlugField} from './sections'

export const statementSection = defineType({
  name: 'statementSection',
  title: 'Statement',
  type: 'object',
  icon: DocumentTextIcon,
  components: {field: LandingSectionField},
  fields: [
    sectionNameField('statement'),
    sectionSlugField('statement'),
    defineField({
      name: 'statement',
      title: 'Organization statement',
      type: 'array',
      of: richTextMembers,
      description: 'The sentence shown as the heading in this section.',
      initialValue: () =>
        richTextBlocks(
          'We help nonprofits and collectives strengthen their relationships, direction, and structures.',
          'statement',
        ),
    }),
    defineField({
      name: 'description',
      type: 'array',
      of: richTextMembers,
      description: 'The paragraph shown under the statement.',
      initialValue: () =>
        richTextBlocks(
          'twin-infinite offers consulting and direct capacity-building services around fundraising, strategic planning, and organizational development.',
          'description',
        ),
    }),
  ],
  preview: {
    select: {
      statement: 'statement',
      slug: 'slug.current',
    },
    prepare({statement, slug}) {
      return {
        title: richTextPlain(statement) || 'Statement',
        subtitle: slug ? `#${slug}` : 'Statement',
        media: DocumentTextIcon,
      }
    },
  },
})
