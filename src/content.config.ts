import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const playbookSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishedDate: z.string(),
  category: z.string(),
  readingTime: z.string(),
  keywords: z.array(z.string()),
});

const playbooks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/playbooks' }),
  schema: playbookSchema,
});

const playbooksEs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/playbooks-es' }),
  schema: playbookSchema,
});

export const collections = { playbooks, playbooksEs };
