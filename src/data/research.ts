// The Research list. One entry per published piece, newest first.
// To add a piece: copy an entry, change the fields, and keep the newest at the top.

export type Kind = 'Discussion Paper' | 'aBRIDGEd' | 'Blog';

export interface Piece {
  id: string;
  /** Title exactly as published. Thai titles stay in Thai. */
  title: string;
  titleLang: 'en' | 'th';
  /** English gloss for a Thai title. */
  gloss?: string;
  kind: Kind;
  /** Series number for Discussion Papers. */
  number?: number;
  date: string; // YYYY-MM-DD, the PIER publication date
  /** Authors in the published order, with the PIER spelling. */
  authors: string[];
  firstAuthor?: boolean;
  language: 'English' | 'Thai';
  /** One or two plain sentences written from the source text. */
  summary: string;
  links: { label: string; href: string; note?: string }[];
  /** Case study on this site that covers the piece. */
  caseStudy?: string;
  /** English edition on this site, for a piece published in Thai. */
  translation?: string;
  citation?: string;
}

export const ME = 'Nuttapol Lertmethaphat';

export const research: Piece[] = [
  {
    id: 'half-half-merchants',
    title: 'มองผู้ประกอบการรายย่อยนอกระบบผ่านโครงการ “คนละครึ่ง”',
    titleLang: 'th',
    gloss: 'Informal micro-entrepreneurs seen through the Half-Half program',
    kind: 'aBRIDGEd',
    date: '2025-12-23',
    authors: ['Nuttapol Lertmethaphat', 'Nada Wasi', 'Athiphat Muthitacharoen', 'Phitawat Poonpolkul'],
    firstAuthor: true,
    language: 'Thai',
    summary:
      'Payment records show who the Half-Half merchants were. Of about 1.3 million over 5 phases, about 70% were women. Merchants with a bachelor’s degree or higher made up 30%. In the Labour Force Survey comparison group, the share is 9%.',
    links: [{ label: 'Read the article', href: 'https://www.pier.or.th/en/abridged/2025/15/', note: 'in Thai' }],
    caseStudy: '/work/half-half-payments/',
    translation: '/research/half-half-english-edition/',
  },
  {
    id: 'genai-llms-research',
    title: 'GenAI และ LLMs กับกระบวนการทำวิจัยทางเศรษฐศาสตร์',
    titleLang: 'th',
    gloss: 'GenAI and LLMs in the economic research process',
    kind: 'aBRIDGEd',
    date: '2025-09-22',
    authors: ['Tanisa Tawichsri', 'Nuttapol Lertmethaphat', 'Nada Wasi'],
    language: 'Thai',
    summary:
      'The article explains what GenAI and LLMs are and how economists use them in research: literature review, classifying text and scanned documents, help with code and math, writing and simulated survey respondents. It cautions that outputs can contain errors.',
    links: [{ label: 'Read the article', href: 'https://www.pier.or.th/en/abridged/2025/12/', note: 'in Thai' }],
    translation: '/research/genai-llms-english-edition/',
  },
  {
    id: 'beveridge-abridged',
    title: 'Beveridge curve: ตัวชี้วัดสำคัญของตลาดแรงงานและสภาวะเศรษฐกิจ',
    titleLang: 'th',
    gloss: 'Beveridge curve: a key indicator of the labor market and economic conditions',
    kind: 'aBRIDGEd',
    date: '2025-07-15',
    authors: ['Nuarpear Lekfuangfu', 'Nuttapol Lertmethaphat', 'Pucktada Treeratpituk'],
    language: 'Thai',
    summary:
      'The article explains the Beveridge curve and builds examples for Thailand from 2 sources: Department of Employment data and online job platforms. In the Department’s data, vacancies per job seeker stayed just under 1 before January 2020 and reached about 3.6 in late 2023.',
    links: [
      { label: 'Read the article', href: 'https://www.pier.or.th/en/abridged/2025/04/', note: 'in Thai' },
    ],
    caseStudy: '/work/beveridge-curve/',
    translation: '/research/beveridge-curve-english-edition/',
  },
  {
    id: 'dp-232',
    title: 'Building Thailand’s Beveridge Curve: New Insights of Thailand’s Labour Markets with Internet Job Platforms',
    titleLang: 'en',
    kind: 'Discussion Paper',
    number: 232,
    date: '2025-05-08',
    authors: ['Nuarpear Lekfuangfu', 'Nuttapol Lertmethaphat'],
    language: 'English',
    summary:
      'The paper shows how to build a Beveridge curve for Thailand from 2 sources: Department of Employment job-center records and online job platforms. It proposes how to compute vacancy and job seeker rates from each, discusses coverage and reintroduces a labor market tightness measure.',
    links: [
      { label: 'Read the paper', href: 'https://www.pier.or.th/en/dp/232/' },
      { label: 'PDF', href: 'https://www.pier.or.th/files/dp/pier_dp_232.pdf' },
    ],
    caseStudy: '/work/beveridge-curve/',
    citation:
      'Lekfuangfu, N., & Lertmethaphat, N. (2025). Building Thailand’s Beveridge Curve: New Insights of Thailand’s Labour Markets with Internet Job Platforms (Discussion Paper No. 232). Puey Ungphakorn Institute for Economic Research.',
  },
  {
    id: 'dp-228',
    title: 'Exploring the Thai Job Market Through the Lens of Natural Language Processing and Machine Learning',
    titleLang: 'en',
    kind: 'Discussion Paper',
    number: 228,
    date: '2025-01-13',
    authors: ['Nuttapol Lertmethaphat', 'Nuarpear Lekfuangfu', 'Pucktada Treeratpituk'],
    firstAuthor: true,
    language: 'English',
    summary:
      'The paper develops an algorithm that standardizes hand-written job titles from online job platforms in Thailand, in Thai and English, into ISCO-08 occupation codes down to the 4-digit level. Among 6 models tested with 5-fold cross-validation, gradient boosting on sentence embeddings performed best.',
    links: [
      { label: 'Read the paper', href: 'https://www.pier.or.th/en/dp/228/' },
      { label: 'PDF', href: 'https://www.pier.or.th/files/dp/pier_dp_228.pdf' },
    ],
    caseStudy: '/work/job-title-classifier/',
    citation:
      'Lertmethaphat, N., Lekfuangfu, N., & Treeratpituk, P. (2025). Exploring the Thai Job Market Through the Lens of Natural Language Processing and Machine Learning (Discussion Paper No. 228). Puey Ungphakorn Institute for Economic Research.',
  },
  {
    id: 'job-postings-blog',
    title: 'โอกาสที่ไม่เท่าเทียมของการหางานในตลาดแรงงานไทย: หลักฐานจากประกาศงาน online',
    titleLang: 'th',
    gloss: 'Unequal job-search opportunities in the Thai labor market: evidence from online job postings',
    kind: 'Blog',
    date: '2023-11-23',
    authors: ['Nuttapol Lertmethaphat', 'Nuarpear Lekfuangfu', 'Nada Wasi'],
    firstAuthor: true,
    language: 'Thai',
    summary:
      'From more than 300,000 postings by more than 5,500 employers (October 2020 to July 2023), about 60% of those asking for a bachelor’s degree or less set an age ceiling of 36 or younger. Nearly 40% of postings below bachelor’s level specify a gender.',
    links: [{ label: 'Read the post', href: 'https://www.pier.or.th/en/blog/2023/1102/', note: 'in Thai' }],
    translation: '/research/job-postings-english-edition/',
  },
];

export const kindLabel = (p: Piece) => (p.kind === 'Discussion Paper' ? `Discussion Paper No. ${p.number}` : p.kind);
