import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lang = z.enum(['th', 'en']);
const item = z.object({ title: z.string(), text: z.string() }).strict();

const apps = defineCollection({
  loader: glob({ pattern: '*/app.yaml', base: './src/content/apps', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) => {
    const section = z.discriminatedUnion('type', [
      z.object({ type: z.literal('rows'), title: z.string(), items: z.array(item) }).strict(),
      z.object({ type: z.literal('steps'), title: z.string(), items: z.array(item) }).strict(),
      z.object({ type: z.literal('questions'), title: z.string(), items: z.array(item) }).strict(),
      z.object({ type: z.literal('numbers'), title: z.string(), text: z.string(), items: z.array(item) }).strict(),
      z.object({ type: z.literal('list'), title: z.string(), items: z.array(z.string()), footnote: z.string().optional() }).strict(),
      z.object({ type: z.literal('statement'), text: z.string(), detail: z.string(), source: z.string().optional() }).strict(),
      z.object({ type: z.literal('display'), code: z.string(), title: z.string(), text: z.string() }).strict(),
      z.object({ type: z.literal('cards'), images: z.array(image()) }).strict(),
      z.object({ type: z.literal('cast'), title: z.string(), items: z.array(item.extend({ image: image() })) }).strict(),
      z.object({ type: z.literal('features'), title: z.string().optional(), items: z.array(item.extend({ image: image(), alt: z.string() })), footnote: z.string().optional() }).strict(),
      z.object({ type: z.literal('sounds'), title: z.string(), text: z.string(), items: z.array(item.extend({ sound: z.string(), word: z.string() })) }).strict(),
    ]);
    const copy = z.object({
      title: z.string(),
      description: z.string(),
      headline: z.string(),
      lede: z.string(),
      note: z.string().optional(),
      /** Replaces "Coming soon to Google Play" while there is no store link. */
      status: z.string().optional(),
      email: z.object({ label: z.string(), subject: z.string() }).strict().optional(),
      // The hero shows one of these: phone screenshots, a wide screenshot or a call log.
      hero: z.array(z.object({ image: image(), alt: z.string() }).strict()).max(2).optional(),
      wide: z.object({ image: image(), small: image(), alt: z.string() }).strict().optional(),
      log: z.object({
        title: z.string(), caption: z.string(),
        items: z.array(item.extend({ time: z.string(), tag: z.string(), alert: z.boolean().default(false) })),
      }).strict().optional(),
      sections: z.array(section),
    }).strict();
    return z.object({
      order: z.number(),
      /** The first language is served at /<app>/, the others at /<app>/<lang>/. */
      languages: z.array(lang).min(1),
      name: z.object({ th: z.string().optional(), en: z.string().optional() }).strict(),
      icon: image(),
      shareImage: image().optional(),
      store: z.object({ googlePlay: z.url().nullable(), appStore: z.url().nullable().default(null) }).strict(),
      theme: z.object({
        background: z.string(), panel: z.string(), text: z.string(), muted: z.string(), line: z.string(),
        accent: z.string(), onAccent: z.string(),
        display: z.enum(['noto-serif-thai', 'anuphan', 'bowlby', 'plex-thai', 'bai-jamjuree', 'chakra-petch']),
        pattern: z.enum(['none', 'ruled', 'valance']),
      }).strict(),
      copy: z.object({ th: copy.optional(), en: copy.optional() }).strict(),
    }).strict().superRefine((app, ctx) => {
      for (const l of app.languages) {
        if (!app.copy[l] || !app.name[l]) ctx.addIssue({ code: 'custom', message: `name and copy are needed for "${l}"` });
      }
    });
  },
});

const privacy = defineCollection({
  loader: glob({ pattern: '*/privacy.{th,en}.md', base: './src/content/apps', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({ title: z.string(), updated: z.coerce.date() }).strict(),
});

export const collections = { apps, privacy };
