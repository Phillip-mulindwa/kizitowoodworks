import { getEntry, getCollection } from 'astro:content';

/** The single settings record (src/content/settings.json). */
export async function getSite() {
  const entry = await getEntry('settings', 'site');
  if (!entry) throw new Error('src/content/settings.json must contain an entry with id "site"');
  return entry.data;
}

/** wa.me link with a pre-filled message. `lines` are joined with blank lines. */
export function whatsappUrl(number: string, lines: string[] = []) {
  const text = lines.filter(Boolean).join('\n\n');
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

/** Clients that may be shown publicly. The marquee hides itself below `min`. */
export async function getApprovedClients(min = 5) {
  const all = await getCollection('clients', (c) => c.data.permissionConfirmed);
  return all.length >= min ? all : [];
}

/**
 * Site navigation. `ready: false` items are hidden until their page exists,
 * so the site never links to an unfinished page.
 */
export const nav = [
  { n: '01', label: 'Work', href: '/projects', ready: false },
  { n: '02', label: 'Services', href: '/services', ready: false },
  { n: '03', label: 'Materials', href: '/materials', ready: false },
  { n: '04', label: 'Studio', href: '/about', ready: false },
  { n: '05', label: 'Start a project', href: '/contact', ready: false },
] as const;
