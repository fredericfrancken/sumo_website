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

const projecten = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projecten" }),
  schema: z.object({
    title: z.string(),
    type: z.enum(["onderzoek", "monitoring"]),
    status: z.enum(["lopend", "afgelopen"]),
    start: z.number(),
    end: z.number().optional(),
    funder: z.string().optional(),
    partners: z.array(z.string()).optional(),
    members: z.array(z.string()).optional(),
    url: z.string().optional(),
    summary: z.object({ nl: z.string(), fr: z.string().optional(), en: z.string().optional() }),
    reports: z.array(z.object({
      title: z.string(),
      year: z.number().optional(),
      authors: z.string().optional(),
      pdf: z.string().optional(),
      url: z.string().optional(),
    })).optional(),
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

export const collections = { team, publicaties, projecten  };
