import type { Plugin, UserConfig } from 'vite'

// The standalone export (npm run export-html, tools/standalone.mjs) builds the deck as one script with every asset
// inlined, so that a single HTML file works when opened from the disk: browsers do not load modules, chunks or
// fonts from file:// URLs. Other commands (dev, build, export) keep the usual build.
const standalone = process.env.DECK_STANDALONE === '1'

// Slidev splits the build into chunks (its manualChunks); this plugin runs after Slidev's and removes them. The
// pictures are in the page too: no preloading (Slidev would put the base path before their data: URLs, and load files).
const singleBundle: Plugin = {
  name: 'deck-single-bundle',
  enforce: 'post',
  config(config) {
    const output = config.build?.rollupOptions?.output
    if (output && !Array.isArray(output)) {
      delete output.manualChunks
      delete output.chunkFileNames
      output.codeSplitting = false
    }
  },
  transform(code, id) {
    if (id === '/@slidev/configs')
      return `${code.replace('export default', 'const configs =')}\nexport default { ...configs, preloadImages: false }`
  },
}

const config: UserConfig = standalone
  ? {
      plugins: [singleBundle],
      build: {
        assetsInlineLimit: () => true, // fonts and pictures imported by the code or the CSS: data: URLs
        cssCodeSplit: false,
        modulePreload: false,
      },
    }
  : {}

export default config
