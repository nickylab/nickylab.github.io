// One place for the words and links that appear on every page.
// Edit here and the whole site follows.

export const site = {
  url: 'https://nickylab.github.io',
  name: 'Nick Lertmethaphat',
  formalName: 'Nuttapol Lertmethaphat',
  thaiName: 'ณัฐพล เลิศเมธาพัฒน์',

  // Search and share metadata. No employer name in titles or share cards.
  title: 'Nick Lertmethaphat | Economist, AI and Machine Learning',
  description:
    'Economist who builds machine learning for central banks and supervisors. Case studies and research on job postings, labor markets and payments.',
  shareDescription: 'Economist who builds machine learning for central banks and supervisors.',

  // Hero
  statement: 'reads the economy in job postings and payments.',
  descriptor: 'Economist who builds machine learning for central banks and supervisors.',
  seat: {
    role: 'Advisor',
    organization: 'BIS Innovation Hub Toronto Centre',
    focus: 'AI and machine learning for financial supervision and economic research.',
    place: 'Toronto, Ontario',
  },
  disclaimerShort: 'Personal website. Views are my own.',
  disclaimerFull:
    'Views on this site are my own. They do not represent the Bank for International Settlements, the Bank of Thailand or the Puey Ungphakorn Institute for Economic Research.',

  // Contact
  email: 'nick.lertmethaphat@gmail.com',
  contactInvitation: 'Write to me about a paper, a dataset, a talk or an idea for joint work.',
  links: {
    linkedin: 'https://www.linkedin.com/in/nick-lert/',
    github: 'https://github.com/nickylab',
    pier: 'https://www.pier.or.th/en/members/nuttapol-lertmethaphat/',
  },

  nav: [
    { label: 'Work', href: '/work/' },
    { label: 'Research', href: '/research/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '#contact' },
  ],

  portraitAlt: 'Portrait of Nick Lertmethaphat in a navy suit and burgundy tie against a grey backdrop.',
} as const;

/** "November 12, 2026" */
export function longDate(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

/** "Nov 2026" */
export function shortMonth(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' });
}
