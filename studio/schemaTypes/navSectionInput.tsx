import {type PreviewProps, type StringInputProps} from 'sanity'

import {useLandingSectionNames} from './landingSectionNames'
import {landingSections, sectionLabel, type LandingSectionName} from './sections'

function isSectionName(value: string): value is LandingSectionName {
  return landingSections.some((section) => section.name === value)
}

function sectionMenuLabel(
  sectionName: string | undefined,
  names: ReturnType<typeof useLandingSectionNames>,
) {
  if (!sectionName || !isSectionName(sectionName)) return 'No section'
  if (!names) {
    return landingSections.find((section) => section.name === sectionName)?.title ?? 'No section'
  }
  return sectionLabel(sectionName, names[sectionName])
}

export function NavSectionInput(props: StringInputProps) {
  const names = useLandingSectionNames()
  const options = props.schemaType.options ?? {}

  return props.renderDefault({
    ...props,
    schemaType: {
      ...props.schemaType,
      options: {
        ...options,
        list: landingSections.map((section) => ({
          value: section.name,
          title: names ? sectionLabel(section.name, names[section.name]) : section.title,
        })),
      },
    },
  })
}

type NavItemPreviewProps = PreviewProps & {
  itemTitle?: string
  section?: string
}

export function NavItemPreview(props: NavItemPreviewProps) {
  const names = useLandingSectionNames()
  const itemTitle = props.itemTitle?.trim() ?? ''
  const label = sectionMenuLabel(props.section, names)

  return props.renderDefault({
    ...props,
    title: itemTitle || label,
    subtitle: itemTitle ? label : undefined,
  })
}
