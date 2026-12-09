export interface LookbookEntry {
  id: string;
  number: string;
  title: string;
  season: string;
  caption: string;
  story: string;
  image: string;
  featuredProductIds: string[];
  aspect: 'portrait' | 'wide';
}

export const lookbookEntries: LookbookEntry[] = [
  {
    id: 'stillness-edit',
    number: '01',
    title: 'THE STILLNESS EDIT',
    season: 'Autumn / Winter 2026',
    caption: 'Warm taupe wool overcoat, silk foulard, sunlit travertine colonnade.',
    story:
      'An exploration of quiet volume against classical limestone. Softly brushed double-faced wool creates movement without excess.',
    image: '/images/lookbook/look-01.webp',
    featuredProductIds: ['w-01', 'w-04', 'a-01'],
    aspect: 'portrait',
  },
  {
    id: 'form-and-function',
    number: '02',
    title: 'FORM AND FUNCTION',
    season: 'Architectural Tailoring',
    caption: 'Slate-grey belted trench over pleated charcoal virgin wool trousers.',
    story:
      'Designed around utilitarian poise, merging weather-resistant gabardine with tailoring traditions of Savile and Milan.',
    image: '/images/lookbook/look-02.webp',
    featuredProductIds: ['m-01', 'm-03', 'a-04'],
    aspect: 'portrait',
  },
  {
    id: 'modern-heritage',
    number: '03',
    title: 'MODERN HERITAGE',
    season: 'Atelier Study',
    caption: 'Tailored charcoal overcoat paired with ribbed ivory cashmere knitwear.',
    story:
      'Our signature seasonal dialogue between warmth and structure, captured inside the sunlit stone gallery.',
    image: '/images/hero/hero-editorial.webp',
    featuredProductIds: ['w-01', 'w-02', 'w-06'],
    aspect: 'wide',
  },
  {
    id: 'after-hours',
    number: '04',
    title: 'AFTER HOURS',
    season: 'Evening Monograph',
    caption: 'Obsidian bias-cut silk dress beneath an unstructured evening blazer.',
    story:
      'Shadow, sheen, and restraint. Liquid-drape silk meets sharp wool suiting for understated evening presence.',
    image: '/images/lookbook/look-03.webp',
    featuredProductIds: ['w-03', 'w-07', 'a-02'],
    aspect: 'portrait',
  },
  {
    id: 'autumn-journal',
    number: '05',
    title: 'THE AUTUMN JOURNAL',
    season: 'Streetwear Volume',
    caption: 'Heavyweight washed charcoal jersey and stone-grey articulated cargos.',
    story:
      'Brutalist concrete tones translate into refined off-duty uniforms crafted from custom-milled organic fleece.',
    image: '/images/collections/urban-expression.webp',
    featuredProductIds: ['s-01', 's-03', 's-07'],
    aspect: 'portrait',
  },
  {
    id: 'studied-proportions',
    number: '06',
    title: 'STUDIED PROPORTIONS',
    season: 'Dual Campaign',
    caption: 'Tonal charcoal suiting and crisp ivory knit layering in stone light.',
    story:
      'Two wardrobes united by a singular design philosophy: longevity, tactile comfort, and serene restraint.',
    image: '/images/collections/defined-by-details.webp',
    featuredProductIds: ['m-02', 'm-04', 'w-05'],
    aspect: 'wide',
  },
];
