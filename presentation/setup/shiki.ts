// Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026). Les langages des blocs de code des diapositives.
import { defineShikiSetup } from '@slidev/types'

export default defineShikiSetup(() => ({
  themes: {
    dark: 'github-dark',
    light: 'github-light',
  },
  langs: ['yaml', 'bash', 'json', 'python', 'typescript', 'text'],
}))
