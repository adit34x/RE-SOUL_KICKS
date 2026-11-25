import { useState, useEffect, useRef, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { sneakers, careProducts } from '../../data/products';
import ProductCard from '../ui/ProductCard';

const SearchOverlay = () => {
  const isSearchOpen = useStore((state) => state.isSearchOpen);
  const setSearchOpen = useStore((state) => state.setSearchOpen);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  // Auto-focus on open
  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      // Slight delay so the animation can start before focus
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    if (isSearchOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isSearchOpen, setSearchOpen]);

  // Search results
  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const matchedSneakers = sneakers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.brand.toLowerCase().includes(q)
    );

    const matchedCare = careProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.subtitle && p.subtitle.toLowerCase().includes(q))
      )
      .map((p) => ({
        ...p,
        // Normalize care products to share the same shape as sneakers for ProductCard
        images: [p.image],
        sizes: [],
        condition: null,
        inspected: false,
      }));

    return [...matchedSneakers, ...matchedCare];
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex flex-col bg-obsidian/95 backdrop-blur-xl"
        >
          {/* Close Button */}
          <div className="flex justify-end p-6">
            <button
              onClick={() => setSearchOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-midgray/50 text-silver transition-colors hover:bg-midgray hover:text-white"
              data-hoverable
              aria-label="Close search"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Search Input */}
          <div className="mx-auto w-full max-w-3xl px-6 pt-8">
            <div className="relative">
              <Search className="absolute left-0 top-1/2 h-7 w-7 -translate-y-1/2 text-midgray" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH SNEAKERS..."
                className="w-full border-b-2 border-midgray bg-transparent pb-4 pl-12 font-display text-3xl text-white placeholder-midgray outline-none transition-colors focus:border-acid"
              />
            </div>
          </div>

          {/* Results */}
          <div className="mx-auto w-full max-w-5xl flex-1 overflow-y-auto px-6 py-10">
            {query.trim() && results.length === 0 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center font-display text-xl text-silver"
              >
                NAH, NOTHING MATCHED THAT SEARCH.
              </motion.p>
            )}

            {results.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
              >
                {results.map((product) => (
                  <div key={product.id} onClick={() => setSearchOpen(false)}>
                    <ProductCard product={product} variant="compact" />
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
