const queries = [
  'sneaker sole',
  'sneaker outsole',
  'shoe sole tread',
  'sneaker stitching',
  'sneaker upper',
  'sneaker dirty clean',
  'sneaker cleaning'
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
