// 1. Import utilities from `astro:content`
import { defineCollection, z } from 'astro:content';

// 2. Import loader(s)
import { glob } from 'astro/loaders';

/**
 * Base schema for all collections
 * Defines a page with a title, subtitle, description, slug
 */
const baseSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().optional(),
  description: z.string().min(1),
  slug: z.string().min(1),
});

// Content collections (blog lives on albertobasalo.com; this site only redirects)

const legalCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/legal" }),
  schema: baseSchema
});

const communityCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/community" }),
  schema: baseSchema.extend({
    date: z.string().optional(),
    cta: z.object({
      link: z.string().optional(),
      text: z.string()
    }).optional()
  })
});

const metadataCollection = defineCollection({
  type: 'content',
  schema: baseSchema
});

/**
 * Content collections
 * - Community, legal...
 * Each collection has a loader from the content folder and a schema for the content
 */
export const collections = {
  'legal': legalCollection,
  'community': communityCollection,
  'metadata': metadataCollection
};
