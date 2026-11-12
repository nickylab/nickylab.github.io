// Career and education. Dates follow the LinkedIn profile.

export interface Role {
  period: string;
  role: string;
  organization: string;
  place: string;
  did: string;
  /** Shown in the short table on the home page. */
  short?: boolean;
}

export const career: Role[] = [
  {
    period: 'January 2026 to present',
    role: 'Advisor',
    organization: 'BIS Innovation Hub Toronto Centre, Bank for International Settlements',
    place: 'Toronto',
    did: '',
    short: true,
  },
  {
    period: 'February 2025 to January 2026',
    role: 'Visiting Senior Data Scientist',
    organization: 'Puey Ungphakorn Institute for Economic Research (PIER)',
    place: 'Bangkok',
    did: 'Built an analytics framework in SQL (Impala) that turned 68 billion payment transactions from more than 150 million bank accounts into analysis-ready tables.',
    short: true,
  },
  {
    period: 'July 2020 to January 2026',
    role: 'Senior Economist, Monetary Policy Department',
    organization: 'Bank of Thailand',
    place: 'Bangkok',
    did: 'Developed and maintained a semi-structural model for policy rate projections and scenario analysis.',
    short: true,
  },
  {
    period: 'June 2017 to June 2020',
    role: 'Economist',
    organization: 'Bank of Thailand',
    place: 'Bangkok',
    did: 'Managed and developed the Business Sentiment Index.',
  },
  {
    period: 'September 2015 to June 2017',
    role: 'Corporate Credit Analyst',
    organization: 'Krungsri',
    place: 'Bangkok',
    did: '',
  },
];

export const education = [
  { period: '2021 to 2023', degree: 'M.S., Applied Analytics', school: 'Columbia University', place: 'New York' },
  { period: '2011 to 2015', degree: 'B.Econ., Monetary Economics', school: 'Thammasat University', place: 'Bangkok' },
];

export const training = [{ period: 'July 2026', name: 'Agentic AI, 2.5-week intensive', provider: 'Harvard Data Science Review' }];

/** "A, B and C" */
export const andList = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);
