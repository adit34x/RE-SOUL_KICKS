import { sneakers, careProducts } from '../src/data/products.js';
import { SNEAKER_IMAGE_MAP } from '../src/data/imageMap.js';

console.log('Total sneakers:', sneakers.length);
console.log('Total care products:', careProducts.length);

const baddies = sneakers.filter(s => s.tags?.includes('baddies'));
const broski = sneakers.filter(s => s.tags?.includes('broski'));

console.log('Baddies sneakers count:', baddies.length);
console.log('Broski sneakers count:', broski.length);

// Check duplicates between collections
const baddiesIds = new Set(baddies.map(s => s.id));
const duplicates = broski.filter(s => baddiesIds.has(s.id));
console.log('Duplicates between collections:', duplicates.length);

// Verify images exist for every sneaker
let missingImages = 0;
for (const s of sneakers) {
  if (!s.images || s.images.length === 0 || s.images[0].includes('placeholder')) {
    console.error(`Sneaker ${s.id} is missing verified image!`);
    missingImages++;
  }
}
console.log('Missing images count:', missingImages);
