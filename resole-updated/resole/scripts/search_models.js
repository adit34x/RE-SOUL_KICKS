const queries = [
  'New Balance 530',
  'New Balance 2002R',
  'New Balance 9060',
  'New Balance 990',
  'Salomon XT-6',
  'Salomon shoes',
  'Asics Gel Kayano',
  'Asics Gel Lyte',
  'Adidas Gazelle Bold',
  'Adidas Spezial',
  'Nike Dunk High',
  'Nike Air Max 97',
  'Nike Air Max 90',
  'Puma Suede',
  'Vans Old Skool'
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
