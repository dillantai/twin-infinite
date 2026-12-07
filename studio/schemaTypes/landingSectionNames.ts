import {useClient, type SanityClient} from 'sanity'
import {useEffect, useState} from 'react'

import {landingSections, type LandingSectionName} from './sections'

const apiVersion = '2025-02-19'

export type LandingSectionNames = Partial<Record<LandingSectionName, string | null>>

const sectionNamesQuery = `*[_id in ["drafts.landingPage", "landingPage"]]{
  _id,
  ${landingSections.map((section) => `"${section.name}": ${section.name}.name`).join(',\n  ')}
}`

type SectionNameDocument = {_id: string} & Record<string, unknown>

function sectionNamesFrom(value: unknown): LandingSectionNames | undefined {
  const documents = Array.isArray(value) ? value : value ? [value] : []
  const records = documents.filter(
    (item): item is SectionNameDocument =>
      Boolean(item) && typeof item === 'object' && '_id' in item && typeof item._id === 'string',
  )
  if (records.length === 0) return undefined

  const source =
    records.find((item) => item._id === 'drafts.landingPage') ??
    records.find((item) => item._id === 'landingPage')
  if (!source) return undefined

  const names: LandingSectionNames = {}
  for (const section of landingSections) {
    const field = source[section.name]
    names[section.name] = typeof field === 'string' ? field : null
  }
  return names
}

let cachedNames: LandingSectionNames | undefined
const subscribers = new Set<(names: LandingSectionNames) => void>()
let started = false

function publish(names: LandingSectionNames) {
  cachedNames = names
  for (const subscriber of subscribers) subscriber(names)
}

function start(client: SanityClient) {
  if (started) return
  started = true

  const drafts = client.withConfig({perspective: 'raw'})

  function load() {
    drafts
      .fetch<unknown>(sectionNamesQuery)
      .then((value) => {
        const names = sectionNamesFrom(value)
        if (names) publish(names)
      })
      .catch(() => undefined)
  }

  load()
  drafts
    .listen(sectionNamesQuery, {}, {includeResult: false, visibility: 'query'})
    .subscribe(() => load())
}

export function useLandingSectionNames() {
  const client = useClient({apiVersion})
  const [names, setNames] = useState(cachedNames)

  useEffect(() => {
    subscribers.add(setNames)
    start(client)
    if (cachedNames) setNames(cachedNames)
    return () => {
      subscribers.delete(setNames)
    }
  }, [client])

  return names
}
