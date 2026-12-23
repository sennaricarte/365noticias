import { getCollection, type CollectionEntry } from 'astro:content';

export type Noticia = CollectionEntry<'noticias'>;

export async function getNoticiasPublicadas(): Promise<Noticia[]> {
  const todas = await getCollection('noticias', ({ data }) => !data.draft);
  return todas.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export const urlNoticia = (n: Noticia) => `/noticias/${n.id}/`;
