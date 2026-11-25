async function listAM() {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch=AM+2017.30.1&gsrnamespace=6&gsrlimit=20&prop=imageinfo&iiprop=url|size`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'ReSoleSneakerMarketplace/1.0 (https://resole.club; contact@resole.club)' }
  });
  const data = await res.json();
  console.log(`=== Auckland Museum Sneaker Details ===`);
  for (const [id, p] of Object.entries(data.query?.pages || {})) {
    console.log(`- ${p.title} (${Math.round((p.imageinfo?.[0]?.size||0)/1024)} KB)`);
    console.log(`  ${p.imageinfo?.[0]?.url}`);
  }
}

listAM();
