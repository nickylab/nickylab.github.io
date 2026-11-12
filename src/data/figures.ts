// Every number here was typed from a public source. The source and its exact location sit next to the data.
// Nothing on the site is drawn from numbers that are not in this file.

export interface Source {
  label: string;
  href: string;
}

const DP228: Source = { label: 'PIER Discussion Paper No. 228', href: 'https://www.pier.or.th/en/dp/228/' };
const DP232: Source = { label: 'PIER Discussion Paper No. 232', href: 'https://www.pier.or.th/en/dp/232/' };
const HALF: Source = { label: 'PIER aBRIDGEd, December 23, 2025', href: 'https://www.pier.or.th/en/abridged/2025/15/' };
const BLOG: Source = { label: 'PIER Blog, November 23, 2023', href: 'https://www.pier.or.th/en/blog/2023/1102/' };

/**
 * Thailand's Beveridge curve from an online job platform.
 * DP 232, Table 5, columns 1 to 3 (L1 as the labor force: employed, aged 20 to 30, Bangkok area).
 * u: jobseeker rate, percent. v: vacancy rate, percent. t: tightness, v divided by u, as printed.
 */
export const beveridge = {
  source: DP232,
  where: 'Table 5, columns 1 to 3',
  points: [
    { month: '2020-11', u: 9.5, v: 5.9, t: 0.62 },
    { month: '2020-12', u: 8.7, v: 5.3, t: 0.61 },
    { month: '2021-01', u: 9.2, v: 5.3, t: 0.58 },
    { month: '2021-02', u: 9.0, v: 5.1, t: 0.57 },
    { month: '2021-03', u: 9.6, v: 5.7, t: 0.59 },
    { month: '2021-04', u: 9.3, v: 5.5, t: 0.59 },
    { month: '2021-05', u: 10.1, v: 5.4, t: 0.53 },
    { month: '2021-06', u: 10.5, v: 4.5, t: 0.43 },
    { month: '2021-07', u: 10.1, v: 4.4, t: 0.44 },
    { month: '2021-08', u: 10.6, v: 4.5, t: 0.42 },
    { month: '2021-09', u: 9.7, v: 4.5, t: 0.46 },
    { month: '2021-10', u: 9.7, v: 4.7, t: 0.48 },
    { month: '2021-11', u: 9.7, v: 5.4, t: 0.56 },
  ],
};

/**
 * Labor market tightness (vacancies per jobseeker) by ISCO major group, online platform.
 * DP 232, Table 6. Group 6 is not available in the database.
 * The paper treats groups 2, 3, 4 and 5 as the groups with large counts ("Group A"). It calls the statistics of
 * groups 1, 6, 7 and 8 less reliable, and Table 6 prints group 9 beside them ("Group B"). Section 4.4.
 */
export const tightnessByGroup = {
  source: DP232,
  where: 'Table 6',
  largeCounts: [2, 3, 4, 5],
  months: ['2020-11', '2020-12', '2021-01', '2021-02', '2021-03', '2021-04', '2021-05', '2021-06', '2021-07', '2021-08', '2021-09', '2021-10', '2021-11'],
  groups: [
    { code: 1, name: 'Managers', short: 'Managers', values: [0.68, 0.63, 0.6, 0.56, 0.62, 0.6, 0.63, 0.53, 0.54, 0.55, 0.55, 0.49, 0.61] },
    { code: 2, name: 'Professionals', short: 'Professionals', values: [0.35, 0.33, 0.32, 0.32, 0.34, 0.32, 0.31, 0.27, 0.26, 0.26, 0.28, 0.26, 0.35] },
    { code: 3, name: 'Technicians and associate professionals', short: 'Technicians', values: [0.68, 0.62, 0.59, 0.6, 0.61, 0.62, 0.55, 0.43, 0.46, 0.42, 0.44, 0.42, 0.54] },
    { code: 4, name: 'Clerical support', short: 'Clerical support', values: [0.41, 0.4, 0.39, 0.4, 0.41, 0.42, 0.43, 0.39, 0.38, 0.37, 0.42, 0.37, 0.46] },
    { code: 5, name: 'Service and sales', short: 'Service and sales', values: [0.84, 0.84, 0.78, 0.75, 0.79, 0.75, 0.64, 0.45, 0.47, 0.46, 0.52, 0.47, 0.61] },
    { code: 7, name: 'Craft and related trades', short: 'Craft and trades', values: [2.03, 2.04, 1.9, 1.94, 2.04, 1.94, 1.88, 1.48, 1.51, 1.55, 1.69, 1.52, 2.38] },
    { code: 8, name: 'Plant and machine operators', short: 'Machine operators', values: [0.98, 0.88, 0.85, 0.81, 0.87, 0.89, 1.02, 0.91, 0.89, 0.89, 0.99, 1.04, 1.73] },
    { code: 9, name: 'Elementary occupations', short: 'Elementary', values: [1.02, 1.01, 0.91, 0.96, 1.11, 1.2, 1.26, 1.2, 1.12, 1.13, 1.43, 1.41, 1.91] },
  ],
};

/**
 * Share of vacancies by ISCO major group in 3 views of the Thai labor market, percent.
 * DP 232, Table 1: column 1 (online platform vacancies, November 2020 to November 2021),
 * column 3 (Department of Employment vacancies, January 2014 to July 2024),
 * column 5 (all employed, Labour Force Survey, average of 2020 and 2021).
 */
export const sharesByGroup = {
  source: DP232,
  where: 'Table 1, columns 1, 3 and 5',
  series: ['Online platform', 'Job centers', 'All employed'],
  groups: [
    { code: 1, name: 'Managers', values: [4.4, 2.7, 3.4] },
    { code: 2, name: 'Professionals', values: [13.7, 4.1, 5.8] },
    { code: 3, name: 'Technicians', values: [16.6, 13.8, 4.6] },
    { code: 4, name: 'Clerical support', values: [18.7, 13.2, 4.5] },
    { code: 5, name: 'Service and sales', values: [38.0, 14.9, 20.7] },
    { code: 6, name: 'Agriculture', values: [0.0, 0.4, 28.2] },
    { code: 7, name: 'Craft and trades', values: [3.8, 6.3, 11.4] },
    { code: 8, name: 'Machine operators', values: [3.1, 5.8, 9.9] },
    { code: 9, name: 'Elementary', values: [1.7, 38.8, 11.6] },
  ],
};

/**
 * Accuracy of 6 models at the 4-digit ISCO-08 level, percent, 5-fold cross-validation.
 * DP 228, section 4.1. The 2 cosine classifiers are reported as "around 25%".
 * Section 4.2: XGBoost top-3 accuracy 83%; re-ranking the top 3 with Phi-3 lowered top-1 accuracy to 64%.
 */
export const classifierAccuracy = {
  source: DP228,
  where: 'sections 4.1 and 4.2',
  models: [
    { name: 'XGBoost', value: 71, chosen: true },
    { name: 'Random forest', value: 66 },
    { name: 'Neural network', value: 65 },
    { name: 'Cosine similarity', value: 25, about: true },
    { name: 'Hierarchical cosine similarity', value: 25, about: true },
    { name: 'BERTopic', value: 13 },
  ],
  top1: 71,
  top3: 83,
  rerankedByLlm: 64,
  categories: 415,
  jobPostsCoded: 1.1, // million, section 5.2
};

/**
 * The Half-Half program by phase.
 * aBRIDGEd article of December 23, 2025, Table 1 (budget in billion baht, merchants in thousands)
 * and Table 2 (merchants by the phase in which they first joined, and their characteristics).
 */
export const halfHalf = {
  source: HALF,
  where: 'Tables 1 and 2',
  phases: [
    { phase: 1, start: '2020-10-23', end: '2020-12-31', budget: 30, merchants: 652, firstJoined: 652223, women: 73.3, bachelor: 33.1, age: 47.7 },
    { phase: 2, start: '2021-01-01', end: '2021-03-31', budget: 22.5, merchants: 1033, firstJoined: 411176, women: 73.2, bachelor: 25.6, age: 44.8 },
    { phase: 3, start: '2021-07-01', end: '2021-12-31', budget: 126, merchants: 1129, firstJoined: 215054, women: 69.4, bachelor: 31.3, age: 43.3 },
    { phase: 4, start: '2022-02-01', end: '2022-04-30', budget: 34.8, merchants: 936, firstJoined: 31080, women: 68.2, bachelor: 33.0, age: 41.5 },
    { phase: 5, start: '2022-09-01', end: '2022-10-31', budget: 21.2, merchants: 676, firstJoined: 25281, women: 67.2, bachelor: 38.3, age: 40.8 },
  ],
  comparison: { label: 'Labour Force Survey comparison group', women: 62, bachelor: 8.8, age: 46 },
  leftProgram: 6, // departures as a percent of merchants who stayed, section 3.1
  // Merchants ranked by support received and split into 5 equal groups of about 260,000. Section 4 and Table 4.
  programDays: 494,
  quintiles: [
    { group: 'First 20%', note: 'lowest support', days: 33, allPhases: 4 },
    { group: 'Second 20%', days: 109, allPhases: 20 },
    { group: 'Third 20%', days: 192, allPhases: 35 },
    { group: 'Fourth 20%', days: 273, allPhases: 49 },
    { group: 'Fifth 20%', note: 'highest support', days: 351, allPhases: 61 },
  ],
  shareBottom20: 0.5, // percent of the government support recorded in the payment data
  shareTop20: 74,
};

/**
 * Online job postings and stated requirements.
 * PIER Blog of November 23, 2023, Table 1: share of postings that specify the applicant's gender, by minimum education.
 */
export const postingsGender = {
  source: BLOG,
  where: 'Table 1',
  levels: [
    { level: 'Secondary or vocational', none: 62.2, male: 23.7, female: 14.2 },
    { level: 'Bachelor’s degree', none: 74.9, male: 14.3, female: 10.7 },
    { level: 'Master’s degree or higher', none: 93.8, male: 3.8, female: 2.4 },
  ],
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "2021-06" becomes "Jun 2021" or "June 2021". */
export function monthLabel(ym: string, long = false): string {
  const [y, m] = ym.split('-').map(Number);
  return `${(long ? MONTHS_LONG : MONTHS)[m - 1]} ${y}`;
}
