import type { CollectionName } from '../types';

export interface CollectionStory {
  id: string;
  name: CollectionName;
  season: string;
  subtitle: string;
  description: string;
  image: string;
  filterQuery: string;
}

export const collections: CollectionStory[] = [
  {
    id: 'modern-essentials',
    name: 'Modern Essentials',
    season: 'Autumn / Winter 2026',
    subtitle: 'Foundational Wardrobe Architecture',
    description:
      'Weightless merino knits, double-faced wool layers, and crisp organic poplin cut for effortless daily rotation.',
    image: '/images/collections/modern-essentials.webp',
    filterQuery: 'Modern Essentials',
  },
  {
    id: 'the-tailoring-edit',
    name: 'The Tailoring Edit',
    season: 'Atelier Capsule',
    subtitle: 'Sharp Proportions & Fluid Drape',
    description:
      'Unstructured blazers, pleated virgin-wool trousers, and elongated overcoats tailored with quiet precision.',
    image: '/images/collections/tailoring-edit.webp',
    filterQuery: 'The Tailoring Edit',
  },
  {
    id: 'everyday-form',
    name: 'Everyday Form',
    season: 'Transitional Study',
    subtitle: 'Sculpted Ease in Motion',
    description:
      'Relaxed trenches, bias-cut dresses, and supple day bags designed around natural movement and neutral harmony.',
    image: '/images/collections/everyday-form.webp',
    filterQuery: 'Everyday Form',
  },
  {
    id: 'contemporary-classics',
    name: 'Contemporary Classics',
    season: 'Permanent Archive',
    subtitle: 'Refined Silhouettes Beyond Seasons',
    description:
      'Enduring house signatures crafted in combed cotton, brushed twill, and subtle tonal palettes.',
    image: '/images/collections/contemporary-classics.webp',
    filterQuery: 'Contemporary Classics',
  },
  {
    id: 'urban-expression',
    name: 'Urban Expression',
    season: 'Volume & Structure',
    subtitle: 'Architectural Luxury Streetwear',
    description:
      'Heavyweight 480gsm French terry, boxy drop-shoulder jersey, and articulated cargo forms with refined finishes.',
    image: '/images/collections/urban-expression.webp',
    filterQuery: 'Urban Expression',
  },
];
