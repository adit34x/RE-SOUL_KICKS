import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStore } from './store/useStore';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import ToastContainer from './components/ui/ToastContainer';
import SoleMateAssistant from './components/solemate/SoleMateAssistant';
import SneakerCursor from './components/ui/SneakerCursor';
import SearchOverlay from './components/search/SearchOverlay';
import ScrollToTop from './components/ui/ScrollToTop';
import EntryGate from './components/ui/EntryGate';

const Home = lazy(() => import('./pages/Home'));
const ShopAll = lazy(() => import('./pages/ShopAll'));
const Baddies = lazy(() => import('./pages/Baddies'));
const Broski = lazy(() => import('./pages/Broski'));
const CareLab = lazy(() => import('./pages/CareLab'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const SellSneakers = lazy(() => import('./pages/SellSneakers'));
const Account = lazy(() => import('./pages/Account'));
const Wishlist = lazy(() => import('./pages/WishlistPage'));
const Welcome = lazy(() => import('./pages/Welcome'));
const Login = lazy(() => import('./pages/Login'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const PolicyPending = lazy(() => import('./pages/PolicyPending'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-obsidian">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-acid border-t-transparent rounded-full animate-spin" />
        <p className="text-silver font-mono text-sm tracking-wider">LOADING...</p>
      </div>
    </div>
  );
}

// Main website (everything behind the BADDIES / BROSKI entry flow)
function MainSite() {
  const location = useLocation();
  return (
    <EntryGate>
      <Header />
      <main className="min-h-screen">
        <Suspense fallback={<PageLoader />}>
          {/* Keyed by path so every page gets an entrance animation */}
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<ShopAll />} />
              <Route path="/baddies" element={<Baddies />} />
              <Route path="/broski" element={<Broski />} />
              <Route path="/care-lab" element={<CareLab />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/sell" element={<SellSneakers />} />
              <Route path="/account" element={<Account />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/faqs" element={<FAQ />} />
              <Route path="/faq" element={<Navigate to="/faqs" replace />} />
              <Route path="/contact" element={<Contact />} />
              {/* Delivery & returns details live in the FAQ */}
              <Route path="/shipping" element={<Navigate to="/faqs#orders-delivery" replace />} />
              <Route path="/returns" element={<Navigate to="/faqs#returns-refunds" replace />} />
              <Route path="/privacy" element={<PolicyPending kind="privacy" />} />
              <Route path="/terms" element={<PolicyPending kind="terms" />} />
            </Routes>
          </motion.div>
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <SoleMateAssistant />
    </EntryGate>
  );
}

export default function App() {
  const identity = useStore((s) => s.identity);

  useEffect(() => {
    if (identity === 'baddies') {
      document.documentElement.setAttribute('data-theme', 'baddies');
    } else if (identity === 'broski') {
      document.documentElement.setAttribute('data-theme', 'broski');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [identity]);

  return (
    <>
      <ScrollToTop />
      <SneakerCursor />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/*" element={<MainSite />} />
        </Routes>
      </Suspense>
      <ToastContainer />
    </>
  );
}
