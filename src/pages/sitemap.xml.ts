import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const entry = site ? `<url><loc>${site.href.replaceAll('&', '&amp;')}</loc></url>` : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entry}</urlset>`);
};
