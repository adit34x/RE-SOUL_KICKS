import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  ShoppingBag,
  Heart,
  Settings,
  Sparkles,
  Package,
  ShieldCheck,
  CreditCard,
  LogOut,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';
import { sneakers, careProducts, soleMatePersonalities } from '../data/products';
import { useNavigate } from 'react-router-dom';

export default function Account() {
  const wishlist = useStore((s) => s.wishlist);
  const personality = useStore((s) => s.soleMatePersonality);
  const setPersonality = useStore((s) => s.setSoleMatePersonality);
  const setSoleMateOpen = useStore((s) => s.setSoleMateOpen);
  const addToast = useStore((s) => s.addToast);
  const session = useStore((s) => s.session);
  const orders = useStore((s) => s.orders);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'listings' | 'preferences' | 'security'
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [loginMode, setLoginMode] = useState('login'); // 'login' | 'register'

  // Default demonstration profile (Adit Sengupta)
  const [profile, setProfile] = useState({
    name: session?.name || 'Adit Sengupta',
    handle: '@aditkicks',
    email: session?.email || 'adit@resole.club',
    phone: '+91 98201 12345',
    tier: 'COLLECTOR CLUB VIP',
    storeCredits: 3450,
  });

  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'AS';

  // Mock listings
  const mockListings = [
    {
      id: 'LIST-4401',
      model: 'Nike Dunk Low Panda',
      size: 'UK 8',
      askingPrice: 4299,
      status: 'ACTIVE ON MARKETPLACE',
      views: 142,
    },
  ];

  return (
    <div className="min-h-screen bg-obsidian text-white pt-24 pb-24">
      {/* ── TOP HEADER / PROFILE BANNER ──────────────────────────── */}
      <div className="border-b border-midgray bg-charcoal/30 py-12">
        <div className="container-resole">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-acid to-white text-obsidian flex items-center justify-center font-display font-black text-2xl shadow-xl shadow-acid/15">
                {initials}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="font-display font-black text-2xl sm:text-3xl text-white">
                    {profile.name}
                  </h1>
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-acid/20 text-acid font-bold border border-acid/40">
                    {profile.tier}
                  </span>
                </div>
                <p className="font-mono text-xs text-silver">
                  {profile.handle} • {profile.email}
                </p>
              </div>
            </div>

            {/* Demo sign-out (returns to the BADDIES / BROSKI entry flow) */}
            <button
              onClick={() => {
                // The Welcome page clears the session once it has mounted, so the
                // entry guard can't redirect to /login mid-navigation.
                navigate('/welcome', { state: { signOut: true } });
              }}
              className="flex items-center gap-2 self-start rounded-full border border-chrome/40 px-4 py-2 font-mono text-xs font-bold text-chrome hover:border-acid hover:text-acid md:order-last"
            >
              <LogOut size={14} /> SIGN OUT (DEMO)
            </button>

            {/* Store Credit Pill */}
            <div className="flex items-center gap-4 bg-darkgray/80 p-4 rounded-2xl border border-midgray">
              <div>
                <span className="text-[10px] font-mono text-silver uppercase block">RE:SOLE STORE CREDITS</span>
                <span className="font-mono font-black text-2xl text-acid">
                  ₹{profile.storeCredits.toLocaleString('en-IN')}
                </span>
              </div>
              <Link
                to="/sell"
                className="px-4 py-2 rounded-xl bg-acid/15 text-acid font-mono text-xs font-bold hover:bg-acid hover:text-obsidian transition-colors"
              >
                + EARN CREDITS
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container-resole mt-8">
        {/* ── NAVIGATION TABS ──────────────────────────────────────── */}
        <div className="flex border-b border-midgray overflow-x-auto gap-2 pb-px mb-8 font-mono text-xs">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-4 font-bold tracking-wider transition-colors border-b-2 whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'orders' ? 'border-acid text-acid' : 'border-transparent text-silver hover:text-white'
            }`}
          >
            <Package size={15} /> ORDER HISTORY
          </button>

          <button
            onClick={() => setActiveTab('listings')}
            className={`pb-3 px-4 font-bold tracking-wider transition-colors border-b-2 whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'listings' ? 'border-acid text-acid' : 'border-transparent text-silver hover:text-white'
            }`}
          >
            <ShoppingBag size={15} /> SELLER DASHBOARD
          </button>

          <button
            onClick={() => setActiveTab('preferences')}
            className={`pb-3 px-4 font-bold tracking-wider transition-colors border-b-2 whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'preferences' ? 'border-acid text-acid' : 'border-transparent text-silver hover:text-white'
            }`}
          >
            <Sparkles size={15} /> SOLE-MATE AI PREFERENCES
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`pb-3 px-4 font-bold tracking-wider transition-colors border-b-2 whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'security' ? 'border-acid text-acid' : 'border-transparent text-silver hover:text-white'
            }`}
          >
            <Settings size={15} /> SETTINGS
          </button>
        </div>

        {/* ── TAB CONTENT ─────────────────────────────────────────── */}
        <div>
          {/* TAB 1: ORDERS */}
          {activeTab === 'orders' && (
            <div>
              {orders.length === 0 ? (
                <div className="p-12 rounded-3xl bg-darkgray/50 border border-midgray text-center space-y-4 max-w-xl mx-auto my-8">
                  <div className="w-16 h-16 rounded-2xl bg-darkgray border border-midgray flex items-center justify-center mx-auto text-silver">
                    <Package size={28} />
                  </div>
                  <h3 className="font-display font-black text-xl text-white uppercase">NO ORDERS YET</h3>
                  <p className="text-silver text-xs sm:text-sm max-w-md mx-auto">
                    Your rotation history is clean. Find your next pre-owned grail or pick up a Care Lab essential to kickstart your collection.
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/shop"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid-dark transition-all"
                    >
                      EXPLORE THE MARKETPLACE
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-w-4xl">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-5 rounded-2xl bg-darkgray border border-midgray flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-silver/40 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={order.image}
                          alt={order.item}
                          className="w-16 h-16 rounded-xl object-cover bg-obsidian shrink-0 border border-midgray"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-silver">ORDER #{order.id}</span>
                            <span className="text-silver">•</span>
                            <span className="font-mono text-xs text-silver">{order.date}</span>
                          </div>
                          <h4 className="font-display font-bold text-base text-white mt-0.5">
                            {order.item}
                          </h4>
                          <p className="font-mono text-xs text-silver">Size: {order.size}</p>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-midgray/50">
                        <span className="font-mono font-bold text-sm text-acid">
                          ₹{order.price.toLocaleString('en-IN')}
                        </span>
                        <span className={`font-mono text-[11px] font-bold mt-1 ${order.statusColor || 'text-acid'}`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SELLER DASHBOARD */}
          {activeTab === 'listings' && (
            <div className="space-y-6 max-w-4xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">Your Listed Pairs</h3>
                  <p className="text-xs text-silver font-mono mt-0.5">Pairs currently undergoing inspection or listed for buyers</p>
                </div>
                <Link
                  to="/sell"
                  className="px-5 py-2.5 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid-dark"
                >
                  + LIST NEW SNEAKER
                </Link>
              </div>

              {mockListings.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl bg-darkgray border border-midgray flex items-center justify-between"
                >
                  <div>
                    <span className="font-mono text-xs text-silver">{item.id}</span>
                    <h4 className="font-display font-bold text-base text-white">{item.model}</h4>
                    <p className="font-mono text-xs text-silver">Size: {item.size} • {item.views} Views</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-bold text-base text-acid">
                      ₹{item.askingPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="font-mono text-[10px] block text-acid bg-acid/10 px-2 py-0.5 rounded mt-1">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: SOLE-MATE AI PREFERENCES */}
          {activeTab === 'preferences' && (
            <div className="max-w-2xl bg-darkgray border border-midgray rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display font-bold text-xl text-white">SOLE-MATE AI Personality</h3>
                <p className="text-xs text-silver mt-1">
                  Adjust how your assistant interacts with you during your rotation discovery.
                </p>
              </div>

              <div className="space-y-3">
                {Object.entries(soleMatePersonalities).map(([key, data]) => (
                  <div
                    key={key}
                    onClick={() => {
                      setPersonality(key);
                      addToast(`SOLE-MATE switched to ${data.name}!`, 'info');
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      personality === key
                        ? 'bg-acid/10 border-acid text-white'
                        : 'bg-obsidian border-midgray text-silver hover:border-silver'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-display font-bold text-sm flex items-center gap-2">
                        <span>{data.emoji}</span> {data.name}
                      </span>
                      {personality === key && (
                        <span className="font-mono text-xs text-acid font-bold">ACTIVE</span>
                      )}
                    </div>
                    <p className="text-xs text-silver mt-1">{data.description}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setSoleMateOpen(true)}
                  className="px-6 py-3 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid-dark"
                >
                  OPEN SOLE-MATE CONVERSATION
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: SETTINGS */}
          {activeTab === 'security' && (
            <div className="max-w-xl bg-darkgray border border-midgray rounded-3xl p-6 sm:p-8 space-y-6 font-mono text-xs">
              <h3 className="font-display font-bold text-xl text-white">Account Details</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-silver block mb-1">FULL NAME</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full bg-obsidian border border-midgray rounded-xl px-4 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="text-silver block mb-1">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full bg-obsidian border border-midgray rounded-xl px-4 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="text-silver block mb-1">PHONE NUMBER</label>
                  <input
                    type="text"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="w-full bg-obsidian border border-midgray rounded-xl px-4 py-2.5 text-white"
                  />
                </div>
              </div>

              <button
                onClick={() => addToast('Profile settings saved locally!', 'success')}
                className="px-8 py-3 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase"
              >
                SAVE CHANGES
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
