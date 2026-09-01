import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const groups = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./src/content/groups",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(["web", "app", "game", "material"]),
      platform: z.enum(["mobile", "console", "desktop", "browser"]).optional(),
      author: z.string().optional(),
      url: z.string().url().optional(),
      trailerUrl: z.string().url().optional(),
      description: z.string().optional(),
      images: z
        .object({
          src: image().optional(),
          video: z.string().url().optional(),
          title: z.string(),
          tags: z.array(z.string()).default([]),
          caption: z.string().optional(),
          link: z.string().url().optional(),
        })
        .refine((entry) => Boolean(entry.src) !== Boolean(entry.video), {
          message: 'Each image entry needs either `src` or `video`, but not both.',
        })
        .array()
        .default([]),
    }),
});

export const collections = { groups };
