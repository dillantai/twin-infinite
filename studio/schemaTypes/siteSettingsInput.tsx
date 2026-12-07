import {ColorWheelIcon} from '@sanity/icons/ColorWheel'
import {InsertBelowIcon} from '@sanity/icons/InsertBelow'
import {MenuIcon} from '@sanity/icons/Menu'
import {SearchIcon} from '@sanity/icons/Search'
import type {ComponentType} from 'react'
import type {ObjectInputProps} from 'sanity'
import {usePaneRouter} from 'sanity/structure'

export const siteSettingsPanes = [
  {
    name: 'navigation',
    title: 'Navigation Bar',
    pageTitle: 'Navigation Bar Settings',
    icon: MenuIcon satisfies ComponentType,
    fields: ['items'],
  },
  {
    name: 'seo',
    title: 'SEO',
    pageTitle: 'SEO Settings',
    icon: SearchIcon satisfies ComponentType,
    fields: ['seoTitle', 'seoDescription', 'seoImage', 'noIndex'],
  },
  {
    name: 'headerAndFooter',
    title: 'Header and Footer',
    pageTitle: 'Header and Footer Settings',
    icon: InsertBelowIcon satisfies ComponentType,
    fields: ['title', 'footerText'],
  },
  {
    name: 'colorTheme',
    title: 'Color Theme',
    pageTitle: 'Color Theme',
    icon: ColorWheelIcon satisfies ComponentType,
    fields: [
      'textOnDark',
      'textOnLight',
      'linkOnDark',
      'linkOnLight',
      'backgroundColors',
      'sectionBackgrounds',
    ],
  },
] as const

const panePrefix = 'site-settings-'

export function siteSettingsPaneId(paneName: string) {
  return `${panePrefix}${paneName}`
}

const paneFields = new Map<string, ReadonlySet<string>>(
  siteSettingsPanes.map((pane) => [pane.name, new Set(pane.fields)]),
)

function openPaneName(paneIds: string[]) {
  const paneId = paneIds.find((id) => id.startsWith(panePrefix))
  if (!paneId) return undefined
  const name = paneId.slice(panePrefix.length)
  return paneFields.has(name) ? name : undefined
}

export function SiteSettingsInput(props: ObjectInputProps) {
  const {routerPanesState} = usePaneRouter()
  const fields = paneFields.get(openPaneName(routerPanesState.flat().map((pane) => pane.id)) ?? '')

  if (!fields) return props.renderDefault(props)

  return props.renderDefault({
    ...props,
    members: props.members.filter((member) => member.kind !== 'field' || fields.has(member.name)),
  })
}
