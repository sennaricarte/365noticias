import { getCollection, type CollectionEntry } from 'astro:content';

export type Noticia = CollectionEntry<'noticias'>;

export async function getNoticiasPublicadas(): Promise<Noticia[]> {
  // Matérias legado (URLs antigas recriadas) vivem só nas rotas originais, fora das listagens.
  const todas = await getCollection('noticias', ({ data, id }) => !data.draft && !id.startsWith('legado-'));
  return todas.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export const urlNoticia = (n: Noticia) => `/noticias/${n.id}/`;
