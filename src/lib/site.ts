import { getCollection } from 'astro:content';

export const CATEGORIES = {
  interior: 'Interior Design',
  exhibitions: 'Exhibitions & Events',
  architecture: 'Architecture',
  art: '3D Art & Games',
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

/** Build a link that works with the GitHub Pages base path. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** All visible projects, in the order set by `order:` in each file. */
export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => !data.hidden);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Split text on blank lines into paragraphs. */
export function paragraphs(text = ''): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
