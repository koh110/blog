import { defineConfig, defineWorker } from 'cf/config'

export default defineConfig({
  worker: defineWorker({
    name: 'blog-worker',
    compatibilityDate: '2025-04-02',
    assets: {}
  })
})
