import type { APIRoute } from 'astro';

// The list of pages for search engines (Google etc.), at /sitemap.xml.
// Add a page here when a new one goes on the site.
export const GET: APIRoute = ({ site }) => {
  const paths = ['/', '/apps/', '/games/', '/services/', '/about/', '/contact/'];
  const entries = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`);
  return new Response(
    ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>'].join('\n'),
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
