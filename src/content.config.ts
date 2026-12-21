/**
 * Content model. Everything the site says about the business comes from here.
 * Honesty rules (docs/BRIEF.md): never invent projects, clients, numbers or materials.
 * When a collection is empty or an item isn't approved, the component that uses it hides.
 *
 * Files whose names start with an underscore (for example _TEMPLATE.md) are templates and are never built.
 */
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const settings = defineCollection({
  loader: file('src/content/settings.json'),
  schema: z.object({
    name: z.string(),
    phones: z.array(z.object({ display: z.string(), e164: z.string() })).min(1),
    whatsapp: z.string().regex(/^\d{9,15}$/, 'Digits only, with country code, for example 256772490009'),
    email: z.email(),
    country: z.string(),
    city: z.string().optional(),
    address: z.string().optional(),
    mapUrl: z.url().optional(),
    hours: z.array(z.object({ days: z.string(), time: z.string() })).optional(),
    socials: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    yearFounded: z.number().int().optional(),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    group: z.enum(['residential', 'commercial', 'both']),
    summary: z.string(),
    includes: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      code: z.string().regex(/^KW-\d{3}$/, 'Drawing-style code, for example KW-014'),
      sector: z.enum(['residential', 'commercial']),
      services: z.array(z.string()).min(1),
      area: z.string().optional(), // neighbourhood only, never a street address
      year: z.number().int().optional(),
      materials: z.array(z.string()).default([]),
      client: z.string().optional(), // only with permission
      cover: image(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      before: image().optional(),
      after: image().optional(),
      publishConsent: z.literal(true, { message: 'Add publishConsent: true once the client has agreed' }),
      featured: z.boolean().default(false),
    }),
});

const materials = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', base: './src/content/materials' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      category: z.enum([
        'mdf', 'plywood', 'melamine', 'veneer', 'matte-finish', 'gloss-finish',
        'decorative-panel', 'worktop', 'hardware',
      ]),
      finish: z.enum(['matte', 'gloss', 'woodgrain', 'textured', 'other']),
      colourFamily: z.enum(['white', 'grey', 'wood-light', 'wood-dark', 'blue', 'black', 'other']),
      thicknessMm: z.array(z.number()).default([]),
      swatch: image().optional(), // a missing photo shows a "Photo coming" tile
      applications: z.array(z.string()).default([]),
      usedInProjects: z.array(z.string()).default([]),
      available: z.boolean().default(true),
      erpItemCode: z.string().optional(),
    }),
});

const clients = defineCollection({
  loader: file('src/content/clients.json'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      logo: image().optional(),
      url: z.url().optional(),
      projectSlug: z.string().optional(),
      permissionConfirmed: z.boolean(), // logos and names render only when true
    }),
});

const inspiration = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/inspiration' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      image: image(),
      credit: z.string(), // photographer or source, always shown
      sourceUrl: z.url(),
      licence: z.string(), // for example "Unsplash License"
      tags: z.array(z.string()).default([]),
    }),
});

/**
 * Work photos: the workshop's own photos of finished (or in-progress) pieces.
 * Captions describe only what the photo shows. No client names, places or years,
 * because those need the client's consent (see projects).
 */
const gallery = defineCollection({
  loader: file('src/content/gallery.json'),
  schema: ({ image }) =>
    z.object({
      kind: z.enum(['photo', 'video']),
      image: image(), // the photo, or the video's poster frame
      video: z.string().optional(), // public path, for kind: video
      duration: z.number().optional(), // seconds
      category: z.enum(['kitchens', 'wardrobes', 'tv-walls', 'offices', 'furniture', 'doors']),
      stage: z.enum(['finished', 'in-progress']),
      title: z.string(),
      featured: z.boolean().default(false),
    }),
});

export const collections = { settings, services, projects, materials, clients, inspiration, gallery };
