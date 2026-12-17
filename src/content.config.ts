import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			subtitle: z.string().optional(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
		}),
});

const ruminations = defineCollection({
	// Load Markdown files in the `src/content/ruminations/` directory.
	loader: glob({ base: './src/content/ruminations', pattern: '**/*.md' }),
	schema: z.object({
		date: z.coerce.date(),
	}),
});

export const collections = { blog, ruminations };
