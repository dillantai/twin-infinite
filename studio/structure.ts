import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .id('content')
    .title('Content')
    .items([S.listItem().singleton('landingPage'), S.listItem().singleton('navigationBar')])
