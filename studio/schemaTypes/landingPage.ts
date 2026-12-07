import {DocumentIcon} from '@sanity/icons/Document'
import {defineField, defineType} from 'sanity'

import {howWeWorkInitialValue} from './howWeWorkSection'
import {letsWorkTogetherInitialValue} from './letsWorkTogetherSection'
import {LandingPageInput} from './landingPageInput'
import {richTextBlocks} from './richText'
import {selectProjectsInitialValue} from './selectProjectsSection'
import {whatWeDoInitialValue} from './whatWeDoSection'
import {whoWeAreInitialValue} from './whoWeAreSection'
import {whoWeWorkWithInitialValue} from './whoWeWorkWithSection'

export const landingPage = defineType({
  name: 'landingPage',
  title: 'Landing page',
  type: 'document',
  icon: DocumentIcon,
  __experimental_formPreviewTitle: false,
  components: {input: LandingPageInput},
  preview: {
    prepare: () => ({title: 'Landing page'}),
  },
  fields: [
    defineField({
      name: 'hero',
      type: 'heroSection',
      validation: (rule) => rule.required(),
      initialValue: {
        name: 'Hero',
        slug: {_type: 'slug', current: 'hero'},
        textOn: 'dark',
      },
    }),
    defineField({
      name: 'statement',
      type: 'statementSection',
      validation: (rule) => rule.required(),
      initialValue: () => ({
        name: 'Statement',
        slug: {_type: 'slug', current: 'statement'},
        statement: richTextBlocks(
          'We help nonprofits and collectives strengthen their relationships, direction, and structures.',
          'statement',
        ),
        description: richTextBlocks(
          'twin-infinite offers consulting and direct capacity-building services around fundraising, strategic planning, and organizational development.',
          'description',
        ),
      }),
    }),
    defineField({
      name: 'whatWeDo',
      title: 'What we do',
      type: 'whatWeDoSection',
      validation: (rule) => rule.required(),
      initialValue: () => whatWeDoInitialValue(),
    }),
    defineField({
      name: 'howWeWork',
      title: 'How we work',
      type: 'howWeWorkSection',
      validation: (rule) => rule.required(),
      initialValue: () => howWeWorkInitialValue(),
    }),
    defineField({
      name: 'whoWeWorkWith',
      title: 'Who we work with',
      type: 'whoWeWorkWithSection',
      validation: (rule) => rule.required(),
      initialValue: () => whoWeWorkWithInitialValue(),
    }),
    defineField({
      name: 'whoWeAre',
      title: 'Who we are',
      type: 'whoWeAreSection',
      validation: (rule) => rule.required(),
      initialValue: () => whoWeAreInitialValue(),
    }),
    defineField({
      name: 'selectProjects',
      title: 'Select projects',
      type: 'selectProjectsSection',
      validation: (rule) => rule.required(),
      initialValue: () => selectProjectsInitialValue(),
    }),
    defineField({
      name: 'letsWorkTogether',
      title: 'Let’s work together',
      type: 'letsWorkTogetherSection',
      validation: (rule) => rule.required(),
      initialValue: () => letsWorkTogetherInitialValue(),
    }),
  ],
})
