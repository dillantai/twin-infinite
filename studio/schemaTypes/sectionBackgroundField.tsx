import {type FieldProps} from 'sanity'

import {useLandingSectionNames} from './landingSectionNames'
import {landingSections, sectionLabel, type LandingSectionName} from './sections'

function sectionNameFromPath(path: FieldProps['path']): LandingSectionName | undefined {
  return [...path]
    .reverse()
    .find(
      (segment): segment is LandingSectionName =>
        typeof segment === 'string' && landingSections.some((section) => section.name === segment),
    )
}

export function SectionBackgroundField(props: FieldProps) {
  const names = useLandingSectionNames()
  const sectionName = sectionNameFromPath(props.path)
  if (!sectionName || !names) return props.renderDefault(props)

  const name = names[sectionName]?.trim()
  return props.renderDefault({
    ...props,
    title: name || sectionLabel(sectionName, undefined),
  })
}
