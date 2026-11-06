import type { ColorScheme } from '@apexrn/ui';

// Product shots are flat colour blocks drawn from theme roles, so the catalogue
// follows light/dark and preset changes with no image assets.
export type Swatch = 'primary' | 'secondary' | 'accent' | 'foreground' | 'muted';

export const SWATCH: Record<Swatch, { fill: keyof ColorScheme; ink: keyof ColorScheme }> = {
  primary: { fill: 'primary', ink: 'primaryForeground' },
  secondary: { fill: 'secondary', ink: 'secondaryForeground' },
  accent: { fill: 'accent', ink: 'accentForeground' },
  foreground: { fill: 'foreground', ink: 'background' },
  muted: { fill: 'muted', ink: 'foreground' },
};

export interface Colourway {
  id: string;
  name: string;
  swatch: Swatch;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  /** Price in cents. */
  price: number;
  blurb: string;
  sizes: string[];
  colourways: Colourway[];
  tag?: 'New' | 'Low stock';
}

export const CATEGORIES = ['All', 'Outerwear', 'Knitwear', 'Tops', 'Denim', 'Footwear', 'Bags'] as const;
export type Category = Exclude<(typeof CATEGORIES)[number], 'All'>;

const APPAREL = ['XS', 'S', 'M', 'L', 'XL'];

export const PRODUCTS: Product[] = [
  {
    id: 'field-jacket',
    name: 'Waxed Field Jacket',
    category: 'Outerwear',
    price: 28500,
    blurb: 'Eight-ounce waxed cotton, corduroy collar, two bellows pockets. Re-wax once a season and it outlasts you.',
    sizes: APPAREL,
    colourways: [
      { id: 'olive', name: 'Olive', swatch: 'accent' },
      { id: 'black', name: 'Black', swatch: 'foreground' },
    ],
    tag: 'New',
  },
  {
    id: 'chore-coat',
    name: 'Duck Canvas Chore Coat',
    category: 'Outerwear',
    price: 19800,
    blurb: 'Twelve-ounce duck canvas with triple-stitched seams and a blanket-lined body for cold mornings.',
    sizes: APPAREL,
    colourways: [
      { id: 'brick', name: 'Brick', swatch: 'primary' },
      { id: 'ink', name: 'Ink', swatch: 'secondary' },
    ],
  },
  {
    id: 'merino-crew',
    name: 'Merino Crew Sweater',
    category: 'Knitwear',
    price: 14000,
    blurb: 'Fine-gauge extra-fine merino, knitted in Portugal. Warm without bulk under a jacket.',
    sizes: APPAREL,
    colourways: [
      { id: 'navy', name: 'Navy', swatch: 'secondary' },
      { id: 'oat', name: 'Oat', swatch: 'muted' },
      { id: 'mustard', name: 'Mustard', swatch: 'accent' },
    ],
  },
  {
    id: 'pocket-tee',
    name: 'Heavyweight Pocket Tee',
    category: 'Tops',
    price: 4200,
    blurb: '300gsm loopwheel cotton that holds its shape wash after wash. Boxy fit, dropped shoulder.',
    sizes: APPAREL,
    colourways: [
      { id: 'white', name: 'White', swatch: 'muted' },
      { id: 'black', name: 'Black', swatch: 'foreground' },
      { id: 'red', name: 'Signal Red', swatch: 'primary' },
    ],
  },
  {
    id: 'oxford-shirt',
    name: 'Oxford Button-Down',
    category: 'Tops',
    price: 8900,
    blurb: 'Washed oxford cloth with an unlined collar roll and a single chest pocket.',
    sizes: APPAREL,
    colourways: [
      { id: 'blue', name: 'Blue', swatch: 'secondary' },
      { id: 'white', name: 'White', swatch: 'muted' },
    ],
    tag: 'Low stock',
  },
  {
    id: 'selvedge-denim',
    name: 'Selvedge Denim 14oz',
    category: 'Denim',
    price: 17500,
    blurb: 'Raw Japanese selvedge, straight taper, button fly. Unwashed, so it fades to the way you move.',
    sizes: ['28', '30', '32', '34', '36'],
    colourways: [
      { id: 'indigo', name: 'Raw Indigo', swatch: 'secondary' },
      { id: 'black', name: 'Black/Black', swatch: 'foreground' },
    ],
  },
  {
    id: 'work-boot',
    name: 'Leather Work Boot',
    category: 'Footwear',
    price: 32000,
    blurb: 'Goodyear-welted full-grain leather on a Vibram lug sole. Resoleable for a decade of wear.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    colourways: [
      { id: 'tan', name: 'Tan', swatch: 'accent' },
      { id: 'black', name: 'Black', swatch: 'foreground' },
    ],
    tag: 'New',
  },
  {
    id: 'canvas-tote',
    name: 'Canvas Tote No. 3',
    category: 'Bags',
    price: 6500,
    blurb: 'Eighteen-ounce canvas with leather handles and an inside zip pocket. Fits a laptop and lunch.',
    sizes: ['One size'],
    colourways: [
      { id: 'natural', name: 'Natural', swatch: 'muted' },
      { id: 'red', name: 'Signal Red', swatch: 'primary' },
    ],
  },
];

export function findProduct(id: string): Product {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) throw new Error(`Unknown product ${id}`);
  return product;
}

export interface CartLine {
  key: string;
  productId: string;
  size: string;
  colourId: string;
  qty: number;
}

export interface ShippingOption {
  id: string;
  label: string;
  price: number;
}

export const SHIPPING: ShippingOption[] = [
  { id: 'standard', label: 'Standard, 4 to 6 working days', price: 600 },
  { id: 'express', label: 'Express, 2 working days', price: 1800 },
  { id: 'next-day', label: 'Next day, order before 2pm', price: 2800 },
];

/** Standard shipping is free above this subtotal, in cents. */
export const FREE_SHIPPING_FROM = 15000;

export function money(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function lineTotal(line: CartLine): number {
  return findProduct(line.productId).price * line.qty;
}

export function subtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + lineTotal(line), 0);
}

export function colourOf(product: Product, colourId: string): Colourway {
  return product.colourways.find((c) => c.id === colourId) ?? product.colourways[0];
}
