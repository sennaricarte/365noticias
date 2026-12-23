import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    editoria: z.enum([
      'brasil', 'economia', 'negocios', 'tecnologia',
      'cidades', 'saude-educacao', 'esporte-cultura', 'curiosidades',
    ]),
    author: z.string().default('redacao'),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    image: z.string().optional(),
    imageCredit: z.string().optional(),
    sourceName: z.string().optional(),
    sourceUrl: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    sponsored: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { noticias };
