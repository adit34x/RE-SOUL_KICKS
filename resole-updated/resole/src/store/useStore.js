// RE:SOLE Global Store — Zustand
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // ── Cart ─────────────────────────────────
      cart: [],
      addToCart: (product, size) => {
        const cart = get().cart;
        const existing = cart.find(item => item.id === product.id && item.selectedSize === size);
        if (existing) {
          set({
            cart: cart.map(item =>
              item.id === product.id && item.selectedSize === size
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ cart: [...cart, { ...product, selectedSize: size, quantity: 1 }] });
        }
      },
      removeFromCart: (productId, size) => {
        set({ cart: get().cart.filter(item => !(item.id === productId && item.selectedSize === size)) });
      },
      updateCartQuantity: (productId, size, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, size);
          return;
        }
        set({
          cart: get().cart.map(item =>
            item.id === productId && item.selectedSize === size
              ? { ...item, quantity }
              : item
          ),
        });
      },
      clearCart: () => set({ cart: [] }),
      getCartTotal: () => get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      getCartCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),

      // ── Wishlist ─────────────────────────────
      wishlist: [],
      toggleWishlist: (productId) => {
        const wishlist = get().wishlist;
        if (wishlist.includes(productId)) {
          set({ wishlist: wishlist.filter(id => id !== productId) });
        } else {
          set({ wishlist: [...wishlist, productId] });
        }
      },
      isInWishlist: (productId) => get().wishlist.includes(productId),

      // ── Recently Viewed ──────────────────────
      recentlyViewed: [],
      addRecentlyViewed: (productId) => {
        const recent = get().recentlyViewed.filter(id => id !== productId);
        set({ recentlyViewed: [productId, ...recent].slice(0, 10) });
      },

      // ── Cart Drawer ──────────────────────────
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),

      // ── Search ───────────────────────────────
      isSearchOpen: false,
      setSearchOpen: (open) => set({ isSearchOpen: open }),

      // ── SOLE-MATE ────────────────────────────
      isSoleMateOpen: false,
      setSoleMateOpen: (open) => set({ isSoleMateOpen: open }),
      soleMatePersonality: 'bestie',
      setSoleMatePersonality: (p) => set({ soleMatePersonality: p }),

      // ── Toast Notifications ──────────────────
      toasts: [],
      addToast: (message, type = 'success') => {
        const id = Date.now();
        set({ toasts: [...get().toasts, { id, message, type }] });
        setTimeout(() => {
          set({ toasts: get().toasts.filter(t => t.id !== id) });
        }, 3000);
      },

      // ── Entry flow (BADDIES / BROSKI + demo session) ──
      // identity: 'baddies' | 'broski' | null. A curated starting point only —
      // it never restricts browsing. session is a DEMONSTRATION session
      // (no real authentication): { name, email, demo: true } | null.
      identity: null,
      setIdentity: (identity) => set({ identity }),
      session: null,
      signIn: (session) => set({ session: { ...session, demo: true } }),
      signOut: () => set({ session: null }),

      // ── Order History (demo orders placed during session) ──
      orders: [],
      addOrder: (order) => set({ orders: [order, ...get().orders] }),
      clearOrders: () => set({ orders: [] }),

      // ── Mobile Menu ──────────────────────────
      isMobileMenuOpen: false,
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
    }),
    {
      name: 'resole-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        recentlyViewed: state.recentlyViewed,
        soleMatePersonality: state.soleMatePersonality,
        identity: state.identity,
        session: state.session,
        orders: state.orders,
      }),
    }
  )
);
