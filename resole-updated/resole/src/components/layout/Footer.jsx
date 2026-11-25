import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Twitter, MessageCircle, Mail } from 'lucide-react';
import { SOCIAL_LINKS, CONTACT_EMAIL } from '../../config/site';

const FOOTER_LINKS = {
  SHOP: [
    { label: 'Shop All', to: '/shop' },
    { label: 'Baddies', to: '/baddies' },
    { label: 'Broski', to: '/broski' },
    { label: 'Care Lab', to: '/care-lab' },
  ],
  SELL: [
    { label: 'Sell Your Sneakers', to: '/sell' },
    { label: 'How It Works', to: '/sell#how-it-works' },
    { label: 'Seller FAQ', to: '/faqs#selling-your-sneakers' },
  ],
  SUPPORT: [
    { label: 'Contact Us', to: '/contact' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'Shipping', to: '/shipping' },
    { label: 'Returns', to: '/returns' },
  ],
};

const TikTokIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.75a8.22 8.22 0 004.76 1.52V6.82a4.83 4.83 0 01-1-.13z" />
  </svg>
);

const SOCIAL_ICONS = { instagram: Instagram, tiktok: TikTokIcon, x: Twitter, discord: MessageCircle };

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-midgray">
      <div className="container-resole py-16">
        {/* Top — Branding */}
        <div className="mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-2">
            RE<span className="text-acid">:</span>SOLE
          </h2>
          <p className="text-silver text-sm tracking-widest uppercase">
            Old Kicks. New Stories.
          </p>
        </div>

        {/* Link Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-14">
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-bold tracking-[0.2em] text-chrome mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="inline-block text-sm text-silver hover:text-acid hover:translate-x-1 transition-all duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* FLIRT WITH US — social + contact */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] text-chrome mb-4">
              FLIRT WITH US{' '}
              <motion.span
                aria-hidden="true"
                className="inline-block"
                animate={{ rotate: [0, -12, 12, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 3.5 }}
              >
                💋
              </motion.span>
            </h3>
            <ul className="space-y-3">
              {SOCIAL_LINKS.filter((l) => l.url || !l.hideUntilConfigured).map((link) => {
                const Icon = SOCIAL_ICONS[link.id] || MessageCircle;
                return (
                  <li key={link.id}>
                    {link.url ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-silver hover:text-acid hover:translate-x-1 transition-all duration-200"
                      >
                        <Icon className="w-4 h-4" />
                        {link.label}
                      </a>
                    ) : (
                      // Not configured yet: shown honestly as "soon", never as a dead "#" link.
                      <span className="flex items-center gap-2 text-sm text-silver/80" title="Official account coming soon">
                        <Icon className="w-4 h-4" />
                        {link.label}
                        <span className="rounded-full border border-midgray px-2 py-px font-mono text-[9px] tracking-wider text-chrome">
                          SOON
                        </span>
                      </span>
                    )}
                  </li>
                );
              })}
              <li className="pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-acid/60 px-3.5 py-1.5 text-xs font-bold text-acid hover:bg-acid hover:text-obsidian transition-colors duration-200"
                  data-hoverable
                >
                  <Mail className="w-3.5 h-3.5" />
                  Slide into our inbox
                </Link>
              </li>
              {CONTACT_EMAIL && (
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-silver hover:text-acid">
                    {CONTACT_EMAIL}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-midgray pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-silver">
            &copy; 2026 RE:SOLE. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              to="/welcome"
              className="text-xs text-silver hover:text-white transition-colors duration-200"
            >
              Change your vibe
            </Link>
            <Link
              to="/privacy"
              className="text-xs text-silver hover:text-white transition-colors duration-200"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="text-xs text-silver hover:text-white transition-colors duration-200"
            >
              Terms
            </Link>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-[11px] text-silver/80 mt-8">
          Demonstration website — not a live marketplace. All products, prices
          and listings are fictional.
        </p>
      </div>
    </footer>
  );
}
