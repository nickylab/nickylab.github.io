// The sitemap lists the pages built from src/pages. The 2 illustrative demo pages and the redirects stay out of it.
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { caseStudies } from '../data/work';

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const paths = ['/', '/work/', ...caseStudies.map((c) => `/work/${c.slug}/`), '/research/', '/about/', '/research/AB_beveridge/abridge-beveridge-curve-en.html'];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
