import { getCollection, type CollectionEntry } from 'astro:content';

export type WorkItem = CollectionEntry<'gallery'>;

/** Sectors, in the order they appear on the site */
export const sectors = [
  { id: 'kitchens', label: 'Kitchens' },
  { id: 'wardrobes', label: 'Wardrobes and closets' },
  { id: 'tv-walls', label: 'TV walls' },
  { id: 'offices', label: 'Offices and reception' },
  { id: 'furniture', label: 'Furniture' },
  { id: 'doors', label: 'Doors' },
] as const;
export type SectorId = (typeof sectors)[number]['id'];
export const sectorLabel = (id: string) => sectors.find((s) => s.id === id)?.label ?? id;

/** All work, finished pieces first, then featured, photos before videos within a sector */
export async function getWork() {
  const all = await getCollection('gallery');
  return all.sort(
    (a, b) =>
      Number(b.data.stage === 'finished') - Number(a.data.stage === 'finished') ||
      Number(b.data.featured) - Number(a.data.featured) ||
      Number(a.data.kind === 'video') - Number(b.data.kind === 'video'),
  );
}

export const countBy = (items: WorkItem[], id: string) => {
  const s = items.filter((i) => i.data.category === id);
  return { photos: s.filter((i) => i.data.kind === 'photo').length, videos: s.filter((i) => i.data.kind === 'video').length, total: s.length };
};

export const countLabel = ({ photos, videos }: { photos: number; videos: number }) =>
  [photos && `${photos} photo${photos > 1 ? 's' : ''}`, videos && `${videos} video${videos > 1 ? 's' : ''}`].filter(Boolean).join(' · ');
