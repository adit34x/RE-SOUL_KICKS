// Search Wikimedia Commons categories for sneakers
const categories = [
  'Category:Air_Jordan',
  'Category:Nike_Air_Force',
  'Category:Nike_Air_Max',
  'Category:Nike_Dunk',
  'Category:Adidas_shoes',
  'Category:New_Balance_shoes',
  'Category:Converse_shoes',
  'Category:Asics_shoes',
  'Category:Sneakers'
];

async function listCategory(cat) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=categorymembers&gcmtitle=${encodeURIComponent(cat)}&gcmnamespace=6&gcmlimit=30&prop=imageinfo&iiprop=url|size`;
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'ReSoleSneakerMarketplace/1.0 (https://resole.club; contact@resole.club)' }
    });
    const data = await res.json();
    console.log(`\n=== ${cat} ===`);
    if (data.query && data.query.pages) {
      for (const [id, page] of Object.entries(data.query.pages)) {
        const info = page.imageinfo?.[0];
        console.log(`- ${page.title} (${Math.round((info?.size||0)/1024)} KB)`);
        console.log(`  ${info?.url}`);
      }
    }
  } catch (err) {
    console.error(err);
  }
}

async function run() {
  for (const c of categories) {
    await listCategory(c);
  }
}

run();
