import { SITE } from '../lib/site';
import { getNoticiasPublicadas, urlNoticia } from '../lib/noticias';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const limite = Date.now() - 48 * 60 * 60 * 1000;
  const recentes = (await getNoticiasPublicadas()).filter(
    (n) => n.data.publishedAt.valueOf() >= limite,
  );
  const urls = recentes
    .map(
      (n) => `  <url>
    <loc>${SITE.url}${urlNoticia(n)}</loc>
    <news:news>
      <news:publication>
        <news:name>${esc(SITE.name)}</news:name>
        <news:language>pt</news:language>
      </news:publication>
      <news:publication_date>${n.data.publishedAt.toISOString()}</news:publication_date>
      <news:title>${esc(n.data.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
