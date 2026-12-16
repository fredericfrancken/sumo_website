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
    researchgate: z.string().optional(),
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

const campagnes = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/campagnes" }),
  schema: z.object({
    title: z.string(),
    start: z.string(),
    end: z.string().optional(),
    vessel: z.string().optional(),
    area: z.string().optional(),
    summary: z.object({ nl: z.string(), fr: z.string().optional(), en: z.string().optional() }),
    photos: z.array(z.object({ src: z.string(), caption: z.string().optional() })).optional(),
  }),
});

const meetreeksen = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/meetreeksen" }),
  schema: z.object({
    title: z.string(),
    station: z.string().optional(),
    start: z.string(),
    end: z.string().optional(),
    instruments: z.array(z.string()).optional(),
    summary: z.object({ nl: z.string(), fr: z.string().optional(), en: z.string().optional() }),
    figures: z.array(z.object({ src: z.string(), caption: z.string().optional() })).optional(),
    dataUrl: z.string().optional(),
    chart: z.object({ csv: z.string(), preset: z.string(), from: z.string().optional(), to: z.string().optional() }).optional(),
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

export const collections = { team, publicaties, projecten, campagnes, meetreeksen  };
