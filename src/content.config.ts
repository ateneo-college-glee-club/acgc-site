import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// Social fields are optional. They accept a valid URL/email or an empty
// string so officers can clear a value in the CMS without breaking the build.
const optionalUrl = z.union([z.string().url(), z.literal("")]).optional();
const optionalEmail = z.union([z.string().email(), z.literal("")]).optional();

const info = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/info" }),
  schema: z.object({
    season: z.number(),
    description: z.string(),
    "history-intro": z.string().optional(),
    vision: z.string(),
    mission: z.string(),
    "conductor-image": z.string(),
    "conductor-name": z.string(),
    "conductor-description": z.string().optional(),
    "body-description-1": z.string().optional(),
    "body-description-2": z.string().optional(),
    "body-description-3": z.string().optional(),
    "image-showcase-1": z.string().optional(),
    "image-showcase-2": z.string().optional(),
    packages: z.string().optional(),
    instagram: optionalUrl,
    facebook: optionalUrl,
    tiktok: optionalUrl,
    email: optionalEmail,
  }),
});

const history = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/history" }),
  schema: z.object({
    "conductor-image": z.string().optional(),
    "conductor-name": z.string(),
    "years-of-act": z.string(),
    description: z.string().optional(),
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
    "date-text": z.string().optional(),
    description: z.string().optional(),
    "conductor-name": z.string().optional(),
    venue: z.string().optional(),
    "featured-works": z.string().optional(),
    "featured-artists": z.string().optional(),
    // Decap list-of-images may store entries as { image: "…" } objects;
    // accept plain path strings too (hand-written entries).
    images: z
      .array(z.union([z.string(), z.object({ image: z.string() })]))
      .optional(),
    "video-link": z.string().optional(),
    "facebook-link": optionalUrl,
    "instagram-link": optionalUrl,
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