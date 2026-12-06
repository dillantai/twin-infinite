import {defineConfig, defineSingleton} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

const landingPage = defineSingleton({
  documentId: 'landingPage',
  schemaType: 'landingPage',
  title: 'Landing page',
})

export default defineConfig({
  name: 'default',
  title: 'Twin Infinite',

  projectId: 'tmei06da',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [structureTool({structure}), visionTool()],

  document: {
    singletons: [landingPage],
  },

  schema: {
    types: schemaTypes,
  },
})
