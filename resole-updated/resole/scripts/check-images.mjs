// Usage: node scripts/check-images.mjs
// Reports, for every sneaker in src/data/imageMap.js, whether a verified photo is wired up
// and whether the file actually exists in public/images/products/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(root, 'src/data/imageMap.js'), 'utf8');
const ids = [...src.matchAll(/^\s*'([a-z0-9-]+-\d{3})': entry\(/gm)].map((m) => m[1]);
const verified = (id, n) => new RegExp(`'${id}'[\\s\\S]*?`).test(src) && src.includes(`/images/products/${id}-${n}.jpg`);
let missing = 0;
for (const id of ids) {
  const f1 = fs.existsSync(path.join(root, `public/images/products/${id}-1.jpg`));
  const f2 = fs.existsSync(path.join(root, `public/images/products/${id}-2.jpg`));
  const status = f1 ? 'FILE PRESENT (set verified:true after checking it)' : 'NEEDS PHOTO';
  if (!f1) missing++;
  console.log(`${id.padEnd(22)} main:${f1 ? 'yes' : 'NO '}  alt:${f2 ? 'yes' : 'no '}  → ${status}`);
}
console.log(`\n${ids.length - missing}/${ids.length} products have a main photo file.`);
process.exit(missing ? 1 : 0);
