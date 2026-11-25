const files = [
  'File:Shoes, leather tennis (pair) (AM 2017.30.1-2).jpg',
  'File:Shoes, leather tennis (pair) (AM 2017.30.1-12).jpg',
  'File:Shoes, leather tennis (pair) (AM 2017.30.1-16).jpg',
  'File:Adidas Originals (47084318282).jpg',
  'File:Red leather oxford shoes by Eugene Pik (2021) 05.jpg'
];

async function check() {
  for (const f of files) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent(f)}&prop=imageinfo&iiprop=url|size|extmetadata`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'ReSoleSneakerMarketplace/1.0 (https://resole.club; contact@resole.club)' }
    });
    const data = await res.json();
    for (const [id, p] of Object.entries(data.query?.pages || {})) {
      console.log(`\n=== ${p.title} ===`);
      console.log(`URL: ${p.imageinfo?.[0]?.url}`);
      console.log(`Description: ${p.imageinfo?.[0]?.extmetadata?.ImageDescription?.value}`);
    }
  }
}

check();
