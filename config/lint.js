import { loadUserConfig } from '#gulp/utils/load-user-config.js'
const baseLint = {

  enabled: {
    styles: false,
    scripts: true,
  },

  strict: {
    styles: true,
    scripts: true,
  },

  globs: {
    styles: ['src/**/*.{css,scss}'],
    scripts: ['src/**/*.{js,ts,tsx,jsx}'],
  },
}

export const lint = await loadUserConfig(baseLint, 'lint')
