import {ProjectsIcon} from '@sanity/icons/Projects'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {LandingSectionField} from './landingSectionField'
import {richTextBlocks, richTextMembers, richTextPlain} from './richText'
import {sectionNameField, sectionSlugField} from './sections'

const description =
  'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in.'

export function selectProjectsInitialValue() {
  return {
    name: 'select projects',
    slug: {_type: 'slug' as const, current: 'select-projects'},
    projects: [
      {
        _key: 'project2025',
        _type: 'selectProject' as const,
        year: '2025',
        title: richTextBlocks('Project title', 'project2025Title'),
        description: richTextBlocks(description, 'project2025Description'),
      },
      {
        _key: 'project2024',
        _type: 'selectProject' as const,
        year: '2024',
        title: richTextBlocks('Project title', 'project2024Title'),
        description: richTextBlocks(description, 'project2024Description'),
      },
    ],
  }
}

export const selectProjectsSection = defineType({
  name: 'selectProjectsSection',
  title: 'Select projects',
  type: 'object',
  icon: ProjectsIcon,
  components: {field: LandingSectionField},
  fields: [
    sectionNameField('selectProjects'),
    sectionSlugField('selectProjects'),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      description:
        'Add as many projects as you need. Each one has a year, a title, and a description.',
      of: [
        defineArrayMember({
          name: 'selectProject',
          title: 'Project',
          type: 'object',
          icon: ProjectsIcon,
          fields: [
            defineField({
              name: 'year',
              title: 'Year',
              type: 'string',
              description: 'The year shown above the project title.',
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'array',
              of: richTextMembers,
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'array',
              of: richTextMembers,
            }),
          ],
          preview: {
            select: {year: 'year', title: 'title'},
            prepare({year, title}) {
              return {
                title: richTextPlain(title) || 'Project',
                subtitle: year,
                media: ProjectsIcon,
              }
            },
          },
        }),
      ],
      initialValue: () => selectProjectsInitialValue().projects,
    }),
  ],
  preview: {
    select: {
      name: 'name',
      slug: 'slug.current',
    },
    prepare({name, slug}) {
      return {
        title: name || 'Select projects',
        subtitle: slug ? `#${slug}` : 'Select projects',
        media: ProjectsIcon,
      }
    },
  },
})
