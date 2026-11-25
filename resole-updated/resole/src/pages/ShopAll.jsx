import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, SlidersHorizontal, Search, RotateCcw } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import {
  sneakers,
  SNEAKER_BRANDS,
  SNEAKER_CONDITIONS,
  SNEAKER_SIZES,
  MATERIALS,
} from '../data/products';

export default function ShopAll() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedConditions, setSelectedConditions] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [priceRange, setPriceRange] = useState('all'); // 'all' | 'under4k' | '4k-7k' | 'above7k'
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'price-asc' | 'price-desc' | 'popular'
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Toggle helpers
  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleCondition = (cond) => {
    setSelectedConditions((prev) =>
      prev.includes(cond) ? prev.filter((c) => c !== cond) : [...prev, cond]
    );
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedBrands([]);
    setSelectedSizes([]);
    setSelectedConditions([]);
    setSelectedMaterial('');
    setPriceRange('all');
    setSortBy('newest');
  };

  const hasActiveFilters =
    searchQuery ||
    selectedBrands.length > 0 ||
    selectedSizes.length > 0 ||
    selectedConditions.length > 0 ||
    selectedMaterial ||
    priceRange !== 'all';

  // Filter and sort logic
  const filteredSneakers = useMemo(() => {
    return sneakers
      .filter((item) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesName = item.name.toLowerCase().includes(q);
          const matchesBrand = item.brand.toLowerCase().includes(q);
          if (!matchesName && !matchesBrand) return false;
        }

        // Brands
        if (selectedBrands.length > 0 && !selectedBrands.includes(item.brand)) {
          return false;
        }

        // Sizes
        if (selectedSizes.length > 0) {
          const hasMatchingSize = item.sizes?.some((s) => selectedSizes.includes(s));
          if (!hasMatchingSize) return false;
        }

        // Conditions
        if (
          selectedConditions.length > 0 &&
          !selectedConditions.includes(item.condition)
        ) {
          return false;
        }

        // Material
        if (selectedMaterial && item.material !== selectedMaterial) {
          return false;
        }

        // Price range
        if (priceRange === 'under4k' && item.price >= 4000) return false;
        if (priceRange === '4k-7k' && (item.price < 4000 || item.price > 7000)) return false;
        if (priceRange === 'above7k' && item.price <= 7000) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'popular') return (b.popularity || 0) - (a.popularity || 0);
        // default newest
        return new Date(b.addedDate || '2026-01-01') - new Date(a.addedDate || '2026-01-01');
      });
  }, [
    searchQuery,
    selectedBrands,
    selectedSizes,
    selectedConditions,
    selectedMaterial,
    priceRange,
    sortBy,
  ]);

  return (
    <div className="min-h-screen bg-obsidian text-white pt-24 pb-20">
      {/* ── HEADER BANNER ────────────────────────────────────────── */}
      <div className="border-b border-midgray bg-charcoal/30 py-12 mb-8">
        <div className="container-resole">
          <span className="font-mono text-xs uppercase tracking-widest text-acid">
            ALL ROTATIONS
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white mt-1">
            SHOP ALL SNEAKERS
          </h1>
          <p className="text-silver text-sm sm:text-base mt-2 max-w-xl">
            Every pair inspected, certified, and authenticated. Explore authentic Grails, Dunks, Jordans, and daily heat.
          </p>
        </div>
      </div>

      <div className="container-resole">
        {/* ── CONTROLS BAR (SEARCH, SORT, MOBILE FILTER) ───────────── */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 pb-4 border-b border-midgray/40">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-silver" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by model or brand (e.g. Jordan, Dunk, 550)..."
              className="w-full bg-darkgray border border-midgray rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder-silver/60 focus:outline-none focus:border-acid font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-silver hover:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-full bg-darkgray border border-midgray text-silver text-xs font-mono font-bold hover:text-white hover:border-acid"
            >
              <SlidersHorizontal size={14} />
              FILTERS {hasActiveFilters && `(ACTIVE)`}
            </button>

            {/* Sort Select */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-silver hidden sm:inline">SORT:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-darkgray border border-midgray rounded-full px-4 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-acid cursor-pointer"
              >
                <option value="newest">Newest Drops</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>
        </div>

        {/* ── ACTIVE FILTER PILLS ──────────────────────────────────── */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs font-mono">
            <span className="text-silver">ACTIVE:</span>
            {selectedBrands.map((b) => (
              <button
                key={b}
                onClick={() => toggleBrand(b)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-darkgray border border-acid/40 text-acid text-xs hover:border-acid"
              >
                {b} <X size={12} />
              </button>
            ))}
            {selectedSizes.map((s) => (
              <button
                key={s}
                onClick={() => toggleSize(s)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-darkgray border border-acid/40 text-acid text-xs hover:border-acid"
              >
                UK {s} <X size={12} />
              </button>
            ))}
            {selectedConditions.map((c) => (
              <button
                key={c}
                onClick={() => toggleCondition(c)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-darkgray border border-acid/40 text-acid text-xs hover:border-acid"
              >
                {c.toUpperCase()} <X size={12} />
              </button>
            ))}
            {selectedMaterial && (
              <button
                onClick={() => setSelectedMaterial('')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-darkgray border border-acid/40 text-acid text-xs hover:border-acid"
              >
                {selectedMaterial} <X size={12} />
              </button>
            )}
            {priceRange !== 'all' && (
              <button
                onClick={() => setPriceRange('all')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-darkgray border border-acid/40 text-acid text-xs hover:border-acid"
              >
                {priceRange === 'under4k' && 'Under ₹4,000'}
                {priceRange === '4k-7k' && '₹4,000 - ₹7,000'}
                {priceRange === 'above7k' && 'Above ₹7,000'}
                <X size={12} />
              </button>
            )}
            <button
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 text-silver hover:text-white underline ml-2"
            >
              <RotateCcw size={12} /> Clear all
            </button>
          </div>
        )}

        {/* ── MAIN CONTENT GRID WITH SIDEBAR ──────────────────────── */}
        <div className="flex gap-8 items-start">
          {/* DESKTOP FILTER SIDEBAR */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-6 bg-darkgray/30 p-5 rounded-2xl border border-midgray">
            <div className="flex items-center justify-between pb-3 border-b border-midgray">
              <span className="font-display font-bold text-sm tracking-wider uppercase text-white flex items-center gap-2">
                <Filter size={14} className="text-acid" /> FILTERS
              </span>
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="font-mono text-[10px] text-silver hover:text-acid"
                >
                  RESET
                </button>
              )}
            </div>

            {/* BRANDS */}
            <div>
              <h4 className="font-mono text-xs text-silver uppercase tracking-wider mb-2.5">
                BRANDS
              </h4>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {SNEAKER_BRANDS.map((brand) => (
                  <label
                    key={brand}
                    className="flex items-center gap-2.5 text-xs text-silver hover:text-white cursor-pointer py-0.5"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="rounded border-midgray bg-darkgray text-acid focus:ring-0 cursor-pointer"
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* SIZES */}
            <div>
              <h4 className="font-mono text-xs text-silver uppercase tracking-wider mb-2.5">
                SIZES (UK)
              </h4>
              <div className="grid grid-cols-4 gap-1.5">
                {SNEAKER_SIZES.map((sz) => (
                  <button
                    key={sz.uk}
                    onClick={() => toggleSize(sz.uk)}
                    className={`py-1.5 rounded-lg font-mono text-xs font-semibold transition-all ${
                      selectedSizes.includes(sz.uk)
                        ? 'bg-acid text-obsidian font-bold'
                        : 'bg-darkgray text-silver border border-midgray hover:text-white hover:border-silver'
                    }`}
                  >
                    {sz.uk}
                  </button>
                ))}
              </div>
            </div>

            {/* CONDITION */}
            <div>
              <h4 className="font-mono text-xs text-silver uppercase tracking-wider mb-2.5">
                CONDITION
              </h4>
              <div className="space-y-1.5">
                {SNEAKER_CONDITIONS.map((cond) => (
                  <label
                    key={cond.value}
                    className="flex items-center gap-2.5 text-xs text-silver hover:text-white cursor-pointer py-0.5"
                  >
                    <input
                      type="checkbox"
                      checked={selectedConditions.includes(cond.value)}
                      onChange={() => toggleCondition(cond.value)}
                      className="rounded border-midgray bg-darkgray text-acid focus:ring-0 cursor-pointer"
                    />
                    <span>{cond.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* PRICE RANGE */}
            <div>
              <h4 className="font-mono text-xs text-silver uppercase tracking-wider mb-2.5">
                PRICE RANGE
              </h4>
              <div className="space-y-1.5">
                {[
                  { id: 'all', label: 'All Prices' },
                  { id: 'under4k', label: 'Under ₹4,000' },
                  { id: '4k-7k', label: '₹4,000 - ₹7,000' },
                  { id: 'above7k', label: 'Above ₹7,000' },
                ].map((tier) => (
                  <label
                    key={tier.id}
                    className="flex items-center gap-2.5 text-xs text-silver hover:text-white cursor-pointer py-0.5"
                  >
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === tier.id}
                      onChange={() => setPriceRange(tier.id)}
                      className="border-midgray bg-darkgray text-acid focus:ring-0 cursor-pointer"
                    />
                    <span>{tier.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* MATERIAL */}
            <div>
              <h4 className="font-mono text-xs text-silver uppercase tracking-wider mb-2.5">
                MATERIAL
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {MATERIALS.map((mat) => (
                  <button
                    key={mat}
                    onClick={() => setSelectedMaterial(selectedMaterial === mat ? '' : mat)}
                    className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-all ${
                      selectedMaterial === mat
                        ? 'bg-acid text-obsidian font-bold'
                        : 'bg-darkgray text-silver border border-midgray hover:text-white'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* PRODUCT GRID / RESULTS */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-silver">
                SHOWING <strong className="text-white">{filteredSneakers.length}</strong> VERIFIED PAIRS
              </span>
            </div>

            {filteredSneakers.length === 0 ? (
              <div className="text-center py-20 bg-darkgray/30 rounded-2xl border border-midgray p-8 space-y-4">
                <h3 className="font-display font-bold text-2xl text-white">
                  NAH, NOTHING MATCHED THAT SEARCH.
                </h3>
                <p className="text-sm text-silver max-w-sm mx-auto">
                  Try adjusting your filters, searching for a different silhouette, or reset everything.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid-dark"
                >
                  RESET FILTERS
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSneakers.map((sneaker) => (
                  <ProductCard key={sneaker.id} product={sneaker} accentColor="acid" />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ── MOBILE FILTER DRAWER ─────────────────────────────────── */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute inset-x-0 bottom-0 max-h-[85vh] bg-obsidian border-t border-midgray rounded-t-3xl p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-midgray">
                <h3 className="font-display font-bold text-lg text-white">FILTERS</h3>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 text-silver hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="py-4 space-y-6">
                {/* Brand Selection */}
                <div>
                  <h4 className="font-mono text-xs text-silver uppercase mb-2">BRANDS</h4>
                  <div className="flex flex-wrap gap-2">
                    {SNEAKER_BRANDS.map((brand) => (
                      <button
                        key={brand}
                        onClick={() => toggleBrand(brand)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono ${
                          selectedBrands.includes(brand)
                            ? 'bg-acid text-obsidian font-bold'
                            : 'bg-darkgray text-silver border border-midgray'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div>
                  <h4 className="font-mono text-xs text-silver uppercase mb-2">SIZES (UK)</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {SNEAKER_SIZES.map((sz) => (
                      <button
                        key={sz.uk}
                        onClick={() => toggleSize(sz.uk)}
                        className={`py-2 rounded-lg text-xs font-mono font-bold ${
                          selectedSizes.includes(sz.uk)
                            ? 'bg-acid text-obsidian'
                            : 'bg-darkgray text-silver border border-midgray'
                        }`}
                      >
                        {sz.uk}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-midgray flex gap-3">
                <button
                  onClick={clearAllFilters}
                  className="flex-1 py-3 rounded-full border border-midgray text-silver font-mono text-xs"
                >
                  RESET
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex-1 py-3 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase"
                >
                  APPLY ({filteredSneakers.length})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
