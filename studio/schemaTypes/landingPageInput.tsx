import type {ObjectInputProps} from 'sanity'
import {usePaneRouter} from 'sanity/structure'

import {landingSections} from './sections'

const panePrefix = 'landing-section-'

export function landingSectionPaneId(sectionName: string) {
  return `${panePrefix}${sectionName}`
}

const sectionNames = new Set<string>(landingSections.map((section) => section.name))

function openSectionName(paneIds: string[]) {
  const paneId = paneIds.find((id) => id.startsWith(panePrefix))
  if (!paneId) return undefined
  const name = paneId.slice(panePrefix.length)
  return sectionNames.has(name) ? name : undefined
}

export function LandingPageInput(props: ObjectInputProps) {
  const {routerPanesState} = usePaneRouter()
  const openSection = openSectionName(routerPanesState.flat().map((pane) => pane.id))

  if (!openSection) return props.renderDefault(props)

  return props.renderDefault({
    ...props,
    members: props.members.filter(
      (member) =>
        member.kind !== 'field' || !sectionNames.has(member.name) || member.name === openSection,
    ),
  })
}
