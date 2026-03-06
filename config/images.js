import { loadUserConfig } from '#gulp/utils/load-user-config.js'
const baseImages = {
  extensions: {
    raster: ['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif'],
    vector: [],
  },

  dev: {
    mode: 'derived',
    allowEmpty: true,
    concurrency: 16,
    retina: { enabled: true, suffix: '@2x', scale: 2, generate1xFrom2x: true },
    formats: { webp: true, avif: true },
  },

  prod: {
    allowEmpty: true,
    concurrency: 6,
    retina: { enabled: true, suffix: '@2x', scale: 2, generate1xFrom2x: true },
    formats: { webp: true, avif: true },
    quality: {
      jpeg: { quality: 78, mozjpeg: true, progressive: true },
      png: { compressionLevel: 9, palette: true },
      webp: { quality: 76 },
      avif: { quality: 46 },
    },
  },

  exclude: {
    optimize: [],
    generateFormats: [],
  },

  responsive: {
    enabled: true,
    widths: [320, 380, 480, 540, 640, 768, 800, 1060],
    keepOriginal: true,
    minSourceWidth: 640,
  },
}

export const images = await loadUserConfig(baseImages, 'images')
