import {OlistIcon} from '@sanity/icons/Olist'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {LandingSectionField} from './landingSectionField'
import {richTextBlocks, richTextMembers, richTextPlain} from './richText'
import {sectionNameField, sectionSlugField} from './sections'

const description =
  'Sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate.'

export function howWeWorkInitialValue() {
  return {
    name: 'how we work',
    slug: {_type: 'slug' as const, current: 'how-we-work'},
    description: richTextBlocks(description, 'description'),
    items: [
      {
        _key: 'thinkCollectively',
        _type: 'howWeWorkItem' as const,
        heading: richTextBlocks('think collectively', 'thinkCollectivelyHeading'),
        text: richTextBlocks(
          'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud.',
          'thinkCollectivelyText',
        ),
      },
      {
        _key: 'valuesToPractice',
        _type: 'howWeWorkItem' as const,
        heading: richTextBlocks('from values to practice', 'valuesToPracticeHeading'),
        text: richTextBlocks(
          'Ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure.',
          'valuesToPracticeText',
        ),
      },
      {
        _key: 'workRelationally',
        _type: 'howWeWorkItem' as const,
        heading: richTextBlocks('work relationally', 'workRelationallyHeading'),
        text: richTextBlocks(
          'Exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
          'workRelationallyText',
        ),
      },
      {
        _key: 'centerLivedKnowledge',
        _type: 'howWeWorkItem' as const,
        heading: richTextBlocks('center lived knowledge', 'centerLivedKnowledgeHeading'),
        text: richTextBlocks(
          'Dolor in reprehenderit in voluptate velit esse cillum.',
          'centerLivedKnowledgeText',
        ),
      },
    ],
  }
}

export const howWeWorkSection = defineType({
  name: 'howWeWorkSection',
  title: 'How we work',
  type: 'object',
  icon: OlistIcon,
  components: {field: LandingSectionField},
  fields: [
    sectionNameField('howWeWork'),
    sectionSlugField('howWeWork'),
    defineField({
      name: 'description',
      title: 'Section description',
      type: 'array',
      of: richTextMembers,
      description: 'The text shown under the section name.',
      initialValue: () => howWeWorkInitialValue().description,
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      description: 'Add as many items as you need. Each one is numbered on the page.',
      of: [
        defineArrayMember({
          name: 'howWeWorkItem',
          title: 'Item',
          type: 'object',
          fields: [
            defineField({
              name: 'heading',
              title: 'Heading',
              type: 'array',
              of: richTextMembers,
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'array',
              of: richTextMembers,
            }),
          ],
          preview: {
            select: {heading: 'heading', text: 'text'},
            prepare({heading, text}) {
              return {
                title: richTextPlain(heading) || 'Item',
                subtitle: richTextPlain(text),
              }
            },
          },
        }),
      ],
      initialValue: () => howWeWorkInitialValue().items,
    }),
  ],
  preview: {
    select: {
      name: 'name',
      description: 'description',
      slug: 'slug.current',
    },
    prepare({name, description, slug}) {
      return {
        title: name || richTextPlain(description) || 'How we work',
        subtitle: slug ? `#${slug}` : 'How we work',
        media: OlistIcon,
      }
    },
  },
})
