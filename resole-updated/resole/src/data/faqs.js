// RE:SOLE FAQ content.
// Every answer is grounded in what is actually built or stated in this project
// (condition labels, size chart, sell options, care catalogue, checkout fees).
// Where a policy has NOT been set, the answer says so instead of inventing one.
import { SNEAKER_CONDITIONS, SNEAKER_SIZES, careProducts, cleaningGuides, soleMatePersonalities } from './products';

const kit = careProducts.find((p) => p.id === 'care-kit-004');
const foamo = careProducts.find((p) => p.id === 'care-foamo-001');

export const FAQ_CATEGORIES = [
  { id: 'sneaker-shopping', label: 'SNEAKER SHOPPING' },
  { id: 'authenticity-inspection', label: 'AUTHENTICITY & INSPECTION' },
  { id: 'sneaker-conditions', label: 'SNEAKER CONDITIONS' },
  { id: 'orders-delivery', label: 'ORDERS & DELIVERY' },
  { id: 'returns-refunds', label: 'RETURNS & REFUNDS' },
  { id: 'selling-your-sneakers', label: 'SELLING YOUR SNEAKERS' },
  { id: 'care-lab', label: 'CARE LAB' },
  { id: 'account-sole-mate', label: 'ACCOUNT & SOLE-MATE' },
];

export const FAQS = [
  // ── SNEAKER SHOPPING ──────────────────────────────────────────────
  {
    category: 'sneaker-shopping',
    q: 'Are these kicks pre-loved or brand new?',
    a: [
      "Here's the deal: it depends on the listing. RE:SOLE is built around pre-owned pairs, but some listings are clearly marked as New / Deadstock (unworn, with box and tags).",
      "Every listing shows a condition badge, so you always know what you're getting before you add to cart. No cap.",
    ],
    link: { to: '/shop', label: 'Browse all listings' },
  },
  {
    category: 'sneaker-shopping',
    q: 'How do I find my size?',
    a: [
      'Each listing shows the UK sizes currently available for that pair, and you can filter Shop All by size. Fit differs between brands and models, so always check the sizes on the specific listing.',
      "Here's the UK / US / EU conversion we use:",
    ],
    list: SNEAKER_SIZES.map((s) => `UK ${s.uk} = US ${s.us} = EU ${s.eu}`),
  },
  {
    category: 'sneaker-shopping',
    q: 'Can I save my favourite pairs?',
    a: [
      "Yep! Tap the heart on any product card or product page to add a pair to your wishlist, and find them all on the Wishlist page.",
      "Heads up: right now your wishlist is saved in this browser on this device, so it won't follow you to another phone or laptop.",
    ],
    link: { to: '/wishlist', label: 'Open your wishlist' },
  },

  // ── AUTHENTICITY & INSPECTION ─────────────────────────────────────
  {
    category: 'authenticity-inspection',
    q: 'How do I know these kicks are legit?',
    a: [
      "Let's get into it. RE:SOLE's intended process is a physical inspection of each pair: stitching checks under magnification, UV blacklight checks, and a production-date match, plus an honest condition report.",
      "Only listings that carry the Verified badge have been through RE:SOLE inspection. If a listing doesn't show that badge (for example, some community-seller listings), don't treat it as verified.",
      'Also worth knowing: this site is currently a demonstration, so the sample listings and verification data on it are illustrative.',
    ],
  },
  {
    category: 'authenticity-inspection',
    q: "What happens if a pair doesn't pass inspection?",
    a: [
      "Here's what's actually set: buyers get a 48-hour authenticity refund guarantee, shown on every product page. For sellers, submitted pairs are reviewed during inspection (within 48 hours for Direct Buyback) before any payout.",
      "What we haven't finalised yet: detailed terms for pairs that fail inspection, such as return shipping. We'd rather say that than promise something we haven't set. We've got you once those terms are published.",
    ],
    link: { to: '/contact', label: 'Ask us a question' },
  },

  // ── SNEAKER CONDITIONS ────────────────────────────────────────────
  {
    category: 'sneaker-conditions',
    q: 'What does Excellent, Good or Fair actually mean?',
    a: ["Straight from our condition labels:"],
    list: SNEAKER_CONDITIONS.map((c) => `${c.label}: ${c.description}`),
    after: ["Each product page also has a condition report covering the sole, upper, laces, box and extras, so you can see the details before you buy."],
  },
  {
    category: 'sneaker-conditions',
    q: 'Will my pair come with its original box?',
    a: [
      "Not always, and that's fine, because it varies by listing. The product page's condition report tells you exactly what comes with the pair: original box, replacement box, or no box.",
      "Check that line before you buy if the box matters to you.",
    ],
  },

  // ── ORDERS & DELIVERY ─────────────────────────────────────────────
  {
    category: 'orders-delivery',
    q: "Where's my order, bestie?",
    a: [
      "Head to your Account and open Order History. It lists your orders with their current status, like Authenticated & Dispatched or Delivered.",
      "Real-time courier tracking isn't built into this demo yet, so you won't see a live map. Don't worry, bestie: if something looks off, use the contact form.",
    ],
    link: { to: '/account', label: 'Go to Order History' },
  },
  {
    category: 'orders-delivery',
    q: 'How long does delivery take?',
    a: [
      "What's confirmed: product pages state that pairs are dispatched by express courier within 24 hours. Delivery fees are shown at checkout: ₹249, or free on orders of ₹5,000 and above.",
      "We haven't confirmed delivery-time estimates after dispatch, so delivery information will be provided during checkout rather than promised here.",
    ],
  },

  // ── RETURNS & REFUNDS ─────────────────────────────────────────────
  {
    category: 'returns-refunds',
    q: "Can I return a pair if it's not my vibe?",
    a: [
      "Honest answer: our general returns policy is currently being finalised, so we're not going to invent terms for you.",
      "What is already in place is the 48-hour authenticity refund guarantee shown on product pages. If you have a specific question about a pair, send it through the contact form and we'll get back to you.",
    ],
    link: { to: '/contact', label: 'Contact us' },
  },

  // ── SELLING YOUR SNEAKERS ─────────────────────────────────────────
  {
    category: 'selling-your-sneakers',
    q: 'How do I sell my kicks?',
    a: ["Two routes, your pick:"],
    list: [
      'Direct Buyback: ship your pair to our inspection facility. We review authenticity and condition within 48 hours and pay you directly.',
      'C2C Marketplace: list the pair at your own price. When a buyer orders, you ship it to us for authentication before escrow release. There is a transparent 8% marketplace facilitation fee.',
    ],
    link: { to: '/sell', label: 'Start selling' },
  },
  {
    category: 'selling-your-sneakers',
    q: "Cash or store credit? What's the move?",
    a: [
      "With Direct Buyback you can choose: cash (bank transfer or UPI) or RE:SOLE store credit. Store credit comes with a +15% extra value bonus, as shown on the Sell page.",
      "Cash is simple and immediate. Credit gives you more to spend with us. You choose when you submit your pair.",
    ],
  },

  // ── CARE LAB ──────────────────────────────────────────────────────
  {
    category: 'care-lab',
    q: 'How do I clean my suede sneakers without ruining them?',
    a: [
      "Suede is delicate, so go slow. This is the Care Lab's suede guide:",
    ],
    list: cleaningGuides.Suede.map((s) => `${s.title}: ${s.description}`),
    after: [
      "Never put sneakers in a washing machine, and let them dry away from direct sun or heat. If the pair is precious or heavily stained, try a hidden spot first or consider a professional clean.",
    ],
    link: { to: '/care-lab', label: 'See all material guides' },
  },
  {
    category: 'care-lab',
    q: "What's inside THE BIG CLEAN ENERGY KIT?",
    a: [
      `${kit.name} is priced at ₹${kit.price.toLocaleString('en-IN')} and includes:`,
    ],
    list: kit.features,
    link: { to: '/care-lab', label: 'View the kit' },
  },
  {
    category: 'care-lab',
    q: 'Can I use FOAMO on every sneaker?',
    a: [
      `The FOAMO listing describes it as a ${foamo.features[2].toLowerCase()} formula that is safe for leather, suede, mesh and canvas. Our synthetic-material guide uses it too.`,
      "We can't promise it's right for every finish or special treatment, so follow the guide for your material (use less on suede), and test a small hidden area first if you're unsure.",
    ],
  },

  // ── ACCOUNT & SOLE-MATE ───────────────────────────────────────────
  {
    category: 'account-sole-mate',
    q: 'Who is SOLE-MATE?',
    a: [
      `SOLE-MATE is RE:SOLE's sneaker assistant. You can chat with it in three modes: ${Object.values(soleMatePersonalities).map((p) => p.name).join(', ')}.`,
      "It suggests pairs from the RE:SOLE catalogue and gives care tips. It also has a photo-scan tab, but that is a demonstration for now and returns a sample result, not a real identification or authentication.",
      "SOLE-MATE's replies are currently scripted for this demo rather than powered by a live AI model.",
    ],
  },
  {
    category: 'account-sole-mate',
    q: 'Can SOLE-MATE recommend sneakers for my budget?',
    a: [
      "Yes, within what's built. Ask it for pairs under a budget (try \"heat under ₹8,000\") and it pulls matching listings from the catalogue, so it only suggests pairs that are actually listed.",
      "It currently recognises budget requests in general terms and filters at ₹8,000, so for precise filtering use the price filters on Shop All.",
    ],
    link: { to: '/shop', label: 'Open Shop All' },
  },
  {
    category: 'account-sole-mate',
    q: 'How does my account work?',
    a: [
      "Right now, sign-in is a demo. There is no real account system yet: your name, email and vibe (BADDIES or BROSKI) are kept in this browser only, and your password is never stored.",
      "Your vibe is just a starting point. You can browse every collection and switch any time from the nav.",
    ],
  },
];
