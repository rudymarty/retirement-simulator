import { createRequire } from 'node:module'
// @ts-expect-error - the UnoCSS configuration of Slidev has no type declarations
import config from '@slidev/client/uno.config'
import { mergeConfigs, presetIcons } from 'unocss'

const require = createRequire(import.meta.url)

// The icon sets are given explicitly, in a preset of another name: the icon preset that Slidev adds first turns its
// loader off when VSCODE_CWD is set (VS Code terminals), and a second preset of the same name would be ignored.
// carbon: the icons of the Slidev controls.
const collection = (name: string) => () => require(`@iconify-json/${name}/icons.json`)
const icons = {
  ...presetIcons({
    collections: {
      'ph': collection('ph'),
      'logos': collection('logos'),
      'simple-icons': collection('simple-icons'),
      'carbon': collection('carbon'),
    },
    extraProperties: { 'display': 'inline-block', 'vertical-align': 'middle' },
  }),
  name: 'deck-icons',
}

const emoji = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji"'
const sans = `"Nunito Variable", "Nunito", "DM Sans Variable", ui-sans-serif, system-ui, sans-serif, ${emoji}`
const rounded = `"Comfortaa Variable", "Comfortaa", "Nunito Variable", ui-sans-serif, system-ui, sans-serif, ${emoji}`
const mono = '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace'

export default mergeConfigs([
  config,
  {
    rules: [
      ['font-cover', { 'font-family': `${rounded} !important` }],
    ],
    safelist: [
      'font-cover',
      ...Array.from({ length: 30 }, (_, i) => `delay-${(i + 1) * 100}`),
    ],
    presets: [icons],
    theme: {
      fontFamily: { sans, rounded, mono },
    },
  },
])
