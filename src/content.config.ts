import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

const team = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/team" }),
  schema: z.object({
    name: z.string(),
    initials: z.string(),
    role: z.string().optional(),
    tag: z.string().optional(),
    order: z.number(),
    photo: z.string().optional(),
    email: z.string().optional(),
    orcid: z.string().optional(),
  }),
});

const publicaties = defineCollection({
  loader: file("./src/data/publicaties.json"),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    year: z.number(),
    journal: z.string().optional(),
    doi: z.string().optional(),
    pdf: z.string().optional(),
    members: z.array(z.string()).optional(),
  }),
});

export const collections = { team, publicaties };
