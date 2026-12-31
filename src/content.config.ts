import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const repoSchema = z.object({
  name: z.string(),
  url: z.string().url().optional(),
  note: z.string().optional(),
});

const workSchema = z.object({
  title: z.string(),
  shortTitle: z.string(),
  order: z.number(),
  category: z.enum(['research', 'project']),
  status: z.string(),
  period: z.string(),
  context: z.string(),
  role: z.string(),
  advisors: z.array(z.string()).optional(),
  headlineMetric: z.string(),
  summary: z.string(),
  tags: z.array(z.string()),
  repos: z.array(repoSchema).default([]),
  metrics: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    )
    .default([]),
  featured: z.boolean().default(false),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/research' }),
  schema: workSchema,
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: workSchema,
});

export const collections = { research, projects };
