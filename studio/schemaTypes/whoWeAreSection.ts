import {UserIcon} from '@sanity/icons/User'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {LandingSectionField} from './landingSectionField'
import {richTextBlocks, richTextContent, richTextMembers, richTextPlain} from './richText'
import {sectionNameField, sectionSlugField} from './sections'

const description =
  'Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit.'

const teagueBio =
  'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem.'

const caseyBio =
  'Magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna.'

const teaguePortrait = 'image-6261c58f91b742c23b946b6db6ec57eb7da62a9e-960x720-png'
const caseyPortrait = 'image-5fe18cfc9b55b20d12842a6cb535b77711c36a7b-960x720-png'

function portrait(assetRef: string) {
  return {
    _type: 'image' as const,
    alt: 'Portrait',
    asset: {_type: 'reference' as const, _ref: assetRef},
  }
}

export function whoWeAreInitialValue() {
  return {
    name: 'who we are',
    slug: {_type: 'slug' as const, current: 'who-we-are'},
    description: richTextBlocks(description, 'description'),
    profiles: [
      {
        _key: 'teagueSchneiter',
        _type: 'whoWeAreProfile' as const,
        portrait: portrait(teaguePortrait),
        text: richTextContent([
          {text: 'Teague Schneiter (she/her)', key: 'teagueName'},
          {text: teagueBio, key: 'teagueBio'},
        ]),
      },
      {
        _key: 'caseyDavis',
        _type: 'whoWeAreProfile' as const,
        portrait: portrait(caseyPortrait),
        text: richTextContent([
          {text: 'Casey Davis (she/her)', key: 'caseyName'},
          {text: caseyBio, key: 'caseyBio'},
        ]),
      },
    ],
  }
}

export const whoWeAreSection = defineType({
  name: 'whoWeAreSection',
  title: 'Who we are',
  type: 'object',
  icon: UserIcon,
  components: {field: LandingSectionField},
  fields: [
    sectionNameField('whoWeAre'),
    sectionSlugField('whoWeAre'),
    defineField({
      name: 'description',
      title: 'Section description',
      type: 'array',
      of: richTextMembers,
      description: 'The text shown under the section name.',
      initialValue: () => whoWeAreInitialValue().description,
    }),
    defineField({
      name: 'profiles',
      title: 'Profiles',
      type: 'array',
      description: 'Two profiles. Each one has a portrait and text.',
      validation: (rule) => rule.max(2),
      of: [
        defineArrayMember({
          name: 'whoWeAreProfile',
          title: 'Profile',
          type: 'object',
          icon: UserIcon,
          fields: [
            defineField({
              name: 'portrait',
              title: 'Portrait',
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
                        parent && typeof parent === 'object' && 'asset' in parent
                          ? parent.asset
                          : undefined
                      const hasAsset =
                        !!asset &&
                        typeof asset === 'object' &&
                        '_ref' in asset &&
                        Boolean(asset._ref)
                      if (hasAsset && !alt)
                        return 'Alternative text is required when an image is set'
                      return true
                    }),
                }),
              ],
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'array',
              of: richTextMembers,
            }),
          ],
          preview: {
            select: {text: 'text', media: 'portrait'},
            prepare({text, media}) {
              return {
                title: richTextPlain(text) || 'Profile',
                media: media ?? UserIcon,
              }
            },
          },
        }),
      ],
      initialValue: () => whoWeAreInitialValue().profiles,
    }),
  ],
  preview: {
    select: {
      name: 'name',
      description: 'description',
      slug: 'slug.current',
      media: 'profiles.0.portrait',
    },
    prepare({name, description, slug, media}) {
      return {
        title: name || richTextPlain(description) || 'Who we are',
        subtitle: slug ? `#${slug}` : 'Who we are',
        media: media ?? UserIcon,
      }
    },
  },
})
