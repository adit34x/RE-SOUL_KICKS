import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UploadCloud,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Gift,
  ArrowRight,
  Info,
  Camera,
  Check,
} from 'lucide-react';
import { SNEAKER_BRANDS, SNEAKER_CONDITIONS, SNEAKER_SIZES } from '../data/products';
import { useStore } from '../store/useStore';
import { sellArt } from '../lib/art';
import { Reveal, RevealImage, StaggerGroup, StaggerItem, WordReveal } from '../components/ui/Reveal';

export default function SellSneakers() {
  const addToast = useStore((s) => s.addToast);

  const [sellMethod, setSellMethod] = useState('buyback'); // 'buyback' | 'marketplace'
  const [step, setStep] = useState(1); // 1: details, 2: photos, 3: payout & review, 4: success
  const [formData, setFormData] = useState({
    brand: 'Nike',
    model: 'Dunk Low Retro',
    size: 9,
    condition: 'excellent',
    originalBox: 'yes',
    originalLaces: 'yes',
    expectedPrice: '4500',
    payoutPreference: 'credit', // 'cash' | 'credit'
    sellerName: 'Sneaker Head',
    sellerEmail: 'seller@resole.club',
    sellerPhone: '+91 98765 43210',
    notes: 'Worn 3 times indoors, stored in dry dark environment.',
  });

  const [uploadedPhotos, setUploadedPhotos] = useState([]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSimulatePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newUrls = files.map((f) => URL.createObjectURL(f));
      setUploadedPhotos((prev) => [...prev, ...newUrls].slice(0, 4));
      addToast(`Uploaded ${files.length} sneaker photos`, 'success');
    }
  };

  const handleSubmitListing = (e) => {
    e.preventDefault();
    setStep(4);
    addToast('Listing submission received for RE:SOLE intake!', 'success');
  };

  return (
    <div className="min-h-screen bg-obsidian text-white pt-24 pb-24">
      {/* ── HERO BANNER ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 border-b border-midgray/40 bg-gradient-to-b from-darkgray/60 to-obsidian">
        <div className="container-resole text-center space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-acid">
            CIRCULAR ROTATION & RESALE
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-white">
            <WordReveal text="GOT KICKS TO OFFLOAD?" />
          </h1>
          <p className="text-silver text-sm sm:text-base max-w-2xl mx-auto">
            Give your pairs a second life and fund your next grail. Sell directly to RE:SOLE for instant payout after inspection, or list on our verified marketplace.
          </p>
        </div>
      </section>

      {/* ── PROCESS IMAGERY: SEND → INSPECT → LIST (illustrations) ── */}
      <section className="py-14 border-b border-midgray/40">
        <div className="container-resole">
          <Reveal className="text-center max-w-xl mx-auto mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-acid">HOW IT WORKS</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-white mt-1">
              SEND. INSPECT. SELL.
            </h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto" stagger={0.15}>
            {[
              { art: sellArt.ship, alt: 'Illustration of a shipping box with a green strap', t: 'SEND IT IN', d: 'Pack your pair in the pre-paid kit.' },
              { art: sellArt.inspect, alt: 'Illustration of a sneaker under an inspection magnifier', t: 'WE INSPECT', d: 'Authenticity and condition are reviewed.' },
              { art: sellArt.list, alt: 'Illustration of a sneaker with a listed price tag', t: 'GET PAID', d: 'Buyback payout, or list it on the marketplace.' },
            ].map((c) => (
              <StaggerItem key={c.t}>
                <motion.div whileHover={{ y: -8 }} className="group rounded-2xl border border-midgray bg-darkgray overflow-hidden hover:border-acid transition-colors">
                  <RevealImage src={c.art} alt={c.alt} className="aspect-[4/3]" imgClassName="group-hover:scale-105 transition-transform duration-700" />
                  <div className="p-5">
                    <h3 className="font-display font-bold text-lg text-white">{c.t}</h3>
                    <p className="text-sm text-chrome mt-1">{c.d}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <div className="container-resole mt-12">
        {/* ── PATH SELECTOR: DIRECT BUYBACK vs C2C MARKETPLACE ─────── */}
        <div id="how-it-works" className="scroll-mt-28 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {/* DIRECT BUYBACK */}
          <div
            onClick={() => setSellMethod('buyback')}
            className={`p-6 sm:p-8 rounded-3xl border cursor-pointer transition-all ${
              sellMethod === 'buyback'
                ? 'bg-acid/10 border-acid text-white shadow-xl shadow-acid/10'
                : 'bg-darkgray border-midgray text-silver hover:border-silver'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-acid/20 text-acid border border-acid/40">
                RECOMMENDED • FASTEST
              </span>
              {sellMethod === 'buyback' && <CheckCircle2 className="text-acid" size={22} />}
            </div>
            <h3 className="font-display font-bold text-2xl text-white">
              OPTION A — DIRECT BUYBACK
            </h3>
            <p className="text-xs text-silver mt-2 leading-relaxed">
              Ship to our inspection facility. We review authenticity and condition within 48 hours and pay you directly.
            </p>
            <div className="mt-4 pt-4 border-t border-midgray/40 space-y-1.5 font-mono text-xs">
              <div className="flex items-center gap-2 text-white">
                <CreditCard size={14} className="text-acid" />
                <span>Instant Bank Transfer or UPI</span>
              </div>
              <div className="flex items-center gap-2 text-acid font-bold">
                <Gift size={14} />
                <span>+15% Extra Value via RE:SOLE Store Credit</span>
              </div>
            </div>
          </div>

          {/* C2C MARKETPLACE */}
          <div
            onClick={() => setSellMethod('marketplace')}
            className={`p-6 sm:p-8 rounded-3xl border cursor-pointer transition-all ${
              sellMethod === 'marketplace'
                ? 'bg-electric/10 border-electric text-white shadow-xl shadow-electric/10'
                : 'bg-darkgray border-midgray text-silver hover:border-silver'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-electric/20 text-electric border border-electric/40">
                SET YOUR OWN PRICE
              </span>
              {sellMethod === 'marketplace' && <CheckCircle2 className="text-electric" size={22} />}
            </div>
            <h3 className="font-display font-bold text-2xl text-white">
              OPTION B — C2C MARKETPLACE
            </h3>
            <p className="text-xs text-silver mt-2 leading-relaxed">
              List on RE:SOLE for prospective sneaker buyers. When a buyer places an order, ship to us for authentication before escrow release.
            </p>
            <div className="mt-4 pt-4 border-t border-midgray/40 space-y-1.5 font-mono text-xs">
              <div className="flex items-center gap-2 text-white">
                <ShieldCheck size={14} className="text-electric" />
                <span>Escrow buyer payment protection</span>
              </div>
              <div className="flex items-center gap-2 text-silver">
                <span>Transparent 8% marketplace facilitation fee</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── STEP INDICATOR ───────────────────────────────────────── */}
        {step < 4 && (
          <div className="max-w-2xl mx-auto mb-10 flex items-center justify-between border-b border-midgray pb-4 text-xs font-mono">
            <span className={step >= 1 ? 'text-acid font-bold' : 'text-silver'}>
              01. SNEAKER SPECIFICATIONS
            </span>
            <span className="text-midgray">→</span>
            <span className={step >= 2 ? 'text-acid font-bold' : 'text-silver'}>
              02. CONDITION PHOTOS
            </span>
            <span className="text-midgray">→</span>
            <span className={step >= 3 ? 'text-acid font-bold' : 'text-silver'}>
              03. PAYOUT & SUBMISSION
            </span>
          </div>
        )}

        {/* ── MULTI-STEP SUBMISSION FORM ───────────────────────────── */}
        <div className="max-w-2xl mx-auto bg-darkgray/50 rounded-3xl border border-midgray p-6 sm:p-10">
          {/* STEP 1: SPECIFICATIONS */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="border-b border-midgray/40 pb-4">
                <h3 className="font-display font-bold text-xl text-white">
                  Step 1: Sneaker Information
                </h3>
                <p className="text-xs text-silver mt-1">
                  Tell us about the pair you want to {sellMethod === 'buyback' ? 'sell' : 'list'}.
                </p>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-silver block mb-1">BRAND</label>
                    <select
                      name="brand"
                      value={formData.brand}
                      onChange={handleInputChange}
                      className="w-full bg-darkgray border border-midgray rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-acid"
                    >
                      {SNEAKER_BRANDS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-silver block mb-1">MODEL / SILHOUETTE</label>
                    <input
                      type="text"
                      name="model"
                      value={formData.model}
                      onChange={handleInputChange}
                      placeholder="e.g. Air Jordan 1 High Lost & Found"
                      className="w-full bg-darkgray border border-midgray rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-acid"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-silver block mb-1">SIZE (UK)</label>
                    <select
                      name="size"
                      value={formData.size}
                      onChange={handleInputChange}
                      className="w-full bg-darkgray border border-midgray rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-acid"
                    >
                      {SNEAKER_SIZES.map((sz) => (
                        <option key={sz.uk} value={sz.uk}>
                          UK {sz.uk} (US {sz.us})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-silver block mb-1">CONDITION RATING</label>
                    <select
                      name="condition"
                      value={formData.condition}
                      onChange={handleInputChange}
                      className="w-full bg-darkgray border border-midgray rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-acid"
                    >
                      {SNEAKER_CONDITIONS.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-silver block mb-1">ORIGINAL BOX?</label>
                    <select
                      name="originalBox"
                      value={formData.originalBox}
                      onChange={handleInputChange}
                      className="w-full bg-darkgray border border-midgray rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-acid"
                    >
                      <option value="yes">Yes, Original Box</option>
                      <option value="replacement">Replacement Box</option>
                      <option value="none">No Box</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-silver block mb-1">ORIGINAL LACES?</label>
                    <select
                      name="originalLaces"
                      value={formData.originalLaces}
                      onChange={handleInputChange}
                      className="w-full bg-darkgray border border-midgray rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-acid"
                    >
                      <option value="yes">Yes, Original</option>
                      <option value="replacement">Replacement</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-8 py-3 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid-dark transition-all flex items-center gap-2"
                >
                  NEXT: UPLOAD PHOTOS <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: PHOTOS */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="border-b border-midgray/40 pb-4">
                <h3 className="font-display font-bold text-xl text-white">
                  Step 2: Condition Photos
                </h3>
                <p className="text-xs text-silver mt-1">
                  Upload crisp photos of outsoles, upper, and size tag to speed up inspection.
                </p>
              </div>

              {/* Upload Dropzone */}
              <div className="border-2 border-dashed border-midgray hover:border-acid rounded-2xl p-8 text-center cursor-pointer transition-colors relative bg-darkgray/30">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleSimulatePhotoUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-acid/10 text-acid flex items-center justify-center mx-auto">
                    <UploadCloud size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-display font-bold text-white">
                      Drop sneaker angles or click to select
                    </p>
                    <p className="text-xs font-mono text-silver mt-1">
                      Recommended: Outsole, Lateral view, Medial view, Inner size tag
                    </p>
                  </div>
                </div>
              </div>

              {/* Thumbnails of uploaded images */}
              {uploadedPhotos.length > 0 && (
                <div className="grid grid-cols-4 gap-3">
                  {uploadedPhotos.map((url, idx) => (
                    <div key={idx} className="aspect-square rounded-xl overflow-hidden border border-midgray bg-obsidian">
                      <img src={url} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-full border border-midgray text-silver font-mono text-xs"
                >
                  BACK
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-8 py-3 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid-dark transition-all flex items-center gap-2"
                >
                  NEXT: PAYOUT DETAILS <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYOUT & SUBMISSION */}
          {step === 3 && (
            <form onSubmit={handleSubmitListing} className="space-y-6">
              <div className="border-b border-midgray/40 pb-4">
                <h3 className="font-display font-bold text-xl text-white">
                  Step 3: Payout & Review
                </h3>
                <p className="text-xs text-silver mt-1">
                  Confirm payout preference and inspection terms.
                </p>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div>
                  <label className="text-silver block mb-1">
                    EXPECTED ASKING / VALUATION (₹)
                  </label>
                  <input
                    type="number"
                    name="expectedPrice"
                    value={formData.expectedPrice}
                    onChange={handleInputChange}
                    className="w-full bg-darkgray border border-midgray rounded-xl px-4 py-2.5 text-white font-bold focus:outline-none focus:border-acid"
                  />
                </div>

                {sellMethod === 'buyback' && (
                  <div>
                    <label className="text-silver block mb-2">PAYOUT PREFERENCE</label>
                    <div className="grid grid-cols-2 gap-3">
                      <div
                        onClick={() => setFormData({ ...formData, payoutPreference: 'credit' })}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          formData.payoutPreference === 'credit'
                            ? 'bg-acid/15 border-acid text-white'
                            : 'bg-darkgray border-midgray text-silver'
                        }`}
                      >
                        <span className="text-acid font-bold block">STORE CREDIT (+15%)</span>
                        <span className="text-[11px] block mt-1">
                          Est. payout: ₹{Math.round(Number(formData.expectedPrice) * 1.15).toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div
                        onClick={() => setFormData({ ...formData, payoutPreference: 'cash' })}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          formData.payoutPreference === 'cash'
                            ? 'bg-acid/15 border-acid text-white'
                            : 'bg-darkgray border-midgray text-silver'
                        }`}
                      >
                        <span className="text-white font-bold block">DIRECT CASH / UPI</span>
                        <span className="text-[11px] block mt-1">
                          Est. payout: ₹{Number(formData.expectedPrice).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-silver block mb-1">FULL NAME</label>
                    <input
                      type="text"
                      name="sellerName"
                      value={formData.sellerName}
                      onChange={handleInputChange}
                      className="w-full bg-darkgray border border-midgray rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-acid"
                    />
                  </div>
                  <div>
                    <label className="text-silver block mb-1">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      name="sellerEmail"
                      value={formData.sellerEmail}
                      onChange={handleInputChange}
                      className="w-full bg-darkgray border border-midgray rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-acid"
                    />
                  </div>
                </div>

                <div className="p-3 bg-obsidian rounded-xl border border-midgray flex items-start gap-2 text-[11px] text-silver">
                  <Info size={15} className="text-acid shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-white">Inspection Disclaimer:</strong> Final valuation offer is determined only after physical authentication and material inspection at our lab. No offer is guaranteed prior to inspection.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-full border border-midgray text-silver font-mono text-xs"
                >
                  BACK
                </button>
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid-dark transition-all"
                >
                  SUBMIT PAIR FOR INTAKE
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: SUCCESS CONFIRMATION */}
          {step === 4 && (
            <div className="text-center py-8 space-y-5">
              <div className="w-16 h-16 rounded-full bg-acid/20 border border-acid mx-auto flex items-center justify-center text-acid">
                <Check size={32} />
              </div>
              <div className="space-y-2">
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-darkgray text-acid border border-acid/30">
                  INTAKE REF #RS-SELL-{Math.floor(1000 + Math.random() * 9000)}
                </span>
                <h3 className="font-display font-black text-3xl text-white">
                  SUBMISSION RECEIVED.
                </h3>
                <p className="text-xs sm:text-sm text-silver max-w-sm mx-auto">
                  Our authentication team has received your submission. We’ve sent a pre-paid insured shipping kit label to <strong className="text-white">{formData.sellerEmail}</strong>.
                </p>
              </div>

              <div className="p-4 bg-obsidian rounded-2xl border border-midgray text-left text-xs font-mono space-y-1.5 text-silver">
                <div>Model: <strong className="text-white">{formData.brand} {formData.model}</strong></div>
                <div>Size: <strong className="text-white">UK {formData.size}</strong></div>
                <div>Selling Path: <strong className="text-acid">{sellMethod === 'buyback' ? 'Direct Buyback' : 'C2C Marketplace'}</strong></div>
              </div>

              <button
                onClick={() => setStep(1)}
                className="px-8 py-3 rounded-full bg-acid text-obsidian font-display font-bold text-xs uppercase tracking-wider hover:bg-acid-dark"
              >
                SUBMIT ANOTHER PAIR
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
