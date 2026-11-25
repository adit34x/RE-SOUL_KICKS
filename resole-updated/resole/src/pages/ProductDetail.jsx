import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Share2,
  ArrowLeft,
  Box,
} from 'lucide-react';
import { sneakers, SNEAKER_CONDITIONS } from '../data/products';
import { useStore } from '../store/useStore';
import ProductCard from '../components/ui/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const isInWishlist = useStore((s) => s.isInWishlist(id));
  const setCartOpen = useStore((s) => s.setCartOpen);
  const addToast = useStore((s) => s.addToast);
  const addRecentlyViewed = useStore((s) => s.addRecentlyViewed);

  // Find product
  const product = sneakers.find((s) => s.id === id) || sneakers[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      setSelectedSize(product.sizes?.[0] || null);
      setActiveImageIndex(0);
      window.scrollTo(0, 0);
    }
  }, [id, product]);

  const conditionMeta = SNEAKER_CONDITIONS.find((c) => c.value === product.condition);

  const handleAddToCart = () => {
    if (!selectedSize) {
      addToast('Please select a size first!', 'warning');
      return;
    }
    addToCart(product, selectedSize);
    setCartOpen(true);
    addToast(`Added ${product.name} (UK ${selectedSize}) to rotation!`, 'success');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out this verified ${product.name} on RE:SOLE!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      addToast('Product link copied to clipboard!', 'info');
    }
  };

  // Similar recommendations
  const similarSneakers = sneakers
    .filter((s) => s.id !== product.id && (s.brand === product.brand || s.tags?.some((t) => product.tags?.includes(t))))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-obsidian text-white pt-24 pb-24">
      <div className="container-resole">
        {/* ── BREADCRUMBS & BACK BUTTON ────────────────────────────── */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-midgray/40 text-xs font-mono text-silver">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> BACK
          </button>
          <div className="flex items-center gap-2">
            <Link to="/shop" className="hover:text-acid">
              SHOP
            </Link>
            <span>/</span>
            <span className="text-white uppercase truncate max-w-xs">{product.brand}</span>
            <span>/</span>
            <span className="text-acid uppercase truncate max-w-xs">{product.name}</span>
          </div>
        </div>

        {/* ── MAIN PRODUCT SECTION (2-COL) ─────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* LEFT: IMAGE GALLERY (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary Large Image */}
            <div className="relative aspect-square sm:aspect-[4/3] rounded-3xl overflow-hidden bg-darkgray border border-midgray shadow-2xl">
              <img
                src={product.images?.[activeImageIndex] || product.images?.[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {/* Wishlist Button Overlay */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 p-3 rounded-full bg-obsidian/75 backdrop-blur-md border border-midgray hover:scale-110 transition-all"
                aria-label="Toggle Wishlist"
              >
                <Heart
                  size={20}
                  className={isInWishlist ? 'fill-cherry text-cherry' : 'text-white'}
                />
              </button>

              {/* Verified inspection badge */}
              {product.inspected && (
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-acid/20 backdrop-blur-md border border-acid/50 text-acid font-mono text-xs font-bold">
                  <ShieldCheck size={14} />
                  <span>VERIFIED AUTHENTIC</span>
                </div>
              )}
            </div>

            {/* Thumbnail Navigation */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 bg-darkgray shrink-0 transition-all ${
                      activeImageIndex === idx ? 'border-acid scale-105' : 'border-midgray opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Angle ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Honest Demo Data Label */}
            <div className="p-4 rounded-2xl bg-darkgray/40 border border-midgray text-xs font-mono text-silver space-y-1">
              <div className="flex items-center gap-2 text-acid font-bold">
                <AlertCircle size={15} />
                <span>DEMONSTRATION LISTING & VERIFICATION DATA</span>
              </div>
              <p>
                Sample product and inspection specifications. In production, physical macro photos of the actual listed unit are captured during RE:SOLE intake.
              </p>
            </div>
          </div>

          {/* RIGHT: DETAILS, SIZES & CART (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-silver">
                {product.brand} • {product.category?.toUpperCase() || 'LIFESTYLE'}
              </span>
              <h1 className="font-display font-black text-3xl sm:text-4xl text-white mt-1 leading-tight">
                {product.name}
              </h1>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 mt-4">
                <span className="font-mono font-black text-3xl sm:text-4xl text-acid">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="font-mono text-base text-silver line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-midgray text-silver border border-midgray">
                  INC. TAXES
                </span>
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-3 pt-4 border-t border-midgray/40">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  SELECT SNEAKER SIZE (UK)
                </span>
                <span className="font-mono text-[11px] text-silver">TRUE TO SIZE</span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {product.sizes?.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-3 rounded-xl font-mono text-xs font-bold transition-all ${
                      selectedSize === sz
                        ? 'bg-acid text-obsidian shadow-lg shadow-acid/20 scale-105'
                        : 'bg-darkgray border border-midgray text-silver hover:border-white hover:text-white'
                    }`}
                  >
                    UK {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 rounded-full bg-acid text-obsidian font-display font-black text-sm tracking-wider uppercase hover:bg-acid-dark transition-all flex items-center justify-center gap-2 shadow-xl shadow-acid/20"
                data-hoverable
              >
                <ShoppingBag size={18} />
                ADD TO ROTATION • ₹{product.price.toLocaleString('en-IN')}
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`flex-1 py-3 rounded-full border text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                    isInWishlist
                      ? 'border-cherry bg-cherry/10 text-cherry'
                      : 'border-midgray bg-darkgray text-silver hover:text-white'
                  }`}
                >
                  <Heart size={16} className={isInWishlist ? 'fill-cherry' : ''} />
                  {isInWishlist ? 'IN WISHLIST' : 'SAVE TO WISHLIST'}
                </button>

                <button
                  onClick={handleShare}
                  className="px-4 py-3 rounded-full border border-midgray bg-darkgray text-silver hover:text-white transition-colors"
                  aria-label="Share product"
                >
                  <Share2 size={16} />
                </button>
              </div>
            </div>

            {/* ── VERIFIED CONDITION REPORT ────────────────────────── */}
            <div className="rounded-2xl bg-darkgray border border-midgray p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-midgray/60">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-acid" />
                  <span className="font-display font-bold text-sm text-white">
                    INSPECTION & CONDITION REPORT
                  </span>
                </div>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-midgray text-acid uppercase font-bold">
                  {conditionMeta?.label || product.condition}
                </span>
              </div>

              <div className="space-y-2.5 text-xs font-mono text-silver">
                <div className="flex justify-between">
                  <span className="text-silver">Outsole Wear:</span>
                  <span className="text-white font-medium">{product.conditionReport?.sole || 'Minimal wear'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-silver">Upper Creasing:</span>
                  <span className="text-white font-medium">{product.conditionReport?.upper || 'Clean, no scuffs'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-silver">Original Laces:</span>
                  <span className="text-white font-medium">{product.conditionReport?.laces || 'Included'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-silver">Original Box:</span>
                  <span className="text-white font-medium">{product.conditionReport?.box || 'Included'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-silver">Seller Status:</span>
                  <span className="text-acid font-bold">{product.seller}</span>
                </div>
              </div>
            </div>

            {/* Delivery & Assurance */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono text-silver">
              <div className="p-3 rounded-xl bg-darkgray border border-midgray/50 flex items-start gap-2">
                <Truck size={16} className="text-acid shrink-0 mt-0.5" />
                <span>Express courier dispatch in 24 hours</span>
              </div>
              <div className="p-3 rounded-xl bg-darkgray border border-midgray/50 flex items-start gap-2">
                <RotateCcw size={16} className="text-acid shrink-0 mt-0.5" />
                <span>48-Hour authenticity refund guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── SIMILAR SNEAKERS RECOMMENDATION ─────────────────────── */}
        {similarSneakers.length > 0 && (
          <div className="mt-24 pt-16 border-t border-midgray/40">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-acid">
                  CURATED RECOMMENDATIONS
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-white mt-1">
                  MORE HEAT FOR YOUR ROTATION
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarSneakers.map((s) => (
                <ProductCard key={s.id} product={s} accentColor="acid" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
