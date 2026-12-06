import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {defineField, defineType} from 'sanity'

import {richTextContent, richTextMembers, richTextPlain} from './richText'
import {LandingSectionField} from './landingSectionField'
import {sectionNameField, sectionSlugField} from './sections'

function imageField(name: string, title: string, description: string) {
  return defineField({
    name,
    title,
    type: 'image',
    description,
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
  })
}

const lead =
  'Lorem ipsum dolor sit amet consectetur adipiscing elit laborum minim et officia temporibus imperdiet duis anim in dolor in tempore consequat.'
const body =
  'Dolorum voluptate magna expedita veniam sint aliquip cupiditate nam veniam temporibus do sed mollit officia'
const firstBullet = 'Aacilis cillum maxime omnis assumenda officia nisi'
const secondBullet = 'Esse veniam dolor sedet omnis duis dolore cumque veniam labore'
const closing =
  'Proident consectetur eu lorem quas qui magna nulla quo sit sint temporibus dolores et nam.'

export function whatWeDoTopLeftText() {
  return richTextContent([
    {text: lead, key: 'topLeftLead'},
    {text: body, key: 'topLeftBody'},
    {text: firstBullet, key: 'topLeftBulletOne', listItem: 'bullet'},
    {text: secondBullet, key: 'topLeftBulletTwo', listItem: 'bullet'},
  ])
}

export function whatWeDoBottomRightText() {
  return richTextContent([
    {text: lead, key: 'bottomRightLead'},
    {text: body, key: 'bottomRightBody'},
    {text: firstBullet, key: 'bottomRightBulletOne', listItem: 'bullet'},
    {text: secondBullet, key: 'bottomRightBulletTwo', listItem: 'bullet'},
    {text: closing, key: 'bottomRightClosing'},
  ])
}

export function whatWeDoInitialValue() {
  return {
    name: 'What we do',
    slug: {_type: 'slug' as const, current: 'what-we-do'},
    topLeftText: whatWeDoTopLeftText(),
    bottomRightText: whatWeDoBottomRightText(),
  }
}

export const whatWeDoSection = defineType({
  name: 'whatWeDoSection',
  title: 'What we do',
  type: 'object',
  icon: ThLargeIcon,
  components: {field: LandingSectionField},
  fields: [
    sectionNameField('whatWeDo'),
    sectionSlugField('whatWeDo'),
    defineField({
      name: 'topLeftText',
      title: 'Top left text',
      type: 'array',
      of: richTextMembers,
      description: 'Text in the top-left cell of the grid.',
      initialValue: () => whatWeDoTopLeftText(),
    }),
    imageField('topRightImage', 'Top right image', 'Image in the top-right cell of the grid.'),
    imageField(
      'bottomLeftImage',
      'Bottom left image',
      'Image in the bottom-left cell of the grid.',
    ),
    defineField({
      name: 'bottomRightText',
      title: 'Bottom right text',
      type: 'array',
      of: richTextMembers,
      description: 'Text in the bottom-right cell of the grid.',
      initialValue: () => whatWeDoBottomRightText(),
    }),
  ],
  preview: {
    select: {
      text: 'topLeftText',
      slug: 'slug.current',
      media: 'topRightImage',
    },
    prepare({text, slug, media}) {
      return {
        title: richTextPlain(text) || 'What we do',
        subtitle: slug ? `#${slug}` : 'What we do',
        media: media ?? ThLargeIcon,
      }
    },
  },
})
