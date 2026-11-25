import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  RefreshCw,
  Search,
  CheckCircle2,
  Droplet,
  Heart,
  Truck,
  RotateCcw,
  Zap,
} from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import SectionHeader from '../components/ui/SectionHeader';
import { sneakers, careProducts } from '../data/products';
import { useStore } from '../store/useStore';
import { editorialArt, sellArt } from '../lib/art';
import { themeFor } from '../lib/entry';
import { Reveal, RevealImage, StaggerGroup, StaggerItem, WordReveal } from '../components/ui/Reveal';

export default function Home() {
  const setSoleMateOpen = useStore((s) => s.setSoleMateOpen);
  const identity = useStore((s) => s.identity);
  const vibe = themeFor(identity);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroArtY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const newDrops = sneakers.filter((s) => s.tags?.includes('new-drop'));
  const baddiesSneakers = sneakers.filter((s) => s.tags?.includes('baddies')).slice(0, 3);
  const broskiSneakers = sneakers.filter((s) => s.tags?.includes('broski')).slice(0, 3);
  // The visitor's chosen vibe is only a starting point; everything stays browsable.
  const vibeSneakers = identity ? (identity === 'baddies' ? baddiesSneakers : broskiSneakers) : [];

  return (
    <div className="relative overflow-hidden bg-obsidian text-white">
      {/* ═════════════════════════════════════════════════════
          1. HERO SECTION — CINEMATIC FIRST IMPRESSION
          ═════════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
        {/* Atmospheric lighting & gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-acid/20 rounded-full blur-[140px] pointer-events-none animate-drift" />
        <div className="absolute bottom-10 left-10 w-[380px] h-[380px] bg-electric/25 rounded-full blur-[120px] pointer-events-none animate-drift [animation-delay:-5s]" />
        <div className="absolute top-20 right-10 w-[380px] h-[380px] bg-cherry/25 rounded-full blur-[120px] pointer-events-none animate-drift [animation-delay:-9s]" />

        {/* Large hero sneaker artwork (illustration) */}
        <motion.img
          src={editorialArt.hero}
          alt="Large illustration of a chrome and black low-top sneaker with an acid green accent"
          style={{ y: heroArtY }}
          initial={{ opacity: 0, scale: 0.8, x: 80 }}
          animate={{ opacity: 0.42, scale: 1, x: 0 }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute -right-[8%] bottom-[4%] w-[78%] max-w-[860px] animate-float select-none will-change-transform"
          decoding="async"
        />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f10_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f10_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <motion.div style={{ y: heroTextY }} className="container-resole relative z-10 flex flex-col items-center text-center">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-darkgray border border-midgray text-silver text-xs font-mono mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-acid animate-ping" />
            <span className="text-acid font-bold">RE:SOLE</span>
            <span>•</span>
            <span>OLD KICKS. NEW STORIES.</span>
          </motion.div>

          {/* Main Headline */}
          <h1 className="font-display font-black tracking-tight text-5xl sm:text-7xl md:text-8xl lg:text-9xl uppercase leading-[0.9] max-w-5xl [text-shadow:0_4px_24px_rgba(0,0,0,0.6)]">
            <WordReveal text="THE DRIP GETS A" delay={0.2} />
            <span className="block mt-1">
              <WordReveal text="SECOND LIFE." wordClass="text-gradient-acid" delay={0.55} />
            </span>
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-chrome text-base sm:text-lg md:text-xl max-w-2xl mt-6 font-body leading-relaxed"
          >
            Discover pre-loved heat. Find your next obsession. Keep your rotation alive. Verified authenticity, honest condition reports, and circular sneaker culture.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto"
          >
            <Link
              to="/shop"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-acid text-obsidian font-display font-black text-sm tracking-wider uppercase hover:bg-acid-dark hover:-translate-y-1 hover:shadow-2xl hover:shadow-acid/40 transition-all duration-300 shadow-xl shadow-acid/30 flex items-center justify-center gap-2 group"
              data-hoverable
            >
              EXPLORE THE MARKETPLACE
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/sell"
              className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-chrome/60 text-white font-display font-bold text-sm tracking-wider uppercase hover:border-acid hover:text-acid hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              data-hoverable
            >
              SELL YOUR SNEAKERS
            </Link>
          </motion.div>

          {/* Lifecycle ticker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16 pt-8 border-t border-midgray w-full max-w-3xl flex items-center justify-between text-[11px] font-mono text-silver tracking-widest uppercase overflow-x-auto gap-4 py-2"
          >
            <span>SELL</span>
            <span className="text-acid">→</span>
            <span>INSPECT</span>
            <span className="text-acid">→</span>
            <span>CLEAN</span>
            <span className="text-acid">→</span>
            <span>RESELL</span>
            <span className="text-acid">→</span>
            <span>WEAR</span>
            <span className="text-acid">→</span>
            <span>CARE</span>
            <span className="text-acid">→</span>
            <span className="text-acid font-bold">REPEAT</span>
          </motion.div>
        </motion.div>
      </section>

      {/* ═════════════════════════════════════════════════════
          1b. YOUR VIBE — personalised starting point (from the entry flow)
          ═════════════════════════════════════════════════════ */}
      {identity && (
        <section className="py-20 relative border-t border-midgray">
          <div className="container-resole">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className={`inline-block px-3 py-1 rounded-full border font-mono text-xs font-bold tracking-wider ${vibe.chip}`}>
                  YOUR VIBE · {vibe.name}
                </span>
                <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white mt-3">
                  {identity === 'baddies' ? 'HEY, BADDIE. START HERE.' : "WHAT'S GOOD, BROSKI? START HERE."}
                </h2>
                <p className="text-chrome text-sm mt-2">
                  A curated starting point, not a rule. Everything is still open to you.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 font-mono text-xs font-bold tracking-wider">
                <Link to={`/${identity}`} className={`${vibe.text} hover:text-white transition-colors`} data-hoverable>
                  SEE THE FULL {vibe.name} EDIT →
                </Link>
                <Link to="/welcome" className="text-chrome hover:text-white transition-colors" data-hoverable>
                  CHANGE VIBE
                </Link>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {vibeSneakers.map((product, i) => (
                <ProductCard key={product.id} product={product} accentColor={identity} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═════════════════════════════════════════════════════
          2. NEW DROPS SECTION
          ═════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-midgray relative">
        <div className="container-resole">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <SectionHeader
              label="VERIFIED HEAT"
              title="NEW DROPS"
              description="Recently authenticated and listed pairs fresh from the community rotation."
            />
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-acid hover:text-white transition-colors"
              data-hoverable
            >
              VIEW ALL LISTINGS ({sneakers.length}) →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newDrops.map((product, i) => (
              <ProductCard key={product.id} product={product} accentColor="acid" index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════
          3. BADDIES & BROSKI — CURATED EDITS SPLIT
          ═════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-midgray relative">
        <div className="container-resole">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-silver">CURATED EDITORIALS</span>
            <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white mt-2">
              TWO VIBES. ONE PHILOSOPHY.
            </h2>
            <p className="text-chrome text-sm mt-3">
              Curated aesthetic edits crafted for every personal style. No gender restrictions—heat is heat.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* BADDIES CARD */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl overflow-hidden p-8 sm:p-12 border-2 border-cherry/60 bg-obsidian flex flex-col justify-between min-h-[480px] group shadow-2xl shadow-cherry/10"
            >
              <img
                src="/images/editorial/baddies-banner.jpg"
                alt="Baddies editorial sneaker photography"
                className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 group-hover:opacity-45 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/30 pointer-events-none" />

              <div className="relative z-10 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-cherry/20 text-cherry border border-cherry/40 font-mono text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                  BADDIES EDIT
                </span>
                <h3 className="font-display font-black text-3xl sm:text-4xl text-white uppercase leading-tight [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
                  THE DRIP HAS <span className="text-gradient-cherry">NO RULES.</span>
                </h3>
                <p className="text-chrome text-sm max-w-md [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
                  Fashion-forward silhouettes, rare colorways, platform heat, and curated styling for unstoppable statements.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-cherry/40 flex items-center justify-between relative z-10">
                <Link
                  to="/baddies"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cherry-btn text-white font-display font-bold text-xs uppercase tracking-wider hover:bg-cherry-dark transition-colors shadow-lg shadow-cherry/30"
                  data-hoverable
                >
                  EXPLORE BADDIES EDIT
                  <ArrowRight size={16} />
                </Link>
                <span className="font-mono text-xs text-cherry font-bold">CHERRY & CHROME</span>
              </div>
            </motion.div>

            {/* BROSKI CARD */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl overflow-hidden p-8 sm:p-12 border-2 border-electric/60 bg-obsidian flex flex-col justify-between min-h-[480px] group shadow-2xl shadow-electric/10"
            >
              <img
                src="/images/editorial/broski-banner.jpg"
                alt="Broski editorial sneaker photography"
                className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 group-hover:opacity-45 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/30 pointer-events-none" />

              <div className="relative z-10 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-electric/20 text-electric border border-electric/40 font-mono text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                  BROSKI EDIT
                </span>
                <h3 className="font-display font-black text-3xl sm:text-4xl text-white uppercase leading-tight [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
                  NO MID PAIRS. <span className="text-gradient-electric">JUST HEAT.</span>
                </h3>
                <p className="text-chrome text-sm max-w-md [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
                  Heavyweight basketball icons, retro runners, Japanese streetwear crossovers, and timeless daily grails.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-electric/40 flex items-center justify-between relative z-10">
                <Link
                  to="/broski"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-electric-btn text-white font-display font-bold text-xs uppercase tracking-wider hover:bg-electric-dark transition-colors shadow-lg shadow-electric/30"
                  data-hoverable
                >
                  EXPLORE BROSKI EDIT
                  <ArrowRight size={16} />
                </Link>
                <span className="font-mono text-xs text-electric font-bold">ELECTRIC & OBSIDIAN</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════
          3b. THE DETAILS — close-ups tied to what inspection checks
          ═════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-midgray relative">
        <div className="container-resole">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-acid">UP CLOSE</span>
            <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white mt-2">
              THE DETAILS MATTER.
            </h2>
            <p className="text-chrome text-sm mt-3">
              Stitching, soles and uppers — the things we look at when a pair comes through inspection.
            </p>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.15}>
            {[
              {
                art: '/images/details/detail-soles.jpg',
                alt: 'Macro photograph of authentic sneaker outsole tread pattern and rubber texture',
                t: 'SOLES',
                d: 'Tread pattern, rubber grip condition, and micro-wear recorded honestly.'
              },
              {
                art: '/images/details/detail-stitching.jpg',
                alt: 'Macro photograph of clean precision sneaker leather stitching and panel joins',
                t: 'STITCHING',
                d: 'Double-needle construction lines and material joins inspected closely for consistency.'
              },
              {
                art: '/images/details/detail-uppers.jpg',
                alt: 'Macro photograph of sneaker upper toe box showing leather grain and creasing',
                t: 'UPPERS',
                d: 'Leather grain, surface scuffs, creasing patterns, and material integrity noted.'
              },
            ].map((c) => (
              <StaggerItem key={c.t}>
                <motion.div whileHover={{ y: -8 }} className="group relative rounded-2xl overflow-hidden border border-midgray hover:border-chrome/60 transition-colors">
                  <RevealImage src={c.art} alt={c.alt} className="aspect-[4/5]" imgClassName="group-hover:scale-110 transition-transform duration-[1200ms]" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent p-5 pt-16">
                    <h3 className="font-display font-black text-xl text-white tracking-wide">{c.t}</h3>
                    <p className="text-sm text-chrome">{c.d}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════
          4. THE CARE LAB SECTION
          ═════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-midgray relative bg-charcoal/40">
        <div className="container-resole">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-acid">THE SNEAKER LABORATORY</span>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white mt-2">
                KEEP YOUR DRIP ALIVE.
              </h2>
              <p className="text-chrome text-sm mt-2 max-w-xl">
                Your sneakers have stories. Keep them fresh enough to make more with our custom-formulated care solutions.
              </p>
            </div>
            <Link
              to="/care-lab"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-acid hover:text-white transition-colors"
              data-hoverable
            >
              VISIT CARE LAB & GUIDES →
            </Link>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {careProducts.map((product) => (
              <StaggerItem key={product.id}>
              <motion.div
                whileHover={{ y: -8 }}
                className="h-full rounded-2xl bg-darkgray border border-midgray p-5 flex flex-col justify-between hover:border-acid hover:shadow-2xl hover:shadow-acid/20 transition-colors group"
              >
                <div>
                  <div className="aspect-square rounded-xl overflow-hidden bg-obsidian mb-4 border border-midgray/50">
                    <img
                      src={product.image}
                      alt={`${product.name} — ${product.subtitle} (product illustration)`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-acid block">
                    {product.subtitle}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white mt-0.5">
                    {product.name}
                  </h3>
                  <p className="text-xs text-silver mt-2 line-clamp-2">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-midgray flex items-center justify-between">
                  <span className="font-mono font-bold text-base text-acid">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <Link
                    to="/care-lab"
                    className="text-xs font-mono font-bold text-silver hover:text-white uppercase"
                  >
                    LEARN MORE →
                  </Link>
                </div>
              </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════
          5. SELL YOUR SNEAKERS TEASER
          ═════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-midgray relative">
        <Reveal className="container-resole">
          <div className="rounded-3xl border border-midgray bg-gradient-to-b from-darkgray to-obsidian p-8 sm:p-14 overflow-hidden relative">
            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-acid/5 rounded-full blur-3xl pointer-events-none" />

            <RevealImage
              src={sellArt.inspect}
              alt="Illustration of a sneaker being checked under an inspection magnifier"
              direction="right"
              className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 w-[38%] aspect-[4/3] rounded-2xl border border-midgray"
            />
            <div className="max-w-2xl lg:max-w-[55%] space-y-6 relative z-10">
              <span className="font-mono text-xs uppercase tracking-widest text-acid">SELL YOUR PAIRS</span>
              <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white">
                GOT KICKS TO OFFLOAD?
              </h2>
              <p className="text-chrome text-sm sm:text-base leading-relaxed">
                Clean your closet and fund your next grail. Sell directly to RE:SOLE for instant valuation after inspection, or list on our customer marketplace with zero headache.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-5 rounded-2xl bg-obsidian border border-midgray/70">
                  <span className="text-acid font-mono text-xs font-bold block mb-1">OPTION A</span>
                  <h4 className="font-display font-bold text-lg text-white">DIRECT BUYBACK</h4>
                  <p className="text-xs text-silver mt-1">
                    Send us your kicks. We inspect them within 48h and send cash or bonus store credit straight to you.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-obsidian border border-midgray/70">
                  <span className="text-electric font-mono text-xs font-bold block mb-1">OPTION B</span>
                  <h4 className="font-display font-bold text-lg text-white">C2C MARKETPLACE</h4>
                  <p className="text-xs text-silver mt-1">
                    Set your own price. We facilitate authentic authentication, verified buyer escrow, and safe dispatch.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/sell"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-acid text-obsidian font-display font-bold text-sm tracking-wider uppercase hover:bg-acid-dark transition-all"
                  data-hoverable
                >
                  START LISTING YOUR SNEAKERS
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ═════════════════════════════════════════════════════
          6. SOLE-MATE AI TEASER
          ═════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-midgray relative bg-obsidian">
        <Reveal className="container-resole">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="space-y-6 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-acid/10 border border-acid/30 text-acid text-xs font-mono">
                <Sparkles size={14} />
                INTELLIGENT SNEAKER COPILOT
              </div>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
                MEET <span className="text-gradient-acid">SOLE-MATE.</span>
              </h2>
              <p className="text-silver text-base leading-relaxed">
                The world’s first sneaker assistant with personality. Switch between <strong className="text-white">Bestie</strong>, <strong className="text-white">Rizz</strong>, or <strong className="text-white">Straight-Up</strong> mode to get honest curation, computer-vision sneaker scans, and real care tips.
              </p>

              <div className="space-y-3 font-mono text-xs text-silver">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-acid shrink-0" />
                  <span>Real catalog inventory matching—no hallucinated pairs</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-acid shrink-0" />
                  <span>Computer-vision silhouette & material classification</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-acid shrink-0" />
                  <span>Material-specific cleaning guides and restoration advice</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setSoleMateOpen(true)}
                  className="px-8 py-4 rounded-full bg-acid text-obsidian font-display font-bold text-sm tracking-wider uppercase hover:bg-acid-dark transition-all flex items-center gap-2 shadow-lg shadow-acid/20"
                  data-hoverable
                >
                  <Sparkles size={18} />
                  TALK WITH SOLE-MATE
                </button>
              </div>
            </div>

            {/* Chat preview card */}
            <div className="w-full max-w-md rounded-2xl bg-darkgray border border-midgray p-6 space-y-4 shadow-2xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-midgray/60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-acid text-obsidian flex items-center justify-center font-bold text-xs">
                    RS
                  </div>
                  <div>
                    <span className="font-display font-bold text-sm block text-white">SOLE-MATE AI</span>
                    <span className="text-[10px] font-mono text-acid">Rizz Mode Active 😏</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-silver px-2 py-0.5 rounded-full bg-midgray">ONLINE</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="bg-obsidian/70 p-3 rounded-xl border border-midgray text-silver">
                  "Need a clean white sneaker for college that isn't completely cooked."
                </div>
                <div className="bg-acid/15 border border-acid/30 p-3 rounded-xl text-white">
                  "Well, well. Look who has taste. 😏 I found the Nike Dunk Low Panda in size UK 8 and New Balance 550 deadstock. Both will turn heads—guaranteed."
                </div>
              </div>

              <div className="p-3 bg-obsidian rounded-xl border border-midgray/60 flex items-center justify-between text-xs font-mono">
                <span className="text-silver">Ask about authentication...</span>
                <span className="text-acid font-bold">Try →</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ═════════════════════════════════════════════════════
          7. TRUST AND AUTHENTICITY PILLARS
          ═════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-midgray relative bg-charcoal/20">
        <Reveal className="container-resole">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-acid">HONEST COMMERCE</span>
            <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white mt-2">
              EVERY PAIR GETS THE TREATMENT.
            </h2>
            <p className="text-chrome text-sm mt-3">
              We don’t hide flaws or invent fairy tales. Every single pair passes through rigorous physical inspection before it reaches your doorstep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-darkgray border border-midgray text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-acid/10 border border-acid/30 text-acid flex items-center justify-center mx-auto">
                <ShieldCheck size={24} />
              </div>
              <h4 className="font-display font-bold text-lg text-white">100% INSPECTED</h4>
              <p className="text-xs text-silver leading-relaxed">
                High-magnification stitching checks, UV blacklight verification, and production date match.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-darkgray border border-midgray text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-acid/10 border border-acid/30 text-acid flex items-center justify-center mx-auto">
                <Droplet size={24} />
              </div>
              <h4 className="font-display font-bold text-lg text-white">DEEP CLEANED</h4>
              <p className="text-xs text-silver leading-relaxed">
                Treated with RE:SOLE FOAMO foam formula, sanitized insoles, and conditioned uppers.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-darkgray border border-midgray text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-acid/10 border border-acid/30 text-acid flex items-center justify-center mx-auto">
                <CheckCircle2 size={24} />
              </div>
              <h4 className="font-display font-bold text-lg text-white">HONEST REPORTS</h4>
              <p className="text-xs text-silver leading-relaxed">
                Exact sole wear percentage, upper creasing notes, and box availability documented in detail.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-darkgray border border-midgray text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-acid/10 border border-acid/30 text-acid flex items-center justify-center mx-auto">
                <Truck size={24} />
              </div>
              <h4 className="font-display font-bold text-lg text-white">INSURED COURIER</h4>
              <p className="text-xs text-silver leading-relaxed">
                Tamper-evident security tag and tracked delivery directly to your door across India.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ═════════════════════════════════════════════════════
          8. BRAND STORY & PHILOSOPHY
          ═════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-midgray relative">
        <Reveal className="container-resole text-center max-w-3xl mx-auto space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-silver">THE RE:SOLE MOVEMENT</span>
          <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white leading-tight">
            OLD KICKS. <br />
            <span className="text-gradient-acid">NEW STORIES.</span>
          </h2>
          <p className="text-silver text-base sm:text-lg leading-relaxed">
            The sneaker industry churns out millions of pairs destined for landfills. We believe true style is circular. A classic Air Jordan or retro Dunk only gets more character when someone wears it with intent. We inspect them, care for them, and pass the torch to the next keeper.
          </p>
          <div className="pt-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid transition-colors"
              data-hoverable
            >
              BROWSE ALL SNEAKERS
              <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
