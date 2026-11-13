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

`npm run build` writes the finished site to `dist/`. Run it before you push if you changed more than text. The build ends with a short pass (`scripts/typography.mjs`) that keeps terms such as "Half-Half" and "5-fold" on 1 line and puts the tables of the English editions into scroll boxes.

## The pages

| Page | What it holds |
|---|---|
| `/` | The index of everything: photo, name, roles, a short bio, then 3 numbered tables (discussion papers, articles, policy and forecasting work). A row opens to show a summary. |
| `/about/` | Bio, roles, education, 4 sourced numbers, a short bio for programs, contact |
| `/work/<name>/` | 3 case studies: question, role, data, method, evaluation, limits |
| `/research/<name>-english-edition/` | English translations of the 4 pieces published in Thai, each with a link to the original at PIER |

## Where to change things

| To change | Edit this file |
|---|---|
| Name, the rows beside the photo, the opening sentences, email, the links beside the name, the "Updated" date | `src/data/site.ts` |
| Show or hide the current employer | `showCurrentRole` in `src/data/site.ts` (1 switch for every page) |
| The publication list (both tables on the home page) | `src/data/research.ts` |
| Case study titles, the policy and forecasting entries, the 4 numbers on the About page | `src/data/work.ts` |
| Roles and education | `src/data/career.ts` |
| The data behind every chart, with its source | `src/data/figures.ts` |
| Text of a case study | `src/pages/work/<name>.astro` |
| Text of an English translation | `src/pages/research/<name>-english-edition.md` |
| Text of the About page | `src/pages/about/index.astro` |
| Colors, type sizes, spacing | `src/styles/global.css` (the tokens at the top) |
| Share images and icons | `scripts/make-images.mjs`, then `npm run images` |
| The photo | Replace `src/assets/portrait/photo.jpg` with a square photo of 800 px or more, then `npm run images` |

## Add a publication

1. Open `src/data/research.ts`.
2. Copy an entry, paste it at the top of the list and change the fields.
3. Keep the title exactly as published. For a Thai title, set `titleLang: 'th'` and add an English `gloss`. The home page shows the gloss, with the Thai title under it.
4. Write the `summary` from the source text, with 1 number in it if the source gives one.
5. For an English translation, add a Markdown file in `src/pages/research/` (copy one of the 4) and set `translation` in the entry to its address.
6. Save, check the home page, commit and push.

## Add a case study

1. Copy `src/pages/work/job-title-classifier.astro` to a new file in the same folder.
2. Add an entry for it in `src/data/work.ts` with the same `slug` as the file name, and set `caseStudy` in the matching entry of `src/data/research.ts`.
3. Keep the 8 sections: Question, My role, Data and scale, Method, Evaluation, Limits, Output, Links.
4. Put every number for a chart in `src/data/figures.ts` with its source.
5. Add a share image for it in `scripts/make-images.mjs` and run `npm run images`.

## Rules the site follows

- Every fact comes from a public source: LinkedIn, PIER or a public repository. Every number shows its source.
- Nothing about current work goes beyond the wording of the LinkedIn headline.
- No employer logos. No "coming soon" items. No empty sections.
- The English editions are translations made with AI assistance and checked against the Thai. Each one says so, names the Thai original as authoritative and links to it. PIER publishes the originals under the Creative Commons Attribution-NonCommercial-ShareAlike 3.0 Unported license, and the translations are shared under the same license.
- When the text or the data change, change `updated` in `src/data/site.ts`. The About page and the sitemap read it.
- Writing: American English, plain words, numerals for counts, no em dashes.

## The look

The site follows the register of aleximas.com: 1 centered column of 896 px on white, Inter for text, JetBrains Mono for labels, near-black ink and zinc grays, and no accent color. Sections are ruled tables with a numbered head. The home page opens with the photo, the name with the links beside it, and a ruled table of roles. The site is light only. All of it follows the tokens at the top of `src/styles/global.css`.

## Folder map

```text
.
├── .github/workflows/deploy.yml   Builds and publishes on every push to main
├── astro.config.mjs               Site address, fonts and the 2 redirects (/work/ and /research/ lead to the home page)
├── public/                        Files copied to the site as they are
│   ├── og/                        Share images (made by npm run images)
│   ├── viz/                       Old addresses of 3 interactive pages (they redirect)
│   ├── research/AB_beveridge/     Old address of the English article (redirects)
│   └── wip.html                   Old placeholder page (redirects to the home page)
├── scripts/                       make-images.mjs (share images, icons) and typography.mjs (last step of the build)
└── src/
    ├── assets/                    Fonts and the photo
    ├── components/                Links, top bar, footer, rows of publications and work, charts
    ├── data/                      All content that repeats across pages
    ├── layouts/                   Page shell, case study layout and English edition layout
    ├── pages/                     One file per page
    └── styles/global.css          Design tokens and base styles
```

## Old addresses that still work

| Old address | Now |
|---|---|
| `/viz/HH_money_dist.html` | Redirects to `/work/half-half-payments/` |
| `/viz/money_dist_plinko_v2.html` | Redirects to `/work/half-half-payments/` |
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

## Fonts

Inter, JetBrains Mono and Anuphan (Thai) are open-source fonts under the SIL Open Font License. The files are in `src/assets/fonts/` and are served from the site itself.

## Analytics

Visits are counted with GoatCounter. It sets no cookies. The dashboard is at https://nickylab.goatcounter.com/.
