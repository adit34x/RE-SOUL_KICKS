// Search for high-res macro photos of sneaker stitching and uppers
const queries = [
  'sneaker leather detail',
  'shoe stitching close up',
  'leather shoe close up',
  'sneaker close up',
  'shoe upper macro',
  'leather texture shoe',
  'shoe maker stitching'
];

async function run() {
  for (const q of queries) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrnamespace=6&gsrlimit=3&prop=imageinfo&iiprop=url|size`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'ReSoleSneakerMarketplace/1.0 (https://resole.club; contact@resole.club)' }
    });
    const data = await res.json();
    console.log(`\n=== "${q}" ===`);
    for (const [id, p] of Object.entries(data.query?.pages || {})) {
      console.log(`- ${p.title} (${Math.round((p.imageinfo?.[0]?.size||0)/1024)} KB)`);
      console.log(`  ${p.imageinfo?.[0]?.url}`);
    }
  }
}

run();
