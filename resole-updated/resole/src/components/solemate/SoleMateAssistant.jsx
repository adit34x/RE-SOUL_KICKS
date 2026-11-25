import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  Send,
  Camera,
  RotateCcw,
  SlidersHorizontal,
  ChevronRight,
  ShieldAlert,
  Bot,
  Heart,
  RefreshCw,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { sneakers, careProducts, cleaningGuides, soleMatePersonalities } from '../../data/products';
import { Link } from 'react-router-dom';

export default function SoleMateAssistant() {
  const isSoleMateOpen = useStore((s) => s.isSoleMateOpen);
  const setSoleMateOpen = useStore((s) => s.setSoleMateOpen);
  const personality = useStore((s) => s.soleMatePersonality);
  const setPersonality = useStore((s) => s.setSoleMatePersonality);
  const addToCart = useStore((s) => s.addToCart);
  const addToast = useStore((s) => s.addToast);

  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'preferences' | 'scan'
  const [messages, setMessages] = useState([
    {
      id: 'msg-welcome',
      sender: 'bot',
      text: soleMatePersonalities[personality]?.greeting || "Yo! I'm SOLE-MATE, your personal sneaker intelligence. What vibe are we chasing today?",
      timestamp: 'Just now',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [scannedImage, setScannedImage] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  // User preferences
  const [userPrefs, setUserPrefs] = useState({
    brands: ['Jordan', 'Nike'],
    style: 'High-Top & Retro',
    size: 'UK 9',
    budget: 'Under ₹8,000',
    careInterest: 'Leather restoration',
  });

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Personality change effect
  useEffect(() => {
    setMessages((prev) => [
      ...prev,
      {
        id: `switch-${Date.now()}`,
        sender: 'bot',
        text: `Switched to ${soleMatePersonalities[personality].name}! ${soleMatePersonalities[personality].greeting}`,
        timestamp: 'Just now',
      },
    ]);
  }, [personality]);

  const quickPrompts = [
    { label: '🔥 Best pairs under ₹8,000', prompt: 'Show me heat under ₹8,000' },
    { label: '🧼 How to clean suede?', prompt: 'How do I clean my suede sneakers?' },
    { label: '✨ Recommend for my style', prompt: 'Recommend a pair based on my preferences' },
    { label: '🥊 Compare AJ1 vs Forum Low', prompt: 'Compare Air Jordan 1 and Adidas Forum Low' },
  ];

  const handleSendMessage = (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // AI response simulation with real catalog data
    setTimeout(() => {
      const lower = query.toLowerCase();
      let botResponse = '';
      let recommendedProducts = [];

      if (lower.includes('under') || lower.includes('budget') || lower.includes('8000') || lower.includes('cheap')) {
        recommendedProducts = sneakers.filter((s) => s.price <= 8000).slice(0, 3);
        botResponse =
          personality === 'rizz'
            ? "I found pairs that look expensive but won't break the bank. You're welcome, superstar. 😏"
            : personality === 'bestie'
            ? "Found some certified steals for you bestie! Check these out right now: 💖"
            : 'Here are the listings from our verified catalogue under ₹8,000:';
      } else if (lower.includes('suede') || lower.includes('clean') || lower.includes('care') || lower.includes('wash')) {
        botResponse =
          personality === 'bestie'
            ? "Listen to me: NEVER soak suede in water! 😱 Use a dry brush first, dab a bit of FOAMO on a soft brush, and gently brush in one single direction. Wipe with WIPE THEORY."
            : personality === 'rizz'
            ? 'Keeping them pristine for our next walk together? Suede needs gentle love: dry brush in one direction, touch of FOAMO, and never drown them.'
            : 'Care Protocol: Suede requires a dry bristle brush first. Use a specialized foam (like FOAMO), clean in uniform strokes, blot with microfiber, and restore the nap after drying.';
        recommendedProducts = careProducts.slice(0, 2);
      } else if (lower.includes('compare') || lower.includes('vs')) {
        recommendedProducts = [sneakers[0], sneakers[3]];
        botResponse =
          "Comparison breakdown: The Air Jordan 1 Retro High (₹7,499) brings unmatched basketball heritage and iconic silhouette status. The Adidas Forum Low (₹3,499) offers supreme daily comfort with the classic 80s strap aesthetic at a friendlier price.";
      } else {
        recommendedProducts = sneakers.slice(0, 2);
        botResponse =
          personality === 'rizz'
            ? "Your taste is immaculate. I've pulled these exact pairs straight from the vault for you. ✨"
            : personality === 'bestie'
            ? "OMG yes! Check these exact verified kicks we have right now in your rotation: 🔥"
            : 'Based on RE:SOLE catalogue inventory, here are recommended verified options:';
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: botResponse,
          products: recommendedProducts,
          timestamp: 'Just now',
        },
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleSimulateScan = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScannedImage(URL.createObjectURL(file));
    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        identifiedModel: 'Nike Dunk Low / Air Jordan 1 Silhouette',
        confidence: '89% (Visual Pattern Match)',
        primaryMaterial: 'Tumbled Leather & Rubber Cupsole',
        suggestedCare: 'FOAMO Cleanser + Soft Microfiber Cloth',
        marketStatus: 'Available on RE:SOLE Marketplace',
        disclaimer: 'Image recognition provides visual model classification only and cannot replace physical physical authentication.',
      });
    }, 1500);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setSoleMateOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-obsidian border-2 border-acid text-white shadow-2xl shadow-acid/20 backdrop-blur-md group"
        aria-label="Open SOLE-MATE AI"
      >
        <div className="w-6 h-6 rounded-full bg-acid text-obsidian flex items-center justify-center font-bold text-xs">
          <Sparkles size={14} className="animate-pulse" />
        </div>
        <div className="text-left font-display">
          <span className="block text-xs font-bold tracking-wider text-acid uppercase">SOLE-MATE</span>
          <span className="block text-[10px] text-silver font-mono">
            {soleMatePersonalities[personality]?.name}
          </span>
        </div>
      </motion.button>

      {/* Main Drawer Modal */}
      <AnimatePresence>
        {isSoleMateOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSoleMateOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 28, stiffness: 280 }}
                className="w-screen max-w-lg bg-obsidian border-l border-midgray shadow-2xl flex flex-col justify-between"
              >
                {/* Header */}
                <div className="p-4 sm:p-5 border-b border-midgray bg-charcoal/90 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-acid/15 border border-acid/40 flex items-center justify-center text-acid">
                      <Bot size={22} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-display font-black text-base text-white tracking-wide">
                          SOLE-MATE <span className="text-acid">AI</span>
                        </h2>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-acid/10 border border-acid/30 text-acid">
                          DEMO MODE
                        </span>
                      </div>
                      <p className="text-[11px] text-silver font-mono">YOUR KICKS. YOUR VIBE. YOUR AI.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSoleMateOpen(false)}
                      className="p-2 text-silver hover:text-white rounded-lg hover:bg-darkgray transition-colors"
                      aria-label="Close SOLE-MATE"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-midgray bg-darkgray/50 px-4 pt-2">
                  <button
                    onClick={() => setActiveTab('chat')}
                    className={`pb-2.5 px-3 font-mono text-xs font-semibold transition-colors border-b-2 ${
                      activeTab === 'chat' ? 'border-acid text-acid' : 'border-transparent text-silver hover:text-white'
                    }`}
                  >
                    CHAT ASSISTANT
                  </button>
                  <button
                    onClick={() => setActiveTab('scan')}
                    className={`pb-2.5 px-3 font-mono text-xs font-semibold transition-colors border-b-2 flex items-center gap-1.5 ${
                      activeTab === 'scan' ? 'border-acid text-acid' : 'border-transparent text-silver hover:text-white'
                    }`}
                  >
                    <Camera size={13} />
                    SNEAKER SCAN
                  </button>
                  <button
                    onClick={() => setActiveTab('preferences')}
                    className={`pb-2.5 px-3 font-mono text-xs font-semibold transition-colors border-b-2 flex items-center gap-1.5 ${
                      activeTab === 'preferences' ? 'border-acid text-acid' : 'border-transparent text-silver hover:text-white'
                    }`}
                  >
                    <SlidersHorizontal size={13} />
                    PERSONALITY & PREFS
                  </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
                  {/* TAB 1: CHAT */}
                  {activeTab === 'chat' && (
                    <div className="space-y-4">
                      {/* Personality selector badge */}
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-darkgray border border-midgray text-xs">
                        <span className="text-silver font-mono">Mode:</span>
                        <div className="flex gap-1">
                          {Object.entries(soleMatePersonalities).map(([key, data]) => (
                            <button
                              key={key}
                              onClick={() => setPersonality(key)}
                              className={`px-2 py-1 rounded-lg font-mono text-[11px] transition-all ${
                                personality === key
                                  ? 'bg-acid text-obsidian font-bold'
                                  : 'text-silver hover:text-white bg-midgray/40'
                              }`}
                            >
                              {data.emoji} {key.toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Chat Messages */}
                      <div className="space-y-4 pt-2">
                        {messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                          >
                            <div
                              className={`max-w-[85%] rounded-2xl p-3.5 text-sm ${
                                msg.sender === 'user'
                                  ? 'bg-acid text-obsidian font-medium rounded-br-none'
                                  : 'bg-darkgray border border-midgray text-white rounded-bl-none'
                              }`}
                            >
                              <p className="leading-relaxed">{msg.text}</p>

                              {/* Catalog recommendation cards attached to message */}
                              {msg.products && msg.products.length > 0 && (
                                <div className="mt-3 space-y-2 pt-2 border-t border-midgray/40">
                                  {msg.products.map((item) => (
                                    <div
                                      key={item.id}
                                      className="flex items-center gap-3 p-2 rounded-xl bg-obsidian/70 border border-midgray hover:border-acid/50 transition-colors"
                                    >
                                      <img
                                        src={item.images?.[0] || item.image}
                                        alt={item.name}
                                        className="w-12 h-12 rounded-lg object-cover bg-midgray shrink-0"
                                      />
                                      <div className="flex-1 min-w-0">
                                        <p className="text-xs font-display font-bold text-white truncate">
                                          {item.name}
                                        </p>
                                        <p className="text-[11px] font-mono text-acid font-bold">
                                          ₹{item.price.toLocaleString('en-IN')}
                                        </p>
                                      </div>
                                      <button
                                        onClick={() => {
                                          addToCart(item, item.sizes?.[0] || 'Standard');
                                          addToast(`Added ${item.name} to rotation!`, 'success');
                                        }}
                                        className="p-1.5 rounded-lg bg-acid/20 text-acid hover:bg-acid hover:text-obsidian text-xs font-mono font-bold transition-colors"
                                        title="Quick Add to Bag"
                                      >
                                        + BAG
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                            <span className="text-[10px] font-mono text-silver mt-1 px-1">
                              {msg.timestamp}
                            </span>
                          </div>
                        ))}

                        {/* Typing indicator */}
                        {isTyping && (
                          <div className="flex items-center gap-2 p-3 bg-darkgray border border-midgray rounded-2xl rounded-bl-none w-20">
                            <span className="w-2 h-2 rounded-full bg-acid animate-bounce" />
                            <span className="w-2 h-2 rounded-full bg-acid animate-bounce [animation-delay:0.2s]" />
                            <span className="w-2 h-2 rounded-full bg-acid animate-bounce [animation-delay:0.4s]" />
                          </div>
                        )}
                        <div ref={chatEndRef} />
                      </div>

                      {/* Quick prompt chips */}
                      <div className="pt-2">
                        <p className="text-[11px] font-mono text-silver mb-2">QUICK PROMPTS</p>
                        <div className="flex flex-wrap gap-1.5">
                          {quickPrompts.map((qp, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleSendMessage(qp.prompt)}
                              className="text-[11px] font-mono px-3 py-1.5 rounded-full bg-darkgray border border-midgray text-silver hover:text-white hover:border-acid/40 transition-colors"
                            >
                              {qp.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: SNEAKER SCAN */}
                  {activeTab === 'scan' && (
                    <div className="space-y-5">
                      <div className="p-3 bg-darkgray border border-midgray rounded-xl space-y-1">
                        <div className="flex items-center gap-2 text-acid font-mono text-xs font-bold">
                          <Camera size={16} />
                          COMPUTER VISION SNEAKER SCAN
                        </div>
                        <p className="text-xs text-silver">
                          Snap or upload a photo of any sneaker to identify model silhouettes and care instructions.
                        </p>
                      </div>

                      <div className="border-2 border-dashed border-midgray hover:border-acid rounded-2xl p-6 text-center cursor-pointer transition-colors relative bg-darkgray/30">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleSimulateScan}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        {scannedImage ? (
                          <div className="space-y-3">
                            <img
                              src={scannedImage}
                              alt="Scanned sneaker"
                              className="w-48 h-48 object-cover rounded-xl mx-auto border border-midgray"
                            />
                            <p className="text-xs font-mono text-acid">Click or drop another image to re-scan</p>
                          </div>
                        ) : (
                          <div className="space-y-3 py-6">
                            <div className="w-12 h-12 rounded-full bg-acid/10 text-acid flex items-center justify-center mx-auto">
                              <Camera size={24} />
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm font-display font-bold text-white">
                                Drop sneaker photo or click to browse
                              </p>
                              <p className="text-xs font-mono text-silver">Supports JPG, PNG, WEBP</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Scanning Animation */}
                      {isScanning && (
                        <div className="p-4 rounded-xl bg-darkgray border border-acid/50 text-center space-y-2">
                          <RefreshCw className="animate-spin text-acid mx-auto" size={24} />
                          <p className="font-mono text-xs text-acid">
                            ANALYZING OUTSOLE PATTERNS & UPPER MATERIALS...
                          </p>
                        </div>
                      )}

                      {/* Scan Results */}
                      {scanResult && (
                        <div className="space-y-3 p-4 rounded-xl bg-darkgray border border-midgray">
                          <div className="flex items-center justify-between">
                            <span className="font-display font-bold text-sm text-white">SCAN REPORT</span>
                            <span className="font-mono text-[10px] text-acid bg-acid/10 px-2 py-0.5 rounded-full border border-acid/20">
                              {scanResult.confidence}
                            </span>
                          </div>

                          <div className="space-y-2 font-mono text-xs text-silver">
                            <div>
                              <span className="text-silver block">Silhouette Prediction:</span>
                              <strong className="text-white text-sm font-display">{scanResult.identifiedModel}</strong>
                            </div>
                            <div>
                              <span className="text-silver block">Detected Material:</span>
                              <span className="text-white">{scanResult.primaryMaterial}</span>
                            </div>
                            <div>
                              <span className="text-silver block">Recommended Care:</span>
                              <span className="text-acid">{scanResult.suggestedCare}</span>
                            </div>
                          </div>

                          <div className="p-2.5 rounded-lg bg-obsidian border border-midgray flex items-start gap-2 text-[11px] text-silver/80">
                            <ShieldAlert className="text-warning shrink-0 mt-0.5" size={15} />
                            <p>{scanResult.disclaimer}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: PREFERENCES & PERSONALITY */}
                  {activeTab === 'preferences' && (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-silver uppercase tracking-wider block">
                          AI Personality Mode
                        </label>
                        <div className="space-y-2">
                          {Object.entries(soleMatePersonalities).map(([key, data]) => (
                            <div
                              key={key}
                              onClick={() => setPersonality(key)}
                              className={`p-3 rounded-xl border cursor-pointer transition-all ${
                                personality === key
                                  ? 'bg-acid/10 border-acid text-white'
                                  : 'bg-darkgray border-midgray text-silver hover:border-silver'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-display font-bold text-sm flex items-center gap-2">
                                  <span>{data.emoji}</span> {data.name}
                                </span>
                                {personality === key && (
                                  <span className="text-[10px] font-mono text-acid font-bold">ACTIVE</span>
                                )}
                              </div>
                              <p className="text-xs text-silver mt-1">{data.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Saved sneaker profile */}
                      <div className="space-y-3 pt-3 border-t border-midgray">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-mono text-silver uppercase tracking-wider">
                            Your Sneaker Identity
                          </label>
                          <button
                            onClick={() => {
                              setUserPrefs({
                                brands: ['Jordan', 'Nike'],
                                style: 'High-Top & Retro',
                                size: 'UK 9',
                                budget: 'Under ₹8,000',
                                careInterest: 'Leather restoration',
                              });
                              addToast('Preferences reset to default', 'info');
                            }}
                            className="text-[10px] font-mono text-silver hover:text-white flex items-center gap-1"
                          >
                            <RotateCcw size={12} />
                            RESET
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                          <div className="p-2.5 bg-darkgray rounded-lg border border-midgray">
                            <span className="text-silver block text-[10px]">PREFERRED SIZE</span>
                            <span className="text-white font-bold">{userPrefs.size}</span>
                          </div>
                          <div className="p-2.5 bg-darkgray rounded-lg border border-midgray">
                            <span className="text-silver block text-[10px]">BUDGET TIER</span>
                            <span className="text-white font-bold">{userPrefs.budget}</span>
                          </div>
                          <div className="p-2.5 bg-darkgray rounded-lg border border-midgray col-span-2">
                            <span className="text-silver block text-[10px]">ROTATION BRANDS</span>
                            <span className="text-acid font-bold">{userPrefs.brands.join(', ')}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-3 bg-darkgray/50 border border-midgray rounded-xl text-xs text-silver font-mono space-y-1">
                        <p className="text-white font-bold">Privacy & Consent:</p>
                        <p className="text-[11px]">
                          Your style preferences are stored locally in your browser. We never share your shopping interests with third parties.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input Bar for Chat */}
                {activeTab === 'chat' && (
                  <div className="p-4 border-t border-midgray bg-charcoal/90">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendMessage();
                      }}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder={`Message SOLE-MATE (${soleMatePersonalities[personality]?.name})...`}
                        className="flex-1 bg-darkgray border border-midgray rounded-full px-4 py-2.5 text-xs text-white placeholder-silver/50 focus:outline-none focus:border-acid font-mono"
                      />
                      <button
                        type="submit"
                        disabled={!inputText.trim()}
                        className="p-2.5 rounded-full bg-acid text-obsidian disabled:opacity-40 disabled:hover:bg-acid hover:bg-acid-dark transition-colors"
                        aria-label="Send message"
                      >
                        <Send size={16} />
                      </button>
                    </form>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
