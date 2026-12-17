import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every project is a folder in src/content/projects/<project-name>/
// with an index.md file and an images/ folder. See README.md for how to add one.

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) => {
    const picture = z.object({
      src: image(),
      caption: z.string().optional(),
      alt: z.string().optional(),
    });

    const block = z.discriminatedUnion('type', [
      // A heading, paragraphs and an optional bullet list
      z.object({
        type: z.literal('text'),
        heading: z.string().optional(),
        body: z.string().optional(),
        list: z
          .object({ title: z.string().optional(), items: z.array(z.string()) })
          .optional(),
      }),
      // One or more pictures. layout: full, 2, 3 or 4 per row
      z.object({
        type: z.literal('images'),
        layout: z.coerce.string().default('2'),
        images: z.array(picture),
      }),
      // A 3D model (.glb file) people can rotate. Put the file in public/media/<project>/
      z.object({
        type: z.literal('model'),
        heading: z.string().optional(),
        src: z.string(),
        poster: image().optional(),
        caption: z.string().optional(),
      }),
      // A video: an .mp4 in public/media/<project>/, or a YouTube / Vimeo link
      z.object({
        type: z.literal('video'),
        heading: z.string().optional(),
        src: z.string(),
        poster: image().optional(),
        caption: z.string().optional(),
      }),
      // A slider comparing two pictures, e.g. the render and the built booth
      z.object({
        type: z.literal('compare'),
        heading: z.string().optional(),
        before: image(),
        after: image(),
        beforeLabel: z.string().default('Render'),
        afterLabel: z.string().default('Built'),
        caption: z.string().optional(),
      }),
    ]);

    return z.object({
      title: z.string(),
      category: z.enum(['interior', 'exhibitions', 'architecture', 'art']),
      summary: z.string(),
      order: z.number(),
      featured: z.number().optional(),
      hidden: z.boolean().default(false),
      cover: image(),
      coverCaption: z.string().optional(),
      intro: z.string(),
      meta: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      blocks: z.array(block).default([]),
    });
  },
});

export const collections = { projects };
