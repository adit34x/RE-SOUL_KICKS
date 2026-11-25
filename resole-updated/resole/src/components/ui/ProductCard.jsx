import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { SNEAKER_CONDITIONS } from '../../data/products';

const ACCENT_CLASSES = {
  acid: 'text-acid',
  cherry: 'text-cherry',
  electric: 'text-electric',
};

const GLOW = {
  acid: '0 24px 50px -14px rgba(205,255,0,0.35), 0 0 0 1px rgba(205,255,0,0.45)',
  cherry: '0 24px 50px -14px rgba(255,45,120,0.45), 0 0 0 1px rgba(255,45,120,0.55)',
  electric: '0 24px 50px -14px rgba(0,136,255,0.45), 0 0 0 1px rgba(0,136,255,0.55)',
};
const REST = '0 8px 20px -12px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)';

const ProductCard = ({ product, variant = 'default', accentColor = 'acid', index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [burst, setBurst] = useState(0);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const isInWishlist = useStore((state) => state.isInWishlist(product.id));

  const conditionInfo = SNEAKER_CONDITIONS.find((c) => c.value === product.condition);
  const accentClass = ACCENT_CLASSES[accentColor] || ACCENT_CLASSES.acid;
  // Hover image is only used when a verified SECOND image of the same model exists
  // (see src/data/imageMap.js). Otherwise the hover effect is a zoom of the primary.
  const hasSecondImage = product.images && product.images.length > 1;
  const isCompact = variant === 'compact';

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    setBurst((n) => n + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 46, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10 }}
      data-hoverable
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image Container */}
        <motion.div
          animate={{ boxShadow: isHovered ? GLOW[accentColor] || GLOW.acid : REST }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-square overflow-hidden rounded-xl bg-darkgray"
        >
          {/* Primary Image */}
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-focus-within:scale-110"
            loading="lazy"
            decoding="async"
          />

          {/* Secondary Image — fades in on hover */}
          {hasSecondImage && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate`}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isHovered ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
              }`}
              loading="lazy"
              decoding="async"
            />
          )}

          {/* Wishlist Button — pops and bursts when toggled */}
          <motion.button
            onClick={handleWishlistClick}
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.8 }}
            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-obsidian/80 backdrop-blur-sm"
            aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={isInWishlist}
            data-hoverable
          >
            <AnimatePresence>
              {isInWishlist && burst > 0 && (
                <motion.span
                  key={burst}
                  initial={{ scale: 0.4, opacity: 0.9 }}
                  animate={{ scale: 2.4, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-cherry"
                />
              )}
            </AnimatePresence>
            <motion.span
              key={`${isInWishlist}-${burst}`}
              initial={burst > 0 ? { scale: 0.5, rotate: -20 } : false}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 12 }}
              className="flex"
            >
              <Heart
                className={`h-[18px] w-[18px] transition-colors duration-300 ${
                  isInWishlist ? 'fill-cherry text-cherry' : 'text-white'
                }`}
              />
            </motion.span>
          </motion.button>

          {/* Sizes on Hover — staggered reveal */}
          {!isCompact && product.sizes && product.sizes.length > 0 && (
            <motion.div
              initial={false}
              animate={isHovered ? 'show' : 'hide'}
              variants={{
                show: { opacity: 1, y: 0, transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
                hide: { opacity: 0, y: 18 },
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-0 left-0 right-0 flex flex-wrap gap-1.5 bg-gradient-to-t from-obsidian/95 to-transparent p-3 pt-10"
            >
              {product.sizes.map((size) => (
                <motion.span
                  key={size}
                  variants={{ show: { opacity: 1, y: 0, scale: 1 }, hide: { opacity: 0, y: 8, scale: 0.9 } }}
                  className="rounded-md border border-white/10 bg-midgray/90 px-2 py-0.5 font-mono text-[10px] text-chrome backdrop-blur-sm"
                >
                  UK {size}
                </motion.span>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Product Info */}
        <div className={`mt-3 ${isCompact ? 'space-y-0.5' : 'space-y-1'}`}>
          {/* Brand */}
          <p className="font-mono text-xs uppercase tracking-wider text-silver transition-colors duration-300 group-hover:text-chrome">
            {product.brand}
          </p>

          {/* Name */}
          <h3
            className={`font-display font-bold leading-tight text-white transition-colors duration-300 group-hover:text-white ${
              isCompact ? 'text-sm' : 'text-lg'
            }`}
          >
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className={`font-bold ${isCompact ? 'text-base' : 'text-xl'} ${accentClass}`}>
              {product.currency}{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-silver line-through">
                {product.currency}{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Badges */}
          {!isCompact && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {/* Condition Badge */}
              {conditionInfo && (
                <span className="rounded-full border border-white/15 bg-midgray px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wide text-chrome">
                  {conditionInfo.label}
                </span>
              )}

              {/* Inspected Badge */}
              {product.inspected && (
                <span className="rounded-full border border-acid/50 bg-acid/15 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wide text-acid">
                  ✓ Verified
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
