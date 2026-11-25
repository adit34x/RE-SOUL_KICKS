async function listCatFiles(cat) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=categorymembers&gcmtitle=${encodeURIComponent(cat)}&gcmnamespace=6&gcmlimit=50&prop=imageinfo&iiprop=url|size`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'ReSoleSneakerMarketplace/1.0 (https://resole.club; contact@resole.club)' }
  });
  const data = await res.json();
  console.log(`\n=== ${cat} ===`);
  for (const [id, p] of Object.entries(data.query?.pages || {})) {
    console.log(`- ${p.title} (${Math.round((p.imageinfo?.[0]?.size||0)/1024)} KB)`);
    console.log(`  ${p.imageinfo?.[0]?.url}`);
  }
}

async function run() {
  await listCatFiles('Category:Air Jordan 3');
  await listCatFiles('Category:Air Jordan 11');
}

run();
