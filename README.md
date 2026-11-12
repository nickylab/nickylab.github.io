# nickylab.github.io

The personal site of Nick Lertmethaphat: https://nickylab.github.io/

The site is a static site built with [Astro](https://astro.build). Every push to `main` builds the site and publishes it to GitHub Pages. The build takes about 1 minute.

## Run it on your machine

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321/. The page reloads when you save a file.

```bash
npm run build
```

`npm run build` writes the finished site to `dist/`. Run it before you push if you changed more than text.

## Where to change things

| To change | Edit this file |
|---|---|
| Name, hero line, descriptor, the 3 credential rows, email, links | `src/data/site.ts` |
| Numbers on the home page, case study titles and decks, short Work entries | `src/data/work.ts` |
| The publication list | `src/data/research.ts` |
| Roles and education | `src/data/career.ts` |
| The data behind every chart, with its source | `src/data/figures.ts` |
| Text of a case study | `src/pages/work/<name>.astro` |
| Text of the About page | `src/pages/about/index.astro` |
| Colors, type sizes, spacing | `src/styles/global.css` (the tokens at the top) |
| Share images and icons | `scripts/make-images.mjs`, then `npm run images` |
| The portrait | Replace `src/assets/portrait/photo.jpg`, then `npm run portrait` |

## Add a publication

1. Open `src/data/research.ts`.
2. Copy an entry, paste it at the top of the list and change the fields.
3. Keep the title exactly as published. For a Thai title, set `titleLang: 'th'` and add an English `gloss`.
4. Write the `summary` from the source text, with 1 number in it if the source gives one.
5. Save, check the page at `/research/`, commit and push.

## Add a case study

1. Copy `src/pages/work/job-title-classifier.astro` to a new file in the same folder.
2. Add an entry for it in `src/data/work.ts` with the same `slug` as the file name.
3. Keep the 8 sections: Question, My role, Data and scale, Method, Evaluation, Limits, Output, Links.
4. Put every number for a chart in `src/data/figures.ts` with its source.
5. Add a share image for it in `scripts/make-images.mjs` and run `npm run images`.

## Rules the site follows

- Every fact comes from a public source: LinkedIn, PIER or a public repository. Every number shows its source.
- Nothing about current work goes beyond the wording of the LinkedIn headline.
- No employer logos. No "coming soon" items. No empty sections.
- Thai titles stay in Thai with an English gloss and an "In Thai" tag. The English edition of the Beveridge article is tagged "Machine-translated".
- The 2 Half-Half demo pages under `public/viz/` use invented values. They carry an "Illustrative figures" note, are hidden from search engines and are not linked from the site.
- Writing: American English, plain words, numerals for counts, no em dashes.

## Folder map

```text
.
├── .github/workflows/deploy.yml   Builds and publishes on every push to main
├── astro.config.mjs               Site address and fonts
├── public/                        Files copied to the site as they are
│   ├── og/                        Share images (made by npm run images)
│   ├── viz/                       Older interactive pages, kept at their old addresses
│   ├── research/AB_beveridge/     Old address of the English article (redirects)
│   └── wip.html                   Old placeholder page (redirects to the home page)
├── scripts/                       Tools for images and the portrait. Not part of the build.
└── src/
    ├── assets/                    Fonts and portrait files
    ├── components/                Header, footer, portrait, charts, lists
    ├── data/                      All content that repeats across pages
    ├── layouts/                   Page shell and the case study layout
    ├── pages/                     One file per page
    └── styles/global.css          Design tokens and base styles
```

## Old addresses that still work

| Old address | Now |
|---|---|
| `/viz/HH_money_dist.html` | Kept, with a note that the figures are illustrative |
| `/viz/money_dist_plinko_v2.html` | Kept, with the same note |
| `/viz/MP_interactive/policy_dashboard.html` | Redirects to `/MP-policy-dashboard/policy_dashboard.html` |
| `/research/AB_beveridge/abridge-beveridge-curve-en.html` | Redirects to `/research/beveridge-curve-english-edition/` |
| `/wip.html` | Redirects to the home page |

## Go back to the old site

The site as it was on November 24, 2025 is kept under the tag `v1-card-grid`.

To look at it:

```bash
git checkout v1-card-grid
```

To put it back online, switch GitHub Pages back to "Deploy from a branch" in the repository settings, then:

```bash
git checkout -b old-site v1-card-grid
```

```bash
git push origin old-site
```

Choose the `old-site` branch as the Pages source.

## The portrait

The portrait on the home page is the photograph in `src/assets/portrait/photo.jpg`, printed as a fine line screen. A small WebGL program draws the lines in the browser at the exact pixel density of the screen. `npm run portrait` prepares 2 files from the photograph: `tone.webp` (the data the program reads) and `linescreen.webp` (a pre-drawn print for browsers without WebGL). The About page and the share images use the photograph as it is.

## Fonts

Fraunces, Instrument Sans, Geist Mono and Anuphan are open-source fonts under the SIL Open Font License. The files are in `src/assets/fonts/` and are served from the site itself.

## Analytics

Visits are counted with GoatCounter. It sets no cookies. The dashboard is at https://nickylab.goatcounter.com/.
