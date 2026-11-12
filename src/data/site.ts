// One place for the words and links that appear on every page.
// Edit here and the whole site follows.

export const site = {
  url: 'https://nickylab.github.io',
  name: 'Nick Lertmethaphat',
  formalName: 'Nuttapol Lertmethaphat',
  thaiName: 'ณัฐพล เลิศเมธาพัฒน์',

  // The date of the last change to the content, as YYYY-MM-DD. Change it by hand when the text or the data change.
  // The home page, the footer and the sitemap all read it.
  updated: '2026-11-12',

  // Search and share metadata. No employer name in titles or share cards.
  title: 'Nick Lertmethaphat | Economist, Machine Learning',
  description:
    'Economist who builds machine learning for economic measurement. Case studies and research on job postings, Thailand’s labor market and the Half-Half program.',
  shareDescription: 'Economist who builds machine learning for economic measurement.',

  // Hero
  statement: 'turns new data into economic indicators.',
  descriptor: 'Economist who builds machine learning for economic measurement.',
  seat: {
    role: 'Advisor',
    organization: 'BIS Innovation Hub Toronto Centre',
    focus: 'AI and machine learning for financial supervision and economic research.',
    place: 'Toronto, Ontario',
  },
  // One switch for every mention of the current role (hero, About, roles, program bio, search metadata).
  // Set it to false to publish the site without naming the current employer.
  showCurrentRole: true,

  // The 3 rows under the hero statement. The first row repeats the wording of the LinkedIn headline and says nothing more about current work.
  credentials: [
    { label: 'Now', lead: 'Advisor, BIS Innovation Hub Toronto Centre', text: 'AI and machine learning for financial supervision and economic research.' },
    { label: 'Before', lead: 'Bank of Thailand, 2017 to 2026', text: 'Policy rate projection model, forecasting and machine learning. Visiting Senior Data Scientist at the Puey Ungphakorn Institute for Economic Research (PIER), 2025 to 2026.' },
    { label: 'Studied', lead: 'Columbia University', text: 'M.S. in Applied Analytics.' },
  ],
  disclaimerShort: 'Personal website. Views are my own.',
  disclaimerFull:
    'Views on this site are my own. They do not represent any institution I work for or have worked for.',

  // Contact
  email: 'nick.lertmethaphat@gmail.com',
  contactInvitation: 'I would like to hear about a paper, a dataset, a talk or an idea for joint work.',
  links: {
    linkedin: 'https://www.linkedin.com/in/nick-lert/',
    github: 'https://github.com/nickylab',
    pier: 'https://www.pier.or.th/en/members/nuttapol-lertmethaphat/',
  },

  nav: [
    { label: 'Work', href: '/work/' },
    { label: 'Research', href: '/research/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/#contact' },
  ],

  portraitAlt: 'Portrait of Nick Lertmethaphat in a navy suit and burgundy tie against a gray backdrop.',
} as const;

/** "November 12, 2026" */
export function longDate(d: Date | string): string {
  if (typeof d === 'string') d = new Date(d + 'T00:00:00Z');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

/** "Nov 2026" */
export function shortMonth(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' });
}
