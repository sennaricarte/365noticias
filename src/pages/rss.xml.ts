import rss from '@astrojs/rss';
import { SITE } from '../lib/site';
import { getNoticiasPublicadas, urlNoticia } from '../lib/noticias';

export async function GET(context: { site?: URL }) {
  const noticias = await getNoticiasPublicadas();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: noticias.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.publishedAt,
      link: urlNoticia(n),
      categories: [n.data.editoria, ...n.data.tags],
    })),
    customData: '<language>pt-BR</language>',
  });
}
