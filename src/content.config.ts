import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: ({ image }) => z.object({
    nome: z.string(),
    ano: z.string(),
    ordem: z.number().default(0),
    resumo: z.string(),
    foto: image(),
    patch: image().optional(),
    destaque: z.boolean().default(false),
    topicos: z.array(z.string()).optional(),
  }),
});

export const collections = { projetos };