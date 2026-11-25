import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Filter, X, SlidersHorizontal, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { sneakers, SNEAKER_BRANDS, SNEAKER_SIZES } from '../data/products';
import { Link } from 'react-router-dom';
import { editorialArt } from '../lib/art';
import { Reveal, RevealImage, StaggerGroup, StaggerItem, WordReveal } from '../components/ui/Reveal';

export default function Baddies() {
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Exactly 10 distinct BADDIES curated sneakers
  const baddiesList = useMemo(() => {
    return sneakers.filter((s) => s.tags?.includes('baddies'));
  }, []);

  const filteredSneakers = useMemo(() => {
    return baddiesList
      .filter((item) => {
        if (selectedBrand !== 'all' && item.brand !== selectedBrand) return false;
        if (selectedSize !== 'all' && !item.sizes?.includes(Number(selectedSize))) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return new Date(b.addedDate || '2026-01-01') - new Date(a.addedDate || '2026-01-01');
      });
  }, [baddiesList, selectedBrand, selectedSize, sortBy]);

  return (
    <div className="min-h-screen bg-obsidian text-white pt-20 pb-24">
      {/* ── HERO BANNER: CHERRY PINK & CHROME ─────────────────────── */}
      <section className="relative overflow-hidden py-20 border-b border-cherry/20 bg-gradient-to-b from-cherry/15 via-charcoal/50 to-obsidian">
        {/* Glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cherry/15 rounded-full blur-[140px] pointer-events-none" />

        <motion.img
          src="/images/editorial/baddies-banner.jpg"
          alt="Cherry pink and chrome editorial sneaker photography"
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 0.35, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          decoding="async"
        />
        <div className="container-resole relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cherry/10 border border-cherry/30 text-cherry text-xs font-mono">
            <Sparkles size={14} />
            <span>BADDIES EDITORIAL CURATION</span>
          </div>

          <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tight text-white leading-none">
            THE DRIP HAS <br />
            <span className="text-gradient-cherry">NO RULES.</span>
          </h1>

          <p className="text-chrome text-base sm:text-lg max-w-xl mx-auto font-body">
            "Your next obsession is waiting." High-contrast silhouettes, statement sole designs, and pristine curated pre-loved sneakers.
          </p>

          <div className="pt-2">
            <span className="inline-block px-4 py-1 rounded-full bg-darkgray border border-cherry/20 text-[11px] font-mono text-silver">
              Curated aesthetic edit. Zero gatekeeping. Everyone is welcome to cop. 💖
            </span>
          </div>
        </div>
      </section>

      {/* ── FEATURED EDITORIAL HIGHLIGHT ──────────────────────────── */}
      <section className="py-12 border-b border-midgray/40">
        <div className="container-resole">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-3xl bg-gradient-to-r from-cherry/10 via-darkgray to-obsidian border border-cherry/30">
            <div className="space-y-2 max-w-lg">
              <span className="font-mono text-xs text-cherry font-bold uppercase tracking-widest">
                STYLING ADVISORY
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                PLATFORMS, RETROS & STATEMENT LOWS
              </h3>
              <p className="text-xs text-silver leading-relaxed">
                From monochrome Dunk Pandas that anchor tailored cargo fits, to classic vintage Jordans paired with oversized tailoring.
              </p>
            </div>
            <Link
              to="/care-lab"
              className="px-6 py-3 rounded-full bg-cherry-btn text-white font-display font-bold text-xs uppercase tracking-wider hover:bg-cherry-dark transition-colors shrink-0 flex items-center gap-2"
            >
              PRESERVE YOUR ROTATION <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── EDITORIAL IMAGERY ── */}
      <section className="py-12 border-b border-midgray/40">
        <div className="container-resole">
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6" stagger={0.15}>
            <StaggerItem>
              <div className="group relative overflow-hidden rounded-3xl border border-cherry/40">
                <RevealImage src="/images/editorial/baddies-banner.jpg" alt="Cherry pink and chrome editorial sneaker photography" className="aspect-[16/10]" imgClassName="group-hover:scale-110 transition-transform duration-[1400ms]" />
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="group relative overflow-hidden rounded-3xl border border-cherry/40">
                <RevealImage src="/images/details/detail-stitching.jpg" alt="Close-up photograph of precision sneaker stitching" className="aspect-[16/10]" imgClassName="group-hover:scale-110 transition-transform duration-[1400ms]" delay={0.15} />
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* ── FILTER BAR & PRODUCT GRID ─────────────────────────────── */}
      <section className="py-12">
        <div className="container-resole">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-midgray/40">
            <div className="flex flex-wrap items-center gap-3">
              {/* Brand filter */}
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-darkgray border border-cherry/40 rounded-full px-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-cherry cursor-pointer"
              >
                <option value="all">All Brands</option>
                {SNEAKER_BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>

              {/* Size filter */}
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="bg-darkgray border border-cherry/40 rounded-full px-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-cherry cursor-pointer"
              >
                <option value="all">All Sizes</option>
                {SNEAKER_SIZES.map((sz) => (
                  <option key={sz.uk} value={sz.uk}>
                    UK {sz.uk} (US {sz.us})
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-silver">SORT:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-darkgray border border-midgray rounded-full px-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-cherry cursor-pointer"
              >
                <option value="newest">Newest Heat</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSneakers.map((sneaker) => (
              <ProductCard
                key={sneaker.id}
                index={filteredSneakers.indexOf(sneaker)}
                product={sneaker}
                accentColor="cherry"
              />
            ))}
          </div>

          {filteredSneakers.length === 0 && (
            <div className="text-center py-16">
              <p className="font-display font-bold text-xl text-white">
                NO PAIRS FOUND MATCHING THIS FILTER
              </p>
              <button
                onClick={() => {
                  setSelectedBrand('all');
                  setSelectedSize('all');
                }}
                className="mt-4 px-6 py-2.5 rounded-full bg-cherry-btn text-white text-xs font-mono font-bold"
              >
                RESET SELECTION
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
