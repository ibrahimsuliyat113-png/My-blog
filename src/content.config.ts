import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The "posts" collection. Every Markdown file in src/content/posts/ becomes
// a blog post. Add a new post later just by dropping in a new .md file with
// the frontmatter fields below.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string(),
    // Optional custom URL slug. If omitted, the file name is used.
    slug: z.string().optional(),
    // Optional featured image shown on the homepage card and post header.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { posts };
