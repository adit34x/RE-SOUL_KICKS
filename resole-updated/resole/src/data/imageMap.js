// RE:SOLE — permanent product ⇄ image mapping.
//
// RULES:
//  • A photo is only ever used for the exact model it shows.
//  • `verified: true` is confirmed after inspecting that the photo matches the exact
//    model and colourway (and, for `secondary`, the exact same sneaker from another angle).
//  • Unverified entries fall back to a clearly labelled placeholder.
import { placeholderSneaker } from '../lib/art.js';

const file = (id, n) => `/images/products/${id}-${n}.jpg`;

export const SNEAKER_IMAGE_MAP = {
  // ── BADDIES COLLECTION (10 Listings) ───────────────────────────
  'dunk-low-panda-002': {
    model: 'Nike Dunk Low Retro "Panda"',
    primary: { src: file('dunk-low-panda-002', 1), verified: true },
    secondary: { src: file('dunk-low-panda-002', 2), verified: true },
  },
  'af1-low-006': {
    model: 'Nike Air Force 1 \'07 "Triple White"',
    primary: { src: file('af1-low-006', 1), verified: true },
    secondary: { src: file('af1-low-006', 2), verified: true },
  },
  'converse-hi-008': {
    model: 'Converse Chuck Taylor All Star High "Black Canvas"',
    primary: { src: file('converse-hi-008', 1), verified: true },
    secondary: { src: file('converse-hi-008', 2), verified: true },
  },
  'samba-og-009': {
    model: 'Adidas Samba OG "Cloud White / Core Black"',
    primary: { src: file('samba-og-009', 1), verified: true },
    secondary: null,
  },
  'gazelle-indoor-010': {
    model: 'Adidas Gazelle Indoor "Collegiate Green / Gum"',
    primary: { src: file('gazelle-indoor-010', 1), verified: true },
    secondary: null,
  },
  'asics-kayano-14-011': {
    model: 'Asics GEL-Kayano 14 "Cream / Silver"',
    primary: { src: file('asics-kayano-14-011', 1), verified: true },
    secondary: null,
  },
  'spezial-navy-012': {
    model: 'Adidas Handball Spezial "Collegiate Navy / Sky"',
    primary: { src: file('spezial-navy-012', 1), verified: true },
    secondary: null,
  },
  'air-max-97-013': {
    model: 'Nike Air Max 97 "Silver Bullet"',
    primary: { src: file('air-max-97-013', 1), verified: true },
    secondary: null,
  },
  'puma-suede-014': {
    model: 'Puma Suede Classic "High Risk Red / White"',
    primary: { src: file('puma-suede-014', 1), verified: true },
    secondary: null,
  },
  'nb-990v5-015': {
    model: 'New Balance 990v5 "Grey"',
    primary: { src: file('nb-990v5-015', 1), verified: true },
    secondary: null,
  },

  // ── BROSKI COLLECTION (10 Listings) ────────────────────────────
  'aj1-retro-high-001': {
    model: 'Air Jordan 1 Retro High OG "Chicago Lost & Found"',
    primary: { src: file('aj1-retro-high-001', 1), verified: true },
    secondary: null,
  },
  'nb-550-003': {
    model: 'New Balance 550 "White Grey"',
    primary: { src: file('nb-550-003', 1), verified: true },
    secondary: { src: file('nb-550-003', 2), verified: true },
  },
  'forum-low-004': {
    model: 'Adidas Forum Low "Cloud White / Royal Blue"',
    primary: { src: file('forum-low-004', 1), verified: true },
    secondary: null,
  },
  'aj4-retro-005': {
    model: 'Air Jordan 4 Retro "White Cement"',
    primary: { src: file('aj4-retro-005', 1), verified: true },
    secondary: { src: file('aj4-retro-005', 2), verified: true },
  },
  'yeezy-350-007': {
    model: 'Adidas Yeezy Boost 350 V2 "Onyx"',
    primary: { src: file('yeezy-350-007', 1), verified: true },
    secondary: { src: file('yeezy-350-007', 2), verified: true },
  },
  'aj3-retro-016': {
    model: 'Air Jordan 3 Retro "White Cement Reimagined"',
    primary: { src: file('aj3-retro-016', 1), verified: true },
    secondary: null,
  },
  'nb-2002r-017': {
    model: 'New Balance 2002R "Protection Pack Rain Cloud"',
    primary: { src: file('nb-2002r-017', 1), verified: true },
    secondary: null,
  },
  'air-max-1-018': {
    model: 'Nike Air Max 1 \'86 OG "Big Bubble Sport Red"',
    primary: { src: file('air-max-1-018', 1), verified: true },
    secondary: null,
  },
  'travis-scott-dunk-019': {
    model: 'Nike SB Dunk Low "Travis Scott"',
    primary: { src: file('travis-scott-dunk-019', 1), verified: true },
    secondary: null,
  },
  'aj11-retro-020': {
    model: 'Air Jordan 11 Retro "Bred"',
    primary: { src: file('aj11-retro-020', 1), verified: true },
    secondary: null,
  },
};

// Care Lab: photorealistic commercial product photography
export const CARE_IMAGE_MAP = {
  'care-foamo-001': '/images/care/care-foamo-001.jpg',
  'care-brushy-002': '/images/care/care-brushy-002.jpg',
  'care-wipe-003': '/images/care/care-wipe-003.jpg',
  'care-kit-004': '/images/care/care-kit-004.jpg',
};

/**
 * Returns the images array for a sneaker.
 * [verified primary, verified secondary?] or [placeholder].
 */
export function resolveSneakerImages(product) {
  const m = SNEAKER_IMAGE_MAP[product.id];
  if (m?.primary?.verified) {
    const imgs = [m.primary.src];
    if (m.secondary?.verified) imgs.push(m.secondary.src);
    return imgs;
  }
  return [placeholderSneaker({ name: product.name, brand: product.brand, category: product.category })];
}
