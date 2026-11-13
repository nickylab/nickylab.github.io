// The Work section: 3 case studies built on public sources, then 2 short entries.
// The case study text itself lives in src/pages/work/<slug>.astro.

import type { Source } from './figures';

export interface CaseStudy {
  slug: string;
  no: string;
  title: string;
  /** A shorter title for the browser tab and search results (the site name is added after it). */
  seoTitle: string;
  deck: string;
  kind: string;
  date: string; // YYYY-MM-DD
  role?: string;
  coauthors: string[];
  language?: string;
  /** The id of the published piece in research.ts that this case study covers. */
  piece: string;
  /** The one number shown beside the title on the home page. */
  stat: { value: string; label: string; source: Source; where: string };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'job-title-classifier',
    piece: 'dp-228',
    no: '01',
    title: 'Sorting Thai job titles into occupation codes',
    seoTitle: 'Thai job titles into occupation codes',
    deck: 'A classifier turns hand-written Thai and English job titles into ISCO-08 occupation codes. Online postings can then be counted by occupation.',
    kind: 'Discussion Paper No. 228',
    date: '2025-01-13',
    role: 'First author',
    coauthors: ['Nuarpear Lekfuangfu', 'Pucktada Treeratpituk'],
    stat: {
      value: '71%',
      label: 'accuracy at the 4-digit level, in 5-fold cross-validation',
      source: { label: 'PIER Discussion Paper No. 228', href: 'https://www.pier.or.th/en/dp/228/' },
      where: 'section 4.1',
    },
  },
  {
    slug: 'beveridge-curve',
    piece: 'dp-232',
    no: '02',
    title: 'Building Thailand’s Beveridge curve from 2 data sources',
    seoTitle: 'Thailand’s Beveridge curve, 2 sources',
    deck: 'Thailand lacks consistent data on job vacancies. We show how a Beveridge curve can be built from 2 partial sources.',
    kind: 'Discussion Paper No. 232',
    date: '2025-05-08',
    coauthors: ['Nuarpear Lekfuangfu'],
    stat: {
      value: '2 sources',
      label: 'job-center records and online job platforms, read side by side',
      source: { label: 'PIER Discussion Paper No. 232', href: 'https://www.pier.or.th/en/dp/232/' },
      where: 'abstract',
    },
  },
  {
    slug: 'half-half-payments',
    piece: 'half-half-merchants',
    no: '03',
    title: 'Informal micro-entrepreneurs seen through the Half-Half program',
    seoTitle: 'Half-Half program: informal merchants',
    deck: 'Payment records from the Half-Half program show who its merchants were, how their sales changed and how support was shared.',
    kind: 'aBRIDGEd article',
    date: '2025-12-23',
    role: 'First author',
    coauthors: ['Nada Wasi', 'Athiphat Muthitacharoen', 'Phitawat Poonpolkul'],
    language: 'In Thai',
    stat: {
      value: '1.3 million',
      label: 'merchants, in round numbers, across 5 phases from October 2020 to October 2022',
      source: { label: 'PIER aBRIDGEd, December 23, 2025', href: 'https://www.pier.or.th/en/abridged/2025/15/' },
      where: 'section 1',
    },
  },
];

export interface ShortEntry {
  title: string;
  text: string;
  /** Place, period and source. Each part stays on 1 line. */
  meta: string[];
}

export const shortEntries: ShortEntry[] = [
  {
    title: 'Monetary policy modeling',
    text: 'I developed and maintained a semi-structural model for policy rate projections and scenario analysis. I also built a satellite exchange rate model, a financial cycle model and a growth-at-risk framework.',
    meta: ['Bank of Thailand', 'July 2020 to January 2026', 'Source: my LinkedIn profile'],
  },
  {
    title: 'Machine-learning forecasting',
    text: 'I developed an expanding-window framework that forecasts GDP and loan growth from macro data, surveys and real-time API data. It combines kernel PCA, deep learning and SHAP values.',
    meta: ['Bank of Thailand', 'July 2020 to January 2026', 'Source: my LinkedIn profile'],
  },
];

/** "Data behind the work": the numbers on the home page strip. Each one links to its public source. */
export const proof: { value: string; qual?: string; label: string; source: Source; where?: string }[] = [
  {
    value: '1.1 million',
    qual: 'more than',
    label: 'job postings from 2 online job platforms sorted into occupation codes',
    source: { label: 'PIER Discussion Paper No. 228', href: 'https://www.pier.or.th/en/dp/228/' },
    where: 'section 5.2',
  },
  {
    value: '71%',
    label: 'accuracy at the 4-digit occupation code, in 5-fold cross-validation on Department of Employment records',
    source: { label: 'PIER Discussion Paper No. 228', href: 'https://www.pier.or.th/en/dp/228/' },
    where: 'section 4.1',
  },
  {
    value: '1.3 million',
    qual: 'about',
    label: 'merchants in the Half-Half program studied, across 5 phases from 2020 to 2022',
    source: { label: 'PIER aBRIDGEd, December 23, 2025', href: 'https://www.pier.or.th/en/abridged/2025/15/' },
  },
  {
    value: '3.6',
    qual: 'about',
    label: 'job-center vacancies per registered job seeker in late 2023. The ratio was just under 1 before 2020.',
    source: { label: 'PIER Discussion Paper No. 232', href: 'https://www.pier.or.th/en/dp/232/' },
    where: 'section 2.3',
  },
];
