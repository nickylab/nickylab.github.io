// The sitemap lists the pages built from src/pages. The redirect pages stay out of it.
// The date is the content date in src/data/site.ts, so that a rebuild alone does not change it.
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { caseStudies } from '../data/work';

export const GET: APIRoute = () => {
  const editions = ['half-half', 'genai-llms', 'beveridge-curve', 'job-postings'].map((s) => `/research/${s}-english-edition/`);
  const paths = ['/', '/about/', ...caseStudies.map((c) => `/work/${c.slug}/`), ...editions];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${site.updated}</lastmod></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
