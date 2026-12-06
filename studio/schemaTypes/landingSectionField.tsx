import {type FieldProps, useFormValue} from 'sanity'

import {landingSections, sectionLabel, type LandingSectionName} from './sections'

function sectionNameFromPath(path: FieldProps['path']): LandingSectionName {
  const match = path.find(
    (segment): segment is LandingSectionName =>
      typeof segment === 'string' && landingSections.some((item) => item.name === segment),
  )
  return match ?? landingSections[0].name
}

export function LandingSectionField(props: FieldProps) {
  const name = useFormValue([...props.path, 'name'])

  return props.renderDefault({
    ...props,
    title: sectionLabel(
      sectionNameFromPath(props.path),
      typeof name === 'string' ? name : undefined,
    ),
  })
}
