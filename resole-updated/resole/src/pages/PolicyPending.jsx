import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const COPY = {
  privacy: { title: 'PRIVACY POLICY', body: "Our privacy policy is being finalised. Until it's published, this demonstration site stores only your cart, wishlist, vibe and demo sign-in details in your own browser, and sends nothing to a server." },
  terms: { title: 'TERMS', body: "Our terms of service are being finalised and will be published here before RE:SOLE goes live. This demonstration site is not a live marketplace." },
};

export default function PolicyPending({ kind = 'terms' }) {
  const c = COPY[kind];
  return (
    <div className="flex min-h-[70vh] items-center bg-obsidian pb-20 pt-32 text-white">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="container-resole max-w-xl">
        <span className="font-mono text-xs font-bold tracking-[0.25em] text-acid">COMING SOON</span>
        <h1 className="mt-3 font-display text-5xl font-black uppercase tracking-tight">{c.title}</h1>
        <p className="mt-4 text-base text-chrome">{c.body}</p>
        <div className="mt-6 flex gap-3">
          <Link to="/faqs" className="rounded-full bg-acid px-6 py-3 font-display text-xs font-black text-obsidian hover:bg-acid-dark" data-hoverable>READ THE FAQ</Link>
          <Link to="/contact" className="rounded-full border border-chrome/40 px-6 py-3 font-display text-xs font-bold hover:border-acid hover:text-acid" data-hoverable>CONTACT US</Link>
        </div>
      </motion.div>
    </div>
  );
}
