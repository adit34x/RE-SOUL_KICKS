import { useStore } from '../store/useStore';
import { sneakers } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function WishlistPage() {
  const wishlist = useStore((s) => s.wishlist);

  const favoritedSneakers = sneakers.filter((s) => wishlist.includes(s.id));

  return (
    <div className="min-h-screen bg-obsidian text-white pt-24 pb-24">
      {/* ── HEADER ──────────────────────────────────────────────── */}
      <div className="border-b border-midgray bg-charcoal/30 py-12 mb-8">
        <div className="container-resole">
          <span className="font-mono text-xs uppercase tracking-widest text-cherry">
            SAVED HEAT
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white mt-1">
            YOUR WISHLIST
          </h1>
          <p className="text-silver text-sm sm:text-base mt-2">
            Keep track of grails you're eyeing before someone else snatches them up.
          </p>
        </div>
      </div>

      <div className="container-resole">
        {favoritedSneakers.length === 0 ? (
          <div className="text-center py-20 bg-darkgray/30 rounded-3xl border border-midgray p-8 space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-cherry/10 text-cherry border border-cherry/30 flex items-center justify-center mx-auto">
              <Heart size={28} />
            </div>
            <h3 className="font-display font-bold text-2xl text-white">
              YOUR WISHLIST IS CLEAN.
            </h3>
            <p className="text-xs sm:text-sm text-silver">
              Hit the heart icon on any sneaker in the catalog to pin it to your saved rotation.
            </p>
            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid-dark transition-all"
              >
                EXPLORE MARKETPLACE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {favoritedSneakers.map((sneaker) => (
              <ProductCard key={sneaker.id} product={sneaker} accentColor="cherry" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
