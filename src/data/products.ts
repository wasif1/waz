// Edit this file to change the products shown on the site.
// `hue` drives the accent glow on each card (0–360).
export type Product = {
  name: string;
  category: 'Hardware' | 'Software' | 'Services';
  tagline: string;
  description: string;
  price: string;
  tag?: string;
  hue: number;
};

export const products: Product[] = [
  {
    name: 'WAS Core',
    category: 'Hardware',
    tagline: 'The foundation of everything.',
    description: 'Our flagship device. Precision-built, endlessly reliable, designed to disappear into your workflow.',
    price: '$499',
    tag: 'Flagship',
    hue: 210,
  },
  {
    name: 'WAS Edge',
    category: 'Hardware',
    tagline: 'Power at the perimeter.',
    description: 'Compact, rugged and fast. Takes the Core experience anywhere you need it.',
    price: '$299',
    hue: 160,
  },
  {
    name: 'WAS Studio',
    category: 'Software',
    tagline: 'Create without limits.',
    description: 'A clean, fast creative suite that syncs across every WAS device you own.',
    price: '$12/mo',
    tag: 'New',
    hue: 280,
  },
  {
    name: 'WAS Cloud',
    category: 'Software',
    tagline: 'Your data, everywhere.',
    description: 'Encrypted storage and sync with zero setup. Always there when you need it.',
    price: '$6/mo',
    hue: 190,
  },
  {
    name: 'WAS Care',
    category: 'Services',
    tagline: 'Support that shows up.',
    description: 'Priority support, extended warranty and fast replacements for every product.',
    price: '$9/mo',
    hue: 30,
  },
  {
    name: 'WAS Pro Setup',
    category: 'Services',
    tagline: 'Done for you, done right.',
    description: 'Our specialists configure, migrate and tune your setup so you can start on day one.',
    price: 'From $149',
    hue: 340,
  },
];
