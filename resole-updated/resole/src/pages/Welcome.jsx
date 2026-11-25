import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { editorialArt } from '../lib/art';
import { safeNext } from '../lib/entry';
import { WordReveal } from '../components/ui/Reveal';
import { EASE } from '../lib/motion';

const PANELS = [
  {
    id: 'baddies',
    art: '/images/editorial/baddies-split.jpg',
    artAlt: 'Editorial sneaker photography on cherry pink and chrome backdrop',
    headline: 'HEY, BADDIE.',
    copy: 'Your style. Your rules. Your next obsession.',
    cta: 'ENTER AS A BADDIE.',
    overlay: 'from-cherry/40 via-obsidian/60 to-obsidian/90',
    text: 'text-cherry',
    button: 'bg-cherry-btn text-white shadow-cherry/40',
    ring: 'focus-visible:ring-cherry',
    grad: 'text-gradient-cherry',
    align: 'md:items-end md:pr-12 lg:pr-20',
  },
  {
    id: 'broski',
    art: '/images/editorial/broski-split.jpg',
    artAlt: 'Editorial sneaker photography on electric blue and midnight backdrop',
    headline: "WHAT'S GOOD, BROSKI?",
    copy: 'No mid pairs. Just heat.',
    cta: 'ENTER AS A BROSKI.',
    overlay: 'from-electric/40 via-obsidian/60 to-obsidian/90',
    text: 'text-electric',
    button: 'bg-electric-btn text-white shadow-electric/40',
    ring: 'focus-visible:ring-electric',
    grad: 'text-gradient-electric',
    align: 'md:items-start md:pl-12 lg:pl-20',
  },
];

export default function Welcome() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const reduce = useReducedMotion();
  const setIdentity = useStore((s) => s.setIdentity);
  const session = useStore((s) => s.session);
  const signOut = useStore((s) => s.signOut);
  const location = useLocation();
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const timer = useRef(null);
  const next = safeNext(params.get('next'));

  useEffect(() => () => clearTimeout(timer.current), []);

  // Arrived from "Sign out (demo)": clear the demo session now that we're outside the guard.
  useEffect(() => {
    if (location.state?.signOut) signOut();
  }, [location.state, signOut]);

  const choose = (id) => {
    if (selected) return;
    setSelected(id);
    setIdentity(id);
    // Signed-in visitors switching vibe go straight in; everyone else goes to login.
    const target = session ? next : `/login${next !== '/' ? `?next=${encodeURIComponent(next)}` : ''}`;
    timer.current = setTimeout(() => navigate(target), reduce ? 0 : 850);
  };

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-obsidian text-white">
      {/* Headline — sits above both panels */}
      <motion.div
        animate={{ opacity: selected ? 0 : 1, y: selected ? -20 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="pointer-events-none absolute inset-x-0 top-0 z-30 px-4 pt-5 text-center md:pt-9"
      >
        <p className="font-display text-sm font-bold tracking-tight text-chrome md:text-base">
          RE<span className="text-acid">:</span>SOLE
        </p>
        <h1 className="mx-auto mt-2 max-w-3xl font-display text-[1.35rem] font-black uppercase leading-[1.05] tracking-tight [text-shadow:0_2px_12px_rgba(0,0,0,0.8)] sm:text-3xl md:text-5xl">
          <WordReveal text="FIRST THINGS FIRST. WHAT'S YOUR VIBE?" delay={0.15} />
        </h1>
      </motion.div>

      {/* Panels */}
      <div className="absolute inset-0 flex flex-col md:flex-row">
        {PANELS.map((p, i) => {
          const isSelected = selected === p.id;
          const isOther = selected && !isSelected;
          const isHot = hovered === p.id && !selected;
          const isCool = hovered && hovered !== p.id && !selected;
          return (
            <motion.section
              key={p.id}
              aria-label={`${p.id} entry`}
              initial={{ opacity: 0, y: i === 0 ? -40 : 40 }}
              animate={{
                opacity: isOther ? 0 : 1,
                y: 0,
                flexGrow: isSelected ? 8 : isOther ? 0.0001 : isHot ? 1.25 : isCool ? 0.85 : 1,
              }}
              transition={{
                opacity: { duration: 0.6, delay: selected ? 0 : 0.2 + i * 0.15 },
                y: { duration: 0.9, delay: 0.2 + i * 0.15, ease: EASE },
                flexGrow: { duration: 0.8, ease: EASE },
              }}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => choose(p.id)}
              data-hoverable
              className="group relative flex min-h-0 min-w-0 flex-1 basis-0 cursor-pointer overflow-hidden"
            >
              {/* Imagery */}
              <motion.img
                src={p.art}
                alt={p.artAlt}
                decoding="async"
                animate={{ scale: isHot || isSelected ? 1.12 : 1.04, x: isHot ? (p.id === 'baddies' ? 14 : -14) : 0 }}
                transition={{ duration: 1.2, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover opacity-80 will-change-transform"
              />
              <div className={`absolute inset-0 bg-gradient-to-b ${p.overlay}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/50" />

              {/* Divider glow between panels (desktop) */}
              {i === 0 && (
                <div className="pointer-events-none absolute right-0 top-0 z-10 hidden h-full w-px bg-gradient-to-b from-transparent via-chrome/60 to-transparent md:block" />
              )}

              {/* Copy */}
              <div
                className={`relative z-20 flex h-full w-full flex-col items-center justify-center px-5 text-center ${
                  i === 0 ? 'pt-24 md:pt-0' : ''
                } ${p.align} md:justify-center md:text-left`}
              >
                <div className="max-w-md md:text-inherit">
                  <h2 className="font-display text-[2rem] font-black uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
                    <WordReveal text={p.headline} delay={0.8 + i * 0.12} />
                  </h2>
                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 + i * 0.1, duration: 0.7, ease: EASE }}
                    className="mt-2 text-sm text-chrome sm:mt-3 sm:text-lg"
                  >
                    {p.copy}
                  </motion.p>
                  <motion.button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      choose(p.id);
                    }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.3 + i * 0.1, duration: 0.7, ease: EASE }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`mt-4 inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-black tracking-wider shadow-xl outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian sm:mt-6 sm:px-8 sm:py-4 sm:text-sm ${p.button} ${p.ring}`}
                  >
                    {p.cta}
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </motion.button>
                </div>
              </div>

              {/* Selected flash */}
              {isSelected && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.35 }}
                  transition={{ duration: 0.6 }}
                  className={`absolute inset-0 z-30 ${p.id === 'baddies' ? 'bg-cherry' : 'bg-electric'}`}
                />
              )}
            </motion.section>
          );
        })}
      </div>

      {/* Footnote */}
      <motion.p
        animate={{ opacity: selected ? 0 : 1 }}
        className="pointer-events-none absolute inset-x-0 bottom-2 z-30 px-4 text-center font-mono text-[10px] text-silver md:bottom-4"
      >
        Two curated vibes, zero rules — you can browse everything and switch any time.
      </motion.p>
    </div>
  );
}
