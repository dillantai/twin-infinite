import {type FieldProps, useFormValue} from 'sanity'

import {sectionLabel} from './sections'

export function LandingSectionField(props: FieldProps) {
  const name = useFormValue([...props.path, 'name'])

  return props.renderDefault({
    ...props,
    title: sectionLabel(typeof name === 'string' ? name : undefined),
  })
}
