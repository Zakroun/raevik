import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => new Response(
  'User-agent: *\nAllow: /\n' + (site ? `Sitemap: ${site}sitemap.xml\n` : '')
);
