// Search Wikimedia Commons for high-res sneaker photography
const queries = [
  { id: 'samba-og-009', q: 'Adidas Samba' },
  { id: 'nb-530-010', q: 'New Balance 530' },
  { id: 'gazelle-bold-011', q: 'Adidas Gazelle' },
  { id: 'asics-gel-kayano-012', q: 'Asics GEL' },
  { id: 'dunk-high-pink-013', q: 'Nike Dunk High' },
  { id: 'salomon-xt6-014', q: 'Salomon XT-6' },
  { id: 'nb-9060-015', q: 'New Balance sneaker' },
  { id: 'aj3-retro-016', q: 'Air Jordan 3' },
  { id: 'nb-2002r-017', q: 'New Balance 2002' },
  { id: 'air-max-1-018', q: 'Nike Air Max 1' },
  { id: 'travis-scott-dunk-019', q: 'Nike Dunk Travis Scott' },
  { id: 'aj11-retro-020', q: 'Air Jordan 11' },
];

async function search() {
  for (const item of queries) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch=${encodeURIComponent(item.q)}&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url|size`;
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'ReSoleSneakerMarketplace/1.0 (https://resole.club; contact@resole.club)' }
      });
      const data = await res.json();
      console.log(`\n=== ${item.id} (${item.q}) ===`);
      if (data.query && data.query.pages) {
        for (const [pageId, page] of Object.entries(data.query.pages)) {
          const info = page.imageinfo?.[0];
          console.log(`- [${page.title}] ${info?.width}x${info?.height} (${Math.round((info?.size||0)/1024)} KB)`);
          console.log(`  URL: ${info?.url}`);
        }
      } else {
        console.log('No pages found');
      }
    } catch (err) {
      console.error(`Error querying ${item.q}:`, err.message);
    }
  }
}

search();
