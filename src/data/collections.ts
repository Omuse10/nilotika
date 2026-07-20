export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  coverImage: string;
  images: string[];
  season: string;
  year: number;
  productCount: number;
}

export const collections: Collection[] = [
  {
    slug: 'heritage-2026',
    name: 'Heritage 2026',
    tagline: 'Where Origin Meets Edge.',
    description:
      'The Heritage 2026 collection draws from the visual languages of Nilotic communities — bold silhouettes, purposeful draping, and materials that age with dignity. Every piece is a dialogue between ancestral design and contemporary expression.',
    coverImage:
      '/images/products/denim-set.jpg',
    images: [
      '/images/products/denim-set.jpg',
      '/images/products/command-pants.jpg',
      '/images/products/command-pants.jpg',
    ],
    season: 'SS',
    year: 2026,
    productCount: 3,
  },
  {
    slug: 'essentials',
    name: 'Essentials',
    tagline: 'The Quiet Luxury of Simplicity.',
    description:
      'Essentials strips fashion back to its foundations — premium materials, considered cuts, and pieces that outlast trends. Designed to be worn daily, for years.',
    coverImage:
      '/images/products/denim-set.jpg',
    images: [
      '/images/products/denim-set.jpg',
      '/images/products/command-pants.jpg',
    ],
    season: 'Year Round',
    year: 2026,
    productCount: 1,
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    tagline: 'Craft in Every Detail.',
    description:
      'Each Nilotika accessory is conceived as a complete object — not an afterthought. Handmade where possible, always intentional.',
    coverImage:
      '/images/products/denim-set.jpg',
    images: [
      '/images/products/denim-set.jpg',
    ],
    season: 'Year Round',
    year: 2026,
    productCount: 1,
  },
];
