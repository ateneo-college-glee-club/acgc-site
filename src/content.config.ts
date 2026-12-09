import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const info = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/info" }),
  schema: z.object({
    season: z.number(),
    description: z.string(),
    vision: z.string(),
    mission: z.string(),
    "conductor-image": z.string(),
    "conductor-name": z.string(),
    packages: z.string().optional(),
  }),
});

const history = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/history" }),
  schema: z.object({
    "conductor-image": z.string(),
    "conductor-name": z.string(),
    "years-of-act": z.string(),
    "notable-works": z
      .array(
        z.object({
          event: z.string(),
          achievement: z.string().optional(),
          year: z.number(),
        })
      )
      .optional(),
  }),
});

const performances = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/performances" }),
  schema: z.object({
    name: z.string(),
    type: z.enum(["Major Work", "Event"]),
    date: z.coerce.date(),
    description: z.string().optional(),
    "conductor-name": z.string().optional(),
    images: z.array(z.string()).optional(),
    "video-link": z.string().optional(),
  }),
});

const announcements = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/announcements" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    images: z.array(z.string()).optional(),
    links: z
      .array(
        z.object({
          name: z.string(),
          url: z.string().url(),
        })
      )
      .optional(),
  }),
});

export const collections = { info, history, performances, announcements };