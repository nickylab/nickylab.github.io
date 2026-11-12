// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// The site is served from the root of https://nickylab.github.io/.
// To move to a custom domain later: change `site` here and add public/CNAME.

const LATIN = [
  'U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+0304', 'U+0308', 'U+0329',
  'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD',
];
const THAI = ['U+02D7', 'U+0303', 'U+0331', 'U+0E01-0E5B', 'U+200C-200D', 'U+25CC'];

export default defineConfig({
  site: 'https://nickylab.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
  devToolbar: { enabled: false },
  fonts: [
    {
      // Display and titles. Variable on weight and optical size.
      provider: fontProviders.local(),
      name: 'Fraunces',
      cssVariable: '--font-display',
      fallbacks: ['Iowan Old Style', 'Palatino Linotype', 'Georgia', 'serif'],
      options: {
        variants: [
          { weight: '100 900', style: 'normal', src: ['./src/assets/fonts/fraunces-latin-opsz-normal.woff2'], unicodeRange: LATIN },
          { weight: '100 900', style: 'italic', src: ['./src/assets/fonts/fraunces-latin-opsz-italic.woff2'], unicodeRange: LATIN },
        ],
      },
    },
    {
      // Reading text and interface.
      provider: fontProviders.local(),
      name: 'Instrument Sans',
      cssVariable: '--font-text',
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
      options: {
        variants: [{ weight: '400 700', style: 'normal', src: ['./src/assets/fonts/instrument-sans-latin-wght-normal.woff2'], unicodeRange: LATIN }],
      },
    },
    {
      // Labels, dates, numbers in tables.
      provider: fontProviders.local(),
      name: 'Geist Mono',
      cssVariable: '--font-mono',
      fallbacks: ['ui-monospace', 'Menlo', 'monospace'],
      options: {
        variants: [{ weight: '100 900', style: 'normal', src: ['./src/assets/fonts/geist-mono-latin-wght-normal.woff2'], unicodeRange: LATIN }],
      },
    },
    {
      // Thai text. Downloaded only on pages that contain Thai.
      provider: fontProviders.local(),
      name: 'Anuphan',
      cssVariable: '--font-thai',
      fallbacks: ['sans-serif'],
      optimizedFallbacks: false,
      options: {
        variants: [{ weight: '100 700', style: 'normal', src: ['./src/assets/fonts/anuphan-thai-wght-normal.woff2'], unicodeRange: THAI }],
      },
    },
  ],
});
