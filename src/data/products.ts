export interface Product {
  id: string;
  slug: string;
  passportId: string;
  name: string;
  category: string;
  collection: string;
  collectionSlug: string;
  price: number;
  currency: string;
  size: string;
  color: string;
  fit: string;
  sku: string;
  designer: string;
  description: string;
  story: string;
  material: string;
  weight: string;
  isLimitedEdition: boolean;
  isNewArrival: boolean;
  registeredDate: string;
  images: string[];
  careInstructions: { text: string; type: string }[];
  materialFeatures: { label: string; icon: string }[];
  tags: string[];
  relatedProductIds: string[];
}

export const products: Product[] = [
  {
    id: 'NLK-0001928',
    slug: 'signature-oversized-tee',
    passportId: 'NLK-0001928',
    name: 'Signature Oversized Tee',
    category: 'T-Shirts',
    collection: 'Autumn / Winter 2026',
    collectionSlug: 'heritage-2026',
    price: 3500,
    currency: 'KSh',
    size: 'M',
    color: 'Jet Black',
    fit: 'Oversized',
    sku: 'NLK-TS-BLK-M',
    designer: 'Nilotika Studio',
    description:
      'An expression of contemporary design, crafted with intention and created to become part of your story.',
    story:
      'Designed for movement, expression, and everyday confidence, this piece reflects Nilotika\u2019s approach to contemporary fashion \u2014 where design, identity, and craftsmanship meet. The Signature Oversized Tee is built to be worn with conviction, to age with character, and to carry meaning beyond its material.',
    material: '100% Premium Cotton',
    weight: '240 GSM Heavyweight Fabric',
    isLimitedEdition: false,
    isNewArrival: true,
    registeredDate: 'June 12, 2026',
    images: [
      '/images/products/denim-set.jpg',
      '/images/products/command-pants.jpg',
      '/images/products/command-pants.jpg',
      '/images/products/denim-set.jpg',
    ],
    careInstructions: [
      { text: 'Machine wash cold', type: 'wash' },
      { text: 'Wash with similar colors', type: 'wash' },
      { text: 'Do not bleach', type: 'bleach' },
      { text: 'Tumble dry low', type: 'dry' },
      { text: 'Iron on low if needed', type: 'iron' },
      { text: 'Do not iron on print', type: 'print' },
    ],
    materialFeatures: [
      { label: 'Premium Quality', icon: 'quality' },
      { label: 'Breathable', icon: 'breathable' },
      { label: 'Durable & Long Lasting', icon: 'durable' },
      { label: 'Soft Touch', icon: 'soft' },
    ],
    tags: ['Tees', 'Essentials', 'Oversized'],
    relatedProductIds: ['NLK-0001929', 'NLK-0001930', 'NLK-0001931', 'NLK-0001932'],
  },
  {
    id: 'NLK-0001929',
    slug: 'tailored-cargo-pants',
    passportId: 'NLK-0001929',
    name: 'Tailored Cargo Pants',
    category: 'Trousers',
    collection: 'Autumn / Winter 2026',
    collectionSlug: 'heritage-2026',
    price: 6200,
    currency: 'KSh',
    size: 'M',
    color: 'Charcoal',
    fit: 'Relaxed Tapered',
    sku: 'NLK-TR-CHR-M',
    designer: 'Nilotika Atelier',
    description:
      'Utility reimagined through an African design lens. Function as a form of self-expression.',
    story:
      'The Tailored Cargo draws from the practicality prized across East African working culture, reinterpreted through clean modern lines. Deep pockets, reinforced construction, and a silhouette that sits between precision and ease.',
    material: '70% Organic Cotton, 30% Linen',
    weight: '260 GSM Premium Weave',
    isLimitedEdition: false,
    isNewArrival: false,
    registeredDate: 'May 3, 2026',
    images: [
      '/images/products/command-pants.jpg',
      '/images/products/command-pants.jpg',
      '/images/products/command-pants.jpg',
    ],
    careInstructions: [
      { text: 'Machine wash cold', type: 'wash' },
      { text: 'Wash with similar colors', type: 'wash' },
      { text: 'Do not bleach', type: 'bleach' },
      { text: 'Tumble dry low', type: 'dry' },
      { text: 'Iron on medium heat', type: 'iron' },
    ],
    materialFeatures: [
      { label: 'Premium Quality', icon: 'quality' },
      { label: 'Breathable', icon: 'breathable' },
      { label: 'Durable & Long Lasting', icon: 'durable' },
      { label: 'Soft Touch', icon: 'soft' },
    ],
    tags: ['Cargo', 'Trousers', 'Utility'],
    relatedProductIds: ['NLK-0001928', 'NLK-0001930', 'NLK-0001931', 'NLK-0001932'],
  },
  {
    id: 'NLK-0001930',
    slug: 'classic-sweatpants',
    passportId: 'NLK-0001930',
    name: 'Classic Sweatpants',
    category: 'Bottoms',
    collection: 'Essentials',
    collectionSlug: 'essentials',
    price: 4800,
    currency: 'KSh',
    size: 'L',
    color: 'Off-Black',
    fit: 'Relaxed',
    sku: 'NLK-SW-BLK-L',
    designer: 'Nilotika Studio',
    description:
      'The daily essential. Comfort without compromise, worn from morning to midnight.',
    story:
      'Not every piece announces itself. Some pieces simply work \u2014 day after day, season after season. The Classic Sweatpant is Nilotika at its most essential: premium fabric, clean lines, and a fit that earns its keep.',
    material: '80% Cotton, 20% Polyester',
    weight: '280 GSM Fleece',
    isLimitedEdition: false,
    isNewArrival: false,
    registeredDate: 'March 20, 2026',
    images: [
      '/images/products/denim-set.jpg',
      '/images/products/command-pants.jpg',
    ],
    careInstructions: [
      { text: 'Machine wash cold', type: 'wash' },
      { text: 'Wash with similar colors', type: 'wash' },
      { text: 'Do not bleach', type: 'bleach' },
      { text: 'Tumble dry low', type: 'dry' },
      { text: 'Iron on low heat', type: 'iron' },
    ],
    materialFeatures: [
      { label: 'Premium Quality', icon: 'quality' },
      { label: 'Breathable', icon: 'breathable' },
      { label: 'Durable & Long Lasting', icon: 'durable' },
      { label: 'Soft Touch', icon: 'soft' },
    ],
    tags: ['Sweatpants', 'Essentials', 'Comfort'],
    relatedProductIds: ['NLK-0001928', 'NLK-0001929', 'NLK-0001931', 'NLK-0001932'],
  },
  {
    id: 'NLK-0001931',
    slug: 'heritage-draped-robe',
    passportId: 'NLK-0001931',
    name: 'Heritage Draped Robe',
    category: 'Outerwear',
    collection: 'Autumn / Winter 2026',
    collectionSlug: 'heritage-2026',
    price: 12500,
    currency: 'KSh',
    size: 'M / L',
    color: 'Midnight & Crimson',
    fit: 'Draped Oversized',
    sku: 'NLK-RB-MID-M',
    designer: 'Nilotika Atelier',
    description:
      'A statement piece shaped by Nilotic warrior tradition. Bold silhouette. Intentional draping. Built for presence.',
    story:
      'The Heritage Draped Robe draws from centuries of East African textile tradition \u2014 strong lines, purposeful fabric behaviour, and a silhouette that commands space without effort. This is Nilotika at its most architectural.',
    material: '60% Organic Cotton, 30% Linen, 10% Recycled Fibre',
    weight: '280 GSM Medium Weight',
    isLimitedEdition: true,
    isNewArrival: true,
    registeredDate: 'June 12, 2026',
    images: [
      '/images/products/denim-set.jpg',
      '/images/products/command-pants.jpg',
      '/images/products/command-pants.jpg',
    ],
    careInstructions: [
      { text: 'Hand wash cold', type: 'wash' },
      { text: 'Wash with like colors', type: 'wash' },
      { text: 'Do not bleach', type: 'bleach' },
      { text: 'Dry flat in shade', type: 'dry' },
      { text: 'Iron on low heat', type: 'iron' },
      { text: 'Do not dry clean', type: 'dryclean' },
    ],
    materialFeatures: [
      { label: 'Premium Quality', icon: 'quality' },
      { label: 'Breathable', icon: 'breathable' },
      { label: 'Durable & Long Lasting', icon: 'durable' },
      { label: 'Soft Touch', icon: 'soft' },
    ],
    tags: ['Robes', 'Heritage', 'Limited Edition'],
    relatedProductIds: ['NLK-0001928', 'NLK-0001929', 'NLK-0001930', 'NLK-0001932'],
  },
  {
    id: 'NLK-0001932',
    slug: 'signature-cap',
    passportId: 'NLK-0001932',
    name: 'Signature Cap',
    category: 'Accessories',
    collection: 'Accessories',
    collectionSlug: 'accessories',
    price: 2300,
    currency: 'KSh',
    size: 'One Size',
    color: 'Black / Natural',
    fit: 'Structured',
    sku: 'NLK-AC-CAP-OS',
    designer: 'Nilotika Studio',
    description:
      'The finishing piece. Minimal by design, deliberate in detail. Carries the Nilotika mark with quiet authority.',
    story:
      'A cap is the smallest statement and often the loudest. The Nilotika Signature Cap is designed to complete rather than compete \u2014 premium construction, minimal branding, and a form that sits right on any head.',
    material: '100% Cotton Twill',
    weight: 'Structured 6-Panel',
    isLimitedEdition: false,
    isNewArrival: false,
    registeredDate: 'February 14, 2026',
    images: [
      '/images/products/denim-set.jpg',
      '/images/products/command-pants.jpg',
    ],
    careInstructions: [
      { text: 'Spot clean only', type: 'wash' },
      { text: 'Do not machine wash', type: 'wash' },
      { text: 'Do not bleach', type: 'bleach' },
      { text: 'Reshape while damp', type: 'dry' },
    ],
    materialFeatures: [
      { label: 'Premium Quality', icon: 'quality' },
      { label: 'Breathable', icon: 'breathable' },
      { label: 'Durable & Long Lasting', icon: 'durable' },
      { label: 'Soft Touch', icon: 'soft' },
    ],
    tags: ['Caps', 'Accessories', 'Minimal'],
    relatedProductIds: ['NLK-0001928', 'NLK-0001929', 'NLK-0001930', 'NLK-0001931'],
  },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const getRelatedProducts = (ids: string[]) =>
  products.filter((p) => ids.includes(p.id));
