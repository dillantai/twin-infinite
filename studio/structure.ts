import {DocumentIcon} from '@sanity/icons/Document'
import type {ComponentType} from 'react'
import type {StructureResolver} from 'sanity/structure'

import {heroSection} from './schemaTypes/heroSection'
import {letsWorkTogetherSection} from './schemaTypes/letsWorkTogetherSection'
import {howWeWorkSection} from './schemaTypes/howWeWorkSection'
import {landingSectionPaneId} from './schemaTypes/landingPageInput'
import {landingSections, sectionLabel, type LandingSectionName} from './schemaTypes/sections'
import {selectProjectsSection} from './schemaTypes/selectProjectsSection'
import {siteSettingsPaneId, siteSettingsPanes} from './schemaTypes/siteSettingsInput'
import {statementSection} from './schemaTypes/statementSection'
import {whatWeDoSection} from './schemaTypes/whatWeDoSection'
import {whoWeAreSection} from './schemaTypes/whoWeAreSection'
import {whoWeWorkWithSection} from './schemaTypes/whoWeWorkWithSection'

const sectionIcons: Record<LandingSectionName, ComponentType | undefined> = {
  hero: heroSection.icon,
  statement: statementSection.icon,
  whatWeDo: whatWeDoSection.icon,
  howWeWork: howWeWorkSection.icon,
  whoWeWorkWith: whoWeWorkWithSection.icon,
  whoWeAre: whoWeAreSection.icon,
  selectProjects: selectProjectsSection.icon,
  letsWorkTogether: letsWorkTogetherSection.icon,
}

export const structure: StructureResolver = async (S, context) => {
  const names = await sectionNames(context)

  return S.list()
    .id('content')
    .title('Content')
    .items([
      S.listItem()
        .title('Landing page')
        .icon(DocumentIcon)
        .id('landingPage')
        .child(
          S.list()
            .title('Landing page')
            .id('landingPageSections')
            .items(
              landingSections.map((section) => {
                const title = sectionLabel(section.name, names?.[section.name])
                const item = S.listItem().title(title).id(landingSectionPaneId(section.name))
                const icon = sectionIcons[section.name]

                return (icon ? item.icon(icon) : item).child(
                  S.document()
                    .id(landingSectionPaneId(section.name))
                    .documentId('landingPage')
                    .schemaType('landingPage')
                    .title(title),
                )
              }),
            ),
        ),
      S.listItem()
        .singleton('navigationBar')
        .child(
          S.list()
            .title('Site Settings')
            .id('siteSettingsPanes')
            .items(
              siteSettingsPanes.map((pane) =>
                S.listItem()
                  .title(pane.title)
                  .icon(pane.icon)
                  .id(siteSettingsPaneId(pane.name))
                  .child(
                    S.document()
                      .id(siteSettingsPaneId(pane.name))
                      .documentId('navigationBar')
                      .schemaType('navigationBar')
                      .title(pane.pageTitle),
                  ),
              ),
            ),
        ),
    ])
}

async function sectionNames(context: Parameters<StructureResolver>[1]) {
  const projection = landingSections
    .map((section) => `"${section.name}": ${section.name}.name`)
    .join(',')

  try {
    return await context
      .getClient({apiVersion: '2025-02-19'})
      .withConfig({perspective: 'drafts'})
      .fetch<Partial<Record<LandingSectionName, string | null>> | null>(
        `*[_id == "landingPage"][0]{${projection}}`,
      )
  } catch {
    return null
  }
}
