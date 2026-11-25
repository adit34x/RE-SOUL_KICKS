import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, Menu, X, Sparkles } from 'lucide-react';
import { useStore } from '../../store/useStore';

const NAV_LINKS = [
  { label: 'SHOP ALL', to: '/shop' },
  { label: 'BADDIES', to: '/baddies' },
  { label: 'BROSKI', to: '/broski' },
  { label: 'CARE LAB', to: '/care-lab' },
  { label: 'SELL YOUR SNEAKERS', to: '/sell' },
];

export default function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const setSearchOpen = useStore((s) => s.setSearchOpen);
  const setMobileMenuOpen = useStore((s) => s.setMobileMenuOpen);
  const isMobileMenuOpen = useStore((s) => s.isMobileMenuOpen);
  const wishlist = useStore((s) => s.wishlist);
  const getCartCount = useStore((s) => s.getCartCount);
  const setCartOpen = useStore((s) => s.setCartOpen);

  const identity = useStore((s) => s.identity);
  const setIdentity = useStore((s) => s.setIdentity);
  const cartCount = getCartCount();
  const wishlistCount = wishlist.length;
  const setSoleMateOpen = useStore((s) => s.setSoleMateOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, setMobileMenuOpen]);

  const isActive = (to) => {
    if (to.includes('?')) {
      return location.pathname + location.search === to;
    }
    return location.pathname === to;
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-obsidian/90 backdrop-blur-xl shadow-lg shadow-black/30 border-b border-midgray'
            : 'bg-gradient-to-b from-obsidian/70 to-transparent'
        }`}
      >
        <div className="container-resole flex items-center justify-between h-[60px] md:h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0" data-hoverable>
            <motion.h1
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="font-display text-2xl md:text-3xl font-bold tracking-tight"
            >
              RE<motion.span className="inline-block text-acid" whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>:</motion.span>SOLE
            </motion.h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`group relative text-sm font-semibold tracking-wide transition-colors duration-200 py-1 ${
                  isActive(link.to) ? 'text-white' : 'text-chrome hover:text-white'
                }`}
              >
                {link.label}
                <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-acid/70 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                {isActive(link.to) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[3px] bg-acid rounded-full shadow-[0_0_10px_var(--color-acid)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1 md:gap-2">
            {/* Theme Toggle Pill */}
            {identity && (
              <button
                onClick={() => setIdentity(identity === 'baddies' ? 'broski' : 'baddies')}
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider transition-all duration-300 ${
                  identity === 'baddies'
                    ? 'bg-cherry/20 border border-cherry/50 text-cherry hover:bg-cherry hover:text-white shadow-sm shadow-cherry/20'
                    : 'bg-electric/20 border border-electric/50 text-electric hover:bg-electric hover:text-white shadow-sm shadow-electric/20'
                }`}
                title="Click to toggle between BADDIES and BROSKI theme"
                aria-label={`Current theme: ${identity}. Click to toggle.`}
                data-hoverable
              >
                <span>{identity === 'baddies' ? '💖 BADDIES' : '⚡ BROSKI'}</span>
                <span className="text-[10px] opacity-70">⇄</span>
              </button>
            )}

            {/* SOLE-MATE AI Trigger */}
            <button
              onClick={() => setSoleMateOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-acid/10 border border-acid/40 text-acid hover:bg-acid hover:text-obsidian transition-all duration-200 text-xs font-mono font-bold tracking-wider"
              aria-label="Open SOLE-MATE AI"
              data-hoverable
            >
              <Sparkles size={14} className="animate-spin-slow" />
              <span className="hidden sm:inline">SOLE-MATE</span>
            </button>

            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-chrome hover:text-white hover:scale-110 transition-all duration-200"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 text-chrome hover:text-white hover:scale-110 transition-all duration-200"
              aria-label="Wishlist"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  initial={{ scale: 0.3 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 600, damping: 12 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-acid text-obsidian text-[10px] font-bold leading-none px-1"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-chrome hover:text-white hover:scale-110 transition-all duration-200"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.3 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 600, damping: 12 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-acid text-obsidian text-[10px] font-bold leading-none px-1"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Account */}
            <Link
              to="/account"
              className="hidden md:block p-2 text-chrome hover:text-white hover:scale-110 transition-all duration-200"
              aria-label="Account"
            >
              <User size={20} />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-chrome hover:text-white hover:scale-110 transition-all duration-200"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-2xl flex flex-col items-center justify-center lg:hidden"
          >
            <nav className="flex flex-col items-center gap-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: i * 0.06, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-2xl font-display font-bold tracking-wide transition-colors duration-200 ${
                      isActive(link.to) ? 'text-acid' : 'text-chrome hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Account link on mobile */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ delay: NAV_LINKS.length * 0.06, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-display font-bold tracking-wide text-chrome hover:text-white hover:scale-110 transition-all duration-200"
                >
                  ACCOUNT
                </Link>
              </motion.div>
              {/* SOLE-MATE AI link on mobile */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ delay: (NAV_LINKS.length + 1) * 0.06, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setSoleMateOpen(true);
                  }}
                  className="flex items-center gap-2 text-2xl font-display font-bold tracking-wide text-acid"
                >
                  <Sparkles size={20} />
                  SOLE-MATE AI
                </button>
              </motion.div>
              {/* Theme toggle on mobile */}
              {identity && (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: (NAV_LINKS.length + 2) * 0.06, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => {
                      setIdentity(identity === 'baddies' ? 'broski' : 'baddies');
                    }}
                    className={`mt-4 px-6 py-2.5 rounded-full text-sm font-mono font-bold tracking-wider transition-all duration-300 ${
                      identity === 'baddies'
                        ? 'bg-cherry/20 border border-cherry/50 text-cherry'
                        : 'bg-electric/20 border border-electric/50 text-electric'
                    }`}
                  >
                    THEME: {identity === 'baddies' ? '💖 BADDIES' : '⚡ BROSKI'} (TAP TO SWITCH)
                  </button>
                </motion.div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
