import fs from 'node:fs';
import path from 'node:path';

const downloads = [
  // BADDIES (new)
  {
    id: 'samba-og-009-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Adidas_Samba_In_White_March_2024.jpg'
  },
  {
    id: 'gazelle-indoor-010-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Adidas_Gazelle_Indoor.jpg'
  },
  {
    id: 'asics-kayano-14-011-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Gel-Kayano_14_Artizia.jpg'
  },
  {
    id: 'spezial-navy-012-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Adidas_Spezial.jpg'
  },
  {
    id: 'air-max-97-013-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/6/62/Nike_Air_Max_97.jpg'
  },
  {
    id: 'puma-suede-014-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Puma_suede_red.jpg'
  },
  {
    id: 'nb-990v5-015-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/42/New_Balance_Women%27s_990_Running_Shoes.jpg'
  },

  // BROSKI (new)
  {
    id: 'aj3-retro-016-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Air_Jordan_III_White_Cement_Reimagined.jpg'
  },
  {
    id: 'nb-2002r-017-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/83/New_Balance_2002R.jpg'
  },
  {
    id: 'air-max-1-018-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Air_Max_One_%C2%AB_Big_Bubble_%C2%BB.jpg'
  },
  {
    id: 'travis-scott-dunk-019-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/Travis_Scott_Nike_Dunks_Shoes.jpg'
  },
  {
    id: 'aj11-retro-020-1',
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/ce/Air_Jordan_XI_%28cropped%29.jpg'
  }
];

const destDir = path.resolve('public/images/products');

async function download() {
  for (const item of downloads) {
    const destPath = path.join(destDir, `${item.id}.jpg`);
    console.log(`Downloading ${item.id} from ${item.url}...`);
    try {
      const res = await fetch(item.url, {
        headers: { 'User-Agent': 'ReSoleSneakerMarketplace/1.0 (https://resole.club; contact@resole.club)' }
      });
      if (!res.ok) {
        console.error(`Failed ${item.id}: status ${res.status}`);
        continue;
      }
      const buffer = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(destPath, buffer);
      console.log(`Saved ${destPath} (${Math.round(buffer.length / 1024)} KB)`);
    } catch (err) {
      console.error(`Error downloading ${item.id}:`, err.message);
    }
  }
}

download();
