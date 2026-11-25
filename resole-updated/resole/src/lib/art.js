// RE:SOLE — original SVG artwork, generated as data URIs.
//
// Why this exists: product photography must never be guessed. Anything that is
// not a verified photo of the exact listed pair is rendered as an ORIGINAL,
// clearly labelled illustration/placeholder from here instead of a misleading
// stock image. Because everything is a plain data-URI string, it works in any
// existing <img src> without component changes.

const C = {
  obsidian: '#0A0A0A',
  charcoal: '#141414',
  dark: '#1A1A1A',
  mid: '#3D3D3D',
  silver: '#C0C0C0',
  chrome: '#F2F2F2',
  acid: '#CDFF00',
  cherry: '#FF2D78',
  electric: '#0088FF',
};

const TONES = { acid: C.acid, cherry: C.cherry, electric: C.electric };
const FONT = "'Space Grotesk','Inter','Helvetica Neue',Arial,sans-serif";
const MONO = "'JetBrains Mono','Courier New',monospace";

const esc = (t = '') =>
  String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const svgUri = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}`;

const wrap = (text, max = 20) => {
  const words = String(text).split(' ');
  const lines = [];
  let cur = '';
  words.forEach((w) => {
    if ((cur + ' ' + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  });
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
};

const defs = (tone = 'acid') => `
  <defs>
    <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#C9C9C9"/><stop offset="1" stop-color="#7C7C7C"/>
    </linearGradient>
    <linearGradient id="upper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2E2E2E"/><stop offset="1" stop-color="#121212"/>
    </linearGradient>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1B1B1B"/><stop offset="1" stop-color="#0A0A0A"/>
    </linearGradient>
    <radialGradient id="glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="${TONES[tone] || C.acid}" stop-opacity=".38"/>
      <stop offset="1" stop-color="${TONES[tone] || C.acid}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bristle" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.acid}"/><stop offset="1" stop-color="#8FB300"/>
    </linearGradient>
  </defs>`;

// ── Sneaker silhouette (generic, brand-neutral) ─────────────────────────────
const UPPER_LOW =
  'M44 92 C60 84 92 88 112 104 C132 92 150 78 168 76 L196 98 C230 112 270 128 316 142 C352 152 376 166 380 190 L30 190 C26 150 30 110 44 92 Z';
const UPPER_HIGH =
  'M44 30 C70 22 112 26 136 46 L150 70 L176 84 C206 108 256 128 316 142 C352 152 376 166 380 190 L30 190 C24 130 26 70 44 30 Z';
const SOLE =
  'M26 190 L382 190 L382 204 C382 222 366 232 346 232 L66 232 C42 232 26 220 26 204 Z';

const laceTicks = [190, 214, 238, 262, 286]
  .map((x) => `M${x} ${(90 + (x - 176) * 0.387).toFixed(1)} l-8 18`)
  .join(' ');

const shoe = (kind = 'low', { x = 0, y = 0, s = 1, rot = 0, tone = 'acid', dirty = false } = {}) => {
  const accent = TONES[tone] || C.acid;
  const upper = kind === 'high' ? UPPER_HIGH : UPPER_LOW;
  const grime = dirty
    ? `<g fill="#6b5a3e" opacity=".55">
        <circle cx="110" cy="150" r="9"/><circle cx="150" cy="170" r="12"/><circle cx="220" cy="150" r="8"/>
        <circle cx="290" cy="165" r="11"/><circle cx="330" cy="172" r="7"/><circle cx="80" cy="175" r="8"/>
        <circle cx="250" cy="178" r="6"/><circle cx="185" cy="132" r="6"/></g>`
    : '';
  return `<g transform="translate(${x} ${y}) rotate(${rot} 200 130) scale(${s})">
    <path d="${SOLE}" fill="url(#chrome)" opacity="${dirty ? 0.7 : 1}"/>
    <path d="M30 206 L378 206" stroke="${accent}" stroke-width="5" stroke-linecap="round" opacity="${dirty ? 0.4 : 1}"/>
    <path d="${upper}" fill="url(#upper)" stroke="url(#chrome)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M300 140 C330 142 372 160 380 190" fill="none" stroke="${C.silver}" stroke-width="2" opacity=".7"/>
    <path d="M32 150 C44 140 60 138 72 150 L72 190 L30 190 Z" fill="${accent}" opacity=".9"/>
    <path d="${laceTicks}" stroke="${C.chrome}" stroke-width="4" stroke-linecap="round" fill="none"/>
    ${grime}
  </g>`;
};

// ── 1. Neutral sneaker placeholder (unverified product photo) ───────────────
export const placeholderSneaker = ({ name = 'Sneaker', brand = '', category = 'low-top' } = {}) => {
  const kind = category === 'high-top' || category === 'mid-top' ? 'high' : 'low';
  const lines = wrap(name, 22);
  const text = lines
    .map((l, i) => `<text x="300" y="${470 + i * 34}" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="28" fill="${C.chrome}">${esc(l)}</text>`)
    .join('');
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
    ${defs('acid')}
    <rect width="600" height="600" fill="url(#bg)"/>
    <circle cx="300" cy="270" r="250" fill="url(#glow)"/>
    <rect x="20" y="20" width="560" height="560" rx="22" fill="none" stroke="${C.mid}" stroke-width="2" stroke-dasharray="6 8"/>
    <text x="44" y="62" font-family="${MONO}" font-size="16" fill="${C.silver}" letter-spacing="3">${esc(String(brand).toUpperCase())}</text>
    ${shoe(kind, { x: 70, y: 120, s: 1.15 })}
    ${text}
    <rect x="150" y="${470 + lines.length * 34 - 4}" width="300" height="30" rx="15" fill="none" stroke="${C.acid}" stroke-width="1.5"/>
    <text x="300" y="${470 + lines.length * 34 + 16}" text-anchor="middle" font-family="${MONO}" font-size="13" fill="${C.acid}" letter-spacing="2">PHOTO PENDING VERIFICATION</text>
  </svg>`);
};

// ── 2. Care Lab product illustrations ───────────────────────────────────────
const bottle = ({ x = 0, y = 0, s = 1 } = {}) => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-22" y="-150" width="44" height="22" rx="6" fill="url(#chrome)"/>
  <path d="M-8 -128 L-8 -108 L8 -108 L8 -128 Z" fill="${C.silver}"/>
  <path d="M-22 -150 L-60 -156 L-60 -140 L-22 -138 Z" fill="url(#chrome)"/>
  <path d="M-34 -108 L34 -108 L34 -92 C68 -80 78 -60 78 -40 L78 118 C78 134 66 144 50 144 L-50 144 C-66 144 -78 134 -78 118 L-78 -40 C-78 -60 -68 -80 -34 -92 Z" fill="url(#upper)" stroke="url(#chrome)" stroke-width="4"/>
  <rect x="-60" y="-20" width="120" height="110" rx="10" fill="${C.acid}"/>
  <text x="0" y="28" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="26" fill="${C.obsidian}">FOAMO</text>
  <text x="0" y="52" text-anchor="middle" font-family="${MONO}" font-size="9" fill="${C.obsidian}" letter-spacing="1">CLEANING SOLUTION</text>
  <text x="0" y="74" text-anchor="middle" font-family="${MONO}" font-size="9" fill="${C.obsidian}">200 ML</text>
</g>`;

const foam = ({ x = 0, y = 0 } = {}) => `<g transform="translate(${x} ${y})" fill="${C.chrome}" opacity=".9">
  <circle cx="-30" cy="0" r="16"/><circle cx="-4" cy="-14" r="20"/><circle cx="26" cy="-2" r="15"/>
  <circle cx="48" cy="-18" r="9"/><circle cx="-52" cy="-14" r="8"/><circle cx="10" cy="-36" r="9"/></g>`;

const brush = ({ x = 0, y = 0, s = 1, rot = 0 } = {}) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <rect x="-170" y="-18" width="210" height="36" rx="18" fill="url(#chrome)"/>
  <rect x="-150" y="-6" width="150" height="4" rx="2" fill="${C.mid}" opacity=".5"/>
  <rect x="30" y="-46" width="110" height="92" rx="14" fill="${C.dark}" stroke="url(#chrome)" stroke-width="4"/>
  ${Array.from({ length: 7 }, (_, i) => `<rect x="${42 + i * 14}" y="-40" width="6" height="80" rx="3" fill="url(#bristle)"/>`).join('')}
</g>`;

const cloth = ({ x = 0, y = 0, s = 1, rot = 0, fill = 'url(#chrome)' } = {}) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <rect x="-100" y="-100" width="200" height="200" rx="14" fill="${fill}" stroke="${C.mid}" stroke-width="3"/>
  <rect x="-88" y="-88" width="176" height="176" rx="8" fill="none" stroke="${C.obsidian}" stroke-width="2" stroke-dasharray="7 6" opacity=".55"/>
  <path d="M-60 -20 C-30 -40 -10 0 20 -20 S60 -10 60 -10 M-60 20 C-30 0 -10 40 20 20 S60 30 60 30" fill="none" stroke="${C.obsidian}" stroke-width="2" opacity=".25"/>
</g>`;

const careFrame = (inner, label) => svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
  ${defs('acid')}
  <rect width="600" height="600" fill="url(#bg)"/>
  <circle cx="300" cy="300" r="260" fill="url(#glow)"/>
  <ellipse cx="300" cy="500" rx="190" ry="20" fill="#000" opacity=".5"/>
  ${inner}
  <text x="300" y="568" text-anchor="middle" font-family="${MONO}" font-size="13" fill="${C.silver}" letter-spacing="2">${esc(label)}</text>
</svg>`);

export const careArt = {
  foamo: careFrame(`${bottle({ x: 300, y: 330, s: 1.55 })}${foam({ x: 300, y: 60 })}`, 'PRODUCT ILLUSTRATION'),
  brush: careFrame(`${brush({ x: 260, y: 300, s: 1.45, rot: -18 })}`, 'PRODUCT ILLUSTRATION'),
  cloth: careFrame(
    `${cloth({ x: 280, y: 330, s: 1.05, rot: -9, fill: C.silver })}${cloth({ x: 300, y: 300, s: 1.05, rot: 3, fill: '#8d8d8d' })}${cloth({ x: 320, y: 270, s: 1.05, rot: 12 })}`,
    'PRODUCT ILLUSTRATION · PACK OF 3'
  ),
  kit: careFrame(
    `<rect x="60" y="150" width="480" height="320" rx="30" fill="${C.dark}" stroke="url(#chrome)" stroke-width="6"/>
     <rect x="60" y="150" width="480" height="62" rx="30" fill="${C.acid}"/>
     <text x="300" y="192" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="26" fill="${C.obsidian}" letter-spacing="3">RE:SOLE CARE KIT</text>
     <rect x="90" y="240" width="150" height="210" rx="14" fill="${C.charcoal}" stroke="${C.mid}" stroke-width="2"/>
     <rect x="258" y="240" width="250" height="100" rx="14" fill="${C.charcoal}" stroke="${C.mid}" stroke-width="2"/>
     <rect x="258" y="350" width="250" height="100" rx="14" fill="${C.charcoal}" stroke="${C.mid}" stroke-width="2"/>
     ${bottle({ x: 165, y: 400, s: 0.62 })}
     ${brush({ x: 340, y: 292, s: 0.5, rot: 0 })}
     ${cloth({ x: 330, y: 400, s: 0.36, rot: -6, fill: C.silver })}${cloth({ x: 400, y: 400, s: 0.36, rot: 5 })}`,
    'KIT ILLUSTRATION · FOAMO + BRUSH + CLOTHS'
  ),
};

// ── 3. Editorial artwork (collections, hero, process) ───────────────────────
const editorialFrame = (inner, tone, w = 800, h = 600) => svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">
  ${defs(tone)}
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <circle cx="${w * 0.55}" cy="${h * 0.5}" r="${h * 0.62}" fill="url(#glow)"/>
  ${inner}
</svg>`);

export const editorialArt = {
  // Large hero sneaker (transparent background so it floats on the page)
  hero: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 280">${defs('acid')}${shoe('low', { x: 10, y: 12, s: 1.02, tone: 'acid' })}</svg>`),
};

editorialArt.baddies = editorialFrame(
  `<rect x="480" y="-40" width="260" height="720" fill="${C.cherry}" opacity=".16" transform="rotate(14 600 300)"/>
   <circle cx="610" cy="140" r="86" fill="none" stroke="${C.cherry}" stroke-width="3" opacity=".7"/>
   <circle cx="610" cy="140" r="52" fill="${C.cherry}" opacity=".25"/>
   ${shoe('low', { x: 70, y: 150, s: 1.6, rot: -8, tone: 'cherry' })}
   <path d="M60 520 L740 520" stroke="${C.chrome}" stroke-width="2" opacity=".35"/>`,
  'cherry'
);
editorialArt.broski = editorialFrame(
  `<g stroke="${C.electric}" stroke-width="2" opacity=".35">${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 100 - 40} 640 L${i * 100 + 140} -40"/>`).join('')}</g>
   <rect x="40" y="60" width="150" height="14" fill="${C.electric}"/><rect x="40" y="86" width="90" height="14" fill="${C.chrome}" opacity=".8"/>
   ${shoe('high', { x: 90, y: 140, s: 1.55, rot: 6, tone: 'electric' })}
   <path d="M60 520 L740 520" stroke="${C.silver}" stroke-width="2" opacity=".35"/>`,
  'electric'
);
editorialArt.closeup = editorialFrame(
  `${shoe('low', { x: -230, y: -60, s: 3.4, rot: -4, tone: 'acid' })}`,
  'acid'
);
editorialArt.closeupBold = editorialFrame(
  `${shoe('high', { x: -250, y: -100, s: 3.6, rot: 5, tone: 'electric' })}`,
  'electric'
);
editorialArt.closeupPink = editorialFrame(
  `${shoe('low', { x: -240, y: -70, s: 3.5, rot: 3, tone: 'cherry' })}`,
  'cherry'
);

const sceneFrame = (inner, tone = 'acid', label = 'ILLUSTRATION') =>
  editorialFrame(
    `${inner}<text x="30" y="574" font-family="${MONO}" font-size="13" fill="${C.silver}" letter-spacing="2">${esc(label)}</text>`,
    tone
  );

// Care Lab process scenes
export const processArt = {
  brush: sceneFrame(`${shoe('low', { x: 120, y: 210, s: 1.3, tone: 'acid', dirty: true })}${brush({ x: 470, y: 190, s: 1.1, rot: -28 })}`, 'acid', 'STEP · DRY BRUSH'),
  foam: sceneFrame(`${shoe('low', { x: 120, y: 230, s: 1.3, tone: 'acid' })}${bottle({ x: 640, y: 330, s: 1.1 })}${foam({ x: 360, y: 220 })}${foam({ x: 250, y: 290 })}`, 'acid', 'STEP · FOAMO'),
  wipe: sceneFrame(`${shoe('low', { x: 120, y: 230, s: 1.3, tone: 'acid' })}${cloth({ x: 520, y: 250, s: 0.9, rot: -14 })}<path d="M300 150 C360 120 420 120 480 150" fill="none" stroke="${C.acid}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 12"/>`, 'acid', 'STEP · WIPE'),
  dry: sceneFrame(`${shoe('low', { x: 110, y: 240, s: 1.35, tone: 'acid' })}<g fill="${C.chrome}" opacity=".85"><rect x="262" y="230" width="60" height="38" rx="8" transform="rotate(-10 292 249)"/><rect x="296" y="214" width="58" height="36" rx="8" transform="rotate(14 325 232)"/></g><circle cx="650" cy="130" r="56" fill="none" stroke="${C.silver}" stroke-width="3" stroke-dasharray="4 10"/><text x="650" y="138" text-anchor="middle" font-family="${MONO}" font-size="15" fill="${C.silver}">SHADE</text>`, 'acid', 'STEP · AIR DRY IN SHADE'),
};

// Sell & inspection scenes
const tag = ({ x, y, s = 1, label = 'SOLD' }) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 0 L120 0 L160 40 L120 80 L0 80 Z" fill="${C.acid}"/><circle cx="22" cy="40" r="9" fill="${C.obsidian}"/>
  <text x="90" y="48" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="22" fill="${C.obsidian}">${esc(label)}</text></g>`;
const loupe = ({ x, y, s = 1 }) => `<g transform="translate(${x} ${y}) scale(${s})">
  <circle cx="0" cy="0" r="62" fill="${C.acid}" fill-opacity=".08" stroke="url(#chrome)" stroke-width="10"/>
  <path d="M46 46 L110 110" stroke="url(#chrome)" stroke-width="16" stroke-linecap="round"/>
  <path d="M-30 -14 C-10 -36 22 -34 34 -12" stroke="${C.acid}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
const box = ({ x, y, s = 1 }) => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="0" y="40" width="260" height="170" rx="10" fill="${C.dark}" stroke="url(#chrome)" stroke-width="5"/>
  <rect x="-10" y="0" width="280" height="52" rx="10" fill="${C.charcoal}" stroke="url(#chrome)" stroke-width="5"/>
  <rect x="100" y="0" width="60" height="210" fill="${C.acid}" opacity=".85"/></g>`;

export const sellArt = {
  ship: sceneFrame(`${box({ x: 250, y: 190, s: 1.2 })}`, 'acid', 'SEND · PRE-PAID KIT ILLUSTRATION'),
  inspect: sceneFrame(`${shoe('low', { x: 100, y: 200, s: 1.3, tone: 'acid' })}${loupe({ x: 470, y: 250, s: 1.4 })}`, 'acid', 'INSPECT · STITCHING & MATERIALS'),
  list: sceneFrame(`${shoe('high', { x: 90, y: 190, s: 1.25, tone: 'electric' })}${tag({ x: 520, y: 150, s: 1.3, label: 'LISTED' })}`, 'electric', 'LIST · MARKETPLACE'),
};

// Care Lab before/after demonstration (same silhouette, grime vs clean)
export const beforeAfterArt = {
  before: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">${defs('acid')}<rect width="800" height="500" fill="#14110c"/>${shoe('low', { x: 160, y: 110, s: 1.3, tone: 'acid', dirty: true })}</svg>`),
  after: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">${defs('acid')}<rect width="800" height="500" fill="url(#bg)"/><circle cx="400" cy="250" r="280" fill="url(#glow)"/>${shoe('low', { x: 160, y: 110, s: 1.3, tone: 'acid' })}</svg>`),
};
