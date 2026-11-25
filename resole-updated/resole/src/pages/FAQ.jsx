import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Search, ArrowRight } from 'lucide-react';
import { FAQ_CATEGORIES, FAQS } from '../data/faqs';
import { WordReveal, Reveal } from '../components/ui/Reveal';
import { EASE } from '../lib/motion';

function Item({ item, id, open, onToggle }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
        open ? 'border-acid bg-darkgray' : 'border-midgray bg-darkgray/60 hover:border-silver'
      }`}
    >
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-acid sm:text-lg"
        >
          <span>{item.q}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.35, ease: EASE }} className="shrink-0 text-acid">
            <ChevronDown size={20} />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="space-y-3 px-5 pb-5 text-sm leading-relaxed text-chrome sm:text-base">
              {item.a.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {item.list && (
                <ul className="space-y-1.5 border-l-2 border-acid/60 pl-4 font-mono text-xs text-chrome sm:text-sm">
                  {item.list.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              )}
              {item.after?.map((p, i) => (
                <p key={`a${i}`}>{p}</p>
              ))}
              {item.link && (
                <Link to={item.link.to} className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-acid hover:text-white" data-hoverable>
                  {item.link.label} <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const { hash } = useLocation();
  const hashCat = hash ? hash.slice(1) : '';
  const [category, setCategory] = useState(FAQ_CATEGORIES.some((c) => c.id === hashCat) ? hashCat : 'all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);

  // Follow /faqs#category links (used by the footer's Shipping and Returns links)
  useEffect(() => {
    if (FAQ_CATEGORIES.some((c) => c.id === hashCat)) setCategory(hashCat);
  }, [hashCat]);

  const q = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      FAQS.map((f, i) => ({ ...f, id: `faq-${i}` })).filter((f) => {
        if (category !== 'all' && f.category !== category) return false;
        if (!q) return true;
        return (f.q + ' ' + f.a.join(' ') + ' ' + (f.list || []).join(' ')).toLowerCase().includes(q);
      }),
    [category, q]
  );

  const groups = FAQ_CATEGORIES.map((c) => ({ ...c, items: visible.filter((f) => f.category === c.id) })).filter((g) => g.items.length);

  return (
    <div className="min-h-screen bg-obsidian pb-24 pt-20 text-white">
      <section className="relative overflow-hidden border-b border-midgray py-20 text-center">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-acid/15 blur-[150px]" />
        <div className="container-resole relative z-10">
          <span className="font-mono text-xs font-bold tracking-[0.25em] text-acid">FAQ</span>
          <h1 className="mt-3 font-display text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl">
            <WordReveal text="THE TEA IS RIGHT HERE." />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: EASE }}
            className="mx-auto mt-5 max-w-xl text-base text-chrome sm:text-lg"
          >
            Questions? We've got the answers. No gatekeeping.
          </motion.p>
        </div>
      </section>

      <div className="container-resole mt-10 max-w-4xl">
        <p className="mb-6 rounded-xl border border-midgray bg-darkgray px-4 py-3 text-xs text-chrome">
          <strong className="text-white">Heads up:</strong> RE:SOLE is a demonstration site. These answers describe how things work here today,
          and we've said so wherever a policy isn't finalised yet.
        </p>

        {/* Search */}
        <div className="relative mb-5">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-silver" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the tea…"
            aria-label="Search FAQs"
            className="w-full rounded-full border border-midgray bg-darkgray py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-silver focus:border-acid"
          />
        </div>

        {/* Category filters */}
        <div className="-mx-1 mb-10 flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
          {[{ id: 'all', label: 'ALL' }, ...FAQ_CATEGORIES].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={category === c.id}
              onClick={() => {
                setCategory(c.id);
                setOpenId(null);
              }}
              className={`relative rounded-full border px-4 py-2 font-mono text-[11px] font-bold tracking-wider transition-colors ${
                category === c.id ? 'border-acid text-obsidian' : 'border-midgray bg-darkgray text-chrome hover:border-silver hover:text-white'
              }`}
            >
              {category === c.id && (
                <motion.span layoutId="faq-pill" className="absolute inset-0 rounded-full bg-acid" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>

        {/* Groups */}
        <AnimatePresence mode="popLayout">
          {groups.map((g) => (
            <motion.section
              layout
              key={g.id}
              id={g.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-10 scroll-mt-28"
            >
              <h2 className="mb-4 font-mono text-xs font-bold tracking-[0.2em] text-acid">{g.label}</h2>
              <div className="space-y-3">
                {g.items.map((item) => (
                  <Item key={item.id} item={item} id={item.id} open={openId === item.id} onToggle={() => setOpenId(openId === item.id ? null : item.id)} />
                ))}
              </div>
            </motion.section>
          ))}
        </AnimatePresence>

        {groups.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-display text-xl font-bold">NO TEA FOUND.</p>
            <p className="mt-2 text-sm text-chrome">Try different words, or ask us directly.</p>
          </div>
        )}

        <Reveal className="mt-8 rounded-3xl border border-acid/40 bg-gradient-to-br from-acid/10 to-transparent p-8 text-center">
          <h2 className="font-display text-2xl font-black uppercase">STILL GOT QUESTIONS?</h2>
          <p className="mt-2 text-sm text-chrome">Slide into our inbox.</p>
          <Link to="/contact" className="mt-5 inline-flex rounded-full bg-acid px-7 py-3 font-display text-xs font-black tracking-wider text-obsidian hover:bg-acid-dark" data-hoverable>
            LET'S TALK.
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
