import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Droplet,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Sliders,
  Scissors,
  Layers,
} from 'lucide-react';
import { careProducts, cleaningGuides, MATERIALS } from '../data/products';
import { useStore } from '../store/useStore';
import { beforeAfterArt, processArt } from '../lib/art';
import { Reveal, RevealImage, StaggerGroup, StaggerItem, WordReveal } from '../components/ui/Reveal';

export default function CareLab() {
  const addToCart = useStore((s) => s.addToCart);
  const addToast = useStore((s) => s.addToast);
  const setCartOpen = useStore((s) => s.setCartOpen);

  const [selectedMaterial, setSelectedMaterial] = useState('Leather');
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100 for before/after comparison
  const [servicePackage, setServicePackage] = useState('essential'); // 'essential' | 'deep'

  const handleAddCareProduct = (product) => {
    addToCart(product, 'Standard');
    addToast(`Added ${product.name} to cart!`, 'success');
  };

  return (
    <div className="min-h-screen bg-obsidian text-white pt-20 pb-24">
      {/* ── 1. HERO BANNER: CARE LAB ──────────────────────────────── */}
      <section className="relative overflow-hidden py-20 border-b border-midgray/40 bg-gradient-to-b from-darkgray/60 via-charcoal/40 to-obsidian">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-acid/10 rounded-full blur-[150px] pointer-events-none" />

        {[8, 18, 29, 41, 55, 66, 78, 90].map((left, i) => (
          <span key={left} aria-hidden="true" className="bubble" style={{ left: `${left}%`, width: 14 + (i % 4) * 9, height: 14 + (i % 4) * 9, animationDelay: `${i * 0.9}s`, animationDuration: `${6 + (i % 3)}s` }} />
        ))}
        <div className="container-resole relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-acid/15 border border-acid/50 text-acid text-xs font-mono">
            <Droplet size={14} />
            <span>RE:SOLE SNEAKER LAB & RESTORATION</span>
          </div>

          <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tight text-white leading-none">
            <WordReveal text="KEEP YOUR" /> <br />
            <WordReveal text="DRIP ALIVE." wordClass="text-gradient-acid" delay={0.25} />
          </h1>

          <p className="text-chrome text-base sm:text-lg max-w-2xl mx-auto font-body">
            "Your sneakers have stories. Keep them fresh enough to make more." Custom-engineered formulas, non-toxic foaming agents, and precision tools for every upper material.
          </p>
        </div>
      </section>

      {/* ── 2. PRODUCT CATALOGUE ──────────────────────────────────── */}
      <section className="py-20 border-b border-midgray/40">
        <div className="container-resole">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-acid">
                CARE FORMULAS & TOOLS
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-white mt-1">
                OUR SNEAKER CARE SUITE
              </h2>
            </div>
            <p className="text-xs font-mono text-silver">
              All proprietary RE:SOLE care products are biodegradable and safe on delicate materials.
            </p>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.12}>
            {careProducts.map((item) => (
              <StaggerItem key={item.id} className="h-full">
              <motion.div
                whileHover={{ y: -10 }}
                className="h-full rounded-2xl bg-darkgray border border-midgray p-5 flex flex-col justify-between hover:border-acid hover:shadow-2xl hover:shadow-acid/25 transition-colors duration-300 group shadow-lg"
              >
                <div>
                  <div className="aspect-square rounded-xl overflow-hidden bg-obsidian mb-4 border border-midgray/40 relative">
                    <img
                      src={item.image}
                      alt={`${item.name} — ${item.subtitle} (product illustration)`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {item.isBestSeller && (
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-acid text-obsidian font-mono text-[10px] font-bold">
                        BESTSELLER
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-wider text-acid block">
                    {item.subtitle}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white mt-0.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-silver mt-2 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {item.features?.slice(0, 2).map((feat, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-obsidian text-silver border border-midgray/40"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-midgray/40 flex items-center justify-between">
                  <div>
                    <span className="font-mono font-bold text-lg text-acid">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                    {item.originalPrice && (
                      <span className="text-xs text-silver line-through ml-2">
                        ₹{item.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.15, rotate: -8 }}
                    whileTap={{ scale: 0.85 }}
                    onClick={() => handleAddCareProduct(item)}
                    className="p-2.5 rounded-full bg-acid text-obsidian hover:bg-acid-dark transition-colors font-bold"
                    aria-label={`Add ${item.name} to cart`}
                  >
                    <ShoppingBag size={16} />
                  </motion.button>
                </div>
              </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── 2b. THE PROCESS — step-by-step cleaning imagery (illustrations) ── */}
      <section className="py-20 border-b border-midgray/40">
        <div className="container-resole">
          <Reveal className="text-center max-w-xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-acid">THE PROCESS</span>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white mt-1">
              BRUSH. FOAM. WIPE. DRY.
            </h2>
            <p className="text-chrome text-xs sm:text-sm mt-2">The four moves behind every clean, using the tools above.</p>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.14}>
            {[
              { art: processArt.brush, alt: 'Illustration of a dirty sneaker with a cleaning brush', t: 'BRUSH', d: 'Dry-brush loose dirt first.' },
              { art: processArt.foam, alt: 'Illustration of a sneaker with foam bubbles and a cleaning solution bottle', t: 'FOAM', d: 'Work FOAMO into a light lather.' },
              { art: processArt.wipe, alt: 'Illustration of a sneaker being wiped with a microfibre cloth', t: 'WIPE', d: 'Lift foam and dirt with a cloth.' },
              { art: processArt.dry, alt: 'Illustration of a sneaker stuffed with paper drying in the shade', t: 'DRY', d: 'Air dry in shade, never in direct sun.' },
            ].map((c, i) => (
              <StaggerItem key={c.t}>
                <motion.div whileHover={{ y: -8 }} className="group rounded-2xl overflow-hidden border border-midgray bg-darkgray hover:border-acid transition-colors">
                  <RevealImage src={c.art} alt={c.alt} className="aspect-[4/3]" imgClassName="group-hover:scale-110 transition-transform duration-[1200ms]" delay={i * 0.08} />
                  <div className="p-4">
                    <h3 className="font-display font-bold text-lg text-white">{c.t}</h3>
                    <p className="text-sm text-chrome">{c.d}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── 3. INTERACTIVE BEFORE / AFTER COMPARISON SLIDER ───────── */}
      <section className="py-20 border-b border-midgray/40 bg-charcoal/20">
        <div className="container-resole">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-acid">
              VERIFIABLE RESTORATION
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white mt-1">
              SEE THE DIFFERENCE.
            </h2>
            <p className="text-silver text-xs sm:text-sm mt-2">
              Drag the slider to compare the same pair before and after a FOAMO clean.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {/* Interactive Image Slider */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border-2 border-midgray select-none">
              {/* After Image (Clean Background) */}
              <img
                src="/images/care/clean-after.jpg"
                alt="Sneaker restored to pristine condition after FOAMO clean"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute top-4 right-4 bg-acid text-obsidian font-mono text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg pointer-events-none">
                AFTER: DEEP RE:SOLE
              </div>

              {/* Before Image (Dirty - clipped smoothly by sliderPosition) */}
              <img
                src="/images/care/dirty-before.jpg"
                alt="Same sneaker before cleaning with grime and mud"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                loading="eager"
              />
              <div
                className="absolute top-4 left-4 bg-obsidian/85 border border-midgray text-silver font-mono text-xs px-3 py-1 rounded-full z-10 pointer-events-none transition-opacity duration-200"
                style={{ opacity: sliderPosition < 15 ? 0 : 1 }}
              >
                BEFORE: HEAVY GRIME
              </div>

              {/* Slider Handle Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-acid cursor-ew-resize z-20 flex items-center justify-center -translate-x-1/2 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-8 h-8 rounded-full bg-acid text-obsidian flex items-center justify-center font-bold text-xs shadow-xl border-2 border-obsidian">
                  ↔
                </div>
              </div>

              {/* Native range slider input overlay */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
                aria-label="Before and after sneaker cleaning comparison slider"
              />
            </div>

            <div className="text-center mt-4">
              <span className="text-[11px] font-mono text-silver">
                * Demonstration showing the exact same sneaker pair before and after a deep FOAMO restoration clean.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SNEAKER MATERIAL SELECTOR & CLEANING GUIDE ─────────── */}
      <section className="py-20 border-b border-midgray/40">
        <div className="container-resole">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-acid">
              INTERACTIVE MATERIAL SELECTOR
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-white mt-1">
              CHOOSE YOUR MATERIAL
            </h2>
            <p className="text-silver text-xs sm:text-sm mt-2">
              Every sneaker material reacts differently to water and agitation. Select your upper material for exact care guidelines.
            </p>
          </div>

          {/* Material Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
            {MATERIALS.map((mat) => (
              <button
                key={mat}
                onClick={() => setSelectedMaterial(mat)}
                className={`px-5 py-2.5 rounded-full font-mono text-xs tracking-wider font-bold transition-all ${
                  selectedMaterial === mat
                    ? 'bg-acid text-obsidian shadow-lg shadow-acid/20 scale-105'
                    : 'bg-darkgray border border-midgray text-silver hover:text-white hover:border-silver'
                }`}
              >
                {mat.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Step by Step Guide Grid */}
          <div className="max-w-4xl mx-auto bg-darkgray/40 rounded-3xl border border-midgray p-6 sm:p-10">
            <div className="flex items-center justify-between pb-6 border-b border-midgray/50 mb-8">
              <div>
                <span className="text-xs font-mono text-acid font-bold">PROTOCOL:</span>
                <h3 className="font-display font-bold text-2xl text-white">
                  {selectedMaterial} Upper Cleaning Guide
                </h3>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-darkgray text-silver border border-midgray">
                6 PRECISE STEPS
              </span>
            </div>

            <AnimatePresence mode="wait">
            <motion.div key={selectedMaterial} initial="hidden" animate="visible" exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cleaningGuides[selectedMaterial]?.map((guide) => (
                <motion.div
                  key={guide.step}
                  variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
                  className="p-5 rounded-2xl bg-darkgray border border-midgray space-y-2 hover:border-acid transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-acid/20 border border-acid/60 text-acid flex items-center justify-center font-mono font-bold text-xs">
                      {guide.step}
                    </span>
                    <h4 className="font-display font-bold text-sm text-white">
                      {guide.title}
                    </h4>
                  </div>
                  <p className="text-xs text-chrome pl-10 leading-relaxed">
                    {guide.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── 5. CLEANING SERVICE INTAKE (YOUR KICKS. OUR CLEANING) ──── */}
      <section className="py-20 border-b border-midgray/40 bg-charcoal/30">
        <div className="container-resole">
          <div className="max-w-3xl mx-auto bg-gradient-to-b from-darkgray to-obsidian p-8 sm:p-12 rounded-3xl border border-midgray space-y-6">
            <div className="text-center space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-acid">
                PROFESSIONAL IN-HOUSE SERVICE
              </span>
              <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
                YOUR KICKS. OUR CLEANING.
              </h2>
              <p className="text-silver text-xs sm:text-sm max-w-lg mx-auto">
                No time to scrub? Send your beaters to our Mumbai and Delhi labs. Basic sneaker sanitization, deodorizing, and deep foam restoration.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div
                onClick={() => setServicePackage('essential')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  servicePackage === 'essential'
                    ? 'bg-acid/10 border-acid text-white'
                    : 'bg-darkgray border-midgray text-silver'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-display font-bold text-base text-white">ESSENTIAL CLEAN</h4>
                  <span className="font-mono font-bold text-acid">₹699</span>
                </div>
                <p className="text-xs text-silver">
                  Upper dirt extraction, midsole scrub, lace wash, and antibacterial steam spray. 3-day turnaround.
                </p>
              </div>

              <div
                onClick={() => setServicePackage('deep')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  servicePackage === 'deep'
                    ? 'bg-acid/10 border-acid text-white'
                    : 'bg-darkgray border-midgray text-silver'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-display font-bold text-base text-white">DEEP RESTORE CLEAN</h4>
                  <span className="font-mono font-bold text-acid">₹1,199</span>
                </div>
                <p className="text-xs text-silver">
                  Insole deep extraction, under-sole de-pebbling, uncreasing foam treatment, and hydrophobic shield.
                </p>
              </div>
            </div>

            <div className="p-3 bg-obsidian rounded-xl border border-midgray/60 text-xs font-mono text-silver text-center">
              Service operates with doorstep pickup in Mumbai, NCR, Bengaluru, and Pune. Inspected & insured return transit.
            </div>

            <div className="text-center pt-2">
              <button
                onClick={() => {
                  addToCart(
                    {
                      id: `service-${servicePackage}`,
                      name: servicePackage === 'essential' ? 'Essential Sneaker Clean' : 'Deep Restore Clean',
                      price: servicePackage === 'essential' ? 699 : 1199,
                      brand: 'RE:SOLE LAB SERVICE',
                      image: careProducts.find((p) => p.id === 'care-brushy-002').image,
                    },
                    'Service Booking'
                  );
                  setCartOpen(true);
                  addToast('Cleaning service added to checkout rotation!', 'success');
                }}
                className="px-8 py-3.5 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid-dark transition-all"
              >
                BOOK SNEAKER CLEANING (DEMO)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. RE:SOLE CARE CLUB TIPS ─────────────────────────────── */}
      <section className="py-20">
        <div className="container-resole">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-silver">
              MAINTENANCE LORE
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-white mt-1">
              THE CARE CLUB GOLDEN RULES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-darkgray border border-midgray space-y-3">
              <span className="text-acid font-mono text-xs font-bold">RULE #01</span>
              <h4 className="font-display font-bold text-lg text-white">NEVER MACHINE WASH</h4>
              <p className="text-xs text-silver leading-relaxed">
                Tossing sneakers into a washing machine melts midsole glues, warps plastic counters, and destroys suede grain instantly. Always hand scrub.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-darkgray border border-midgray space-y-3">
              <span className="text-acid font-mono text-xs font-bold">RULE #02</span>
              <h4 className="font-display font-bold text-lg text-white">AIR DRY IN SHADE</h4>
              <p className="text-xs text-silver leading-relaxed">
                Direct blistering sunlight yellows white rubber outsoles and causes leather to dry and crack. Always dry indoors with crumpled paper inside.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-darkgray border border-midgray space-y-3">
              <span className="text-acid font-mono text-xs font-bold">RULE #03</span>
              <h4 className="font-display font-bold text-lg text-white">ROTATION PREVENTS ROT</h4>
              <p className="text-xs text-silver leading-relaxed">
                Wearing the same pair two days in a row traps moisture from sweat. Giving pairs 24 hours of rest preserves the internal polyurethane foam.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
