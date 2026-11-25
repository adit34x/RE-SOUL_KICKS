// Query subcategories of Air Jordan
async function subcats(cat) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&list=categorymembers&cmtitle=${encodeURIComponent(cat)}&cmtype=subcat&cmlimit=50`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'ReSoleSneakerMarketplace/1.0 (https://resole.club; contact@resole.club)' }
  });
  const data = await res.json();
  console.log(`Subcategories of ${cat}:`);
  data.query?.categorymembers?.forEach(m => console.log(`- ${m.title}`));
}

subcats('Category:Air_Jordan');
