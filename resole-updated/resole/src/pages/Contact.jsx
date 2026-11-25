import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ExternalLink, Copy, Check, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import { CONTACT_EMAIL, GMAIL_COMPOSE_URL } from '../config/site';
import { WordReveal } from '../components/ui/Reveal';
import { useStore } from '../store/useStore';

export default function Contact() {
  const [params] = useSearchParams();
  const addToast = useStore((s) => s.addToast);
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState(params.get('subject') || '');
  const [body, setBody] = useState('');

  const copyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    addToast('Email copied to clipboard: ' + CONTACT_EMAIL, 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  // Build prepopulated compose URLs
  const encodedSubject = encodeURIComponent(subject || 'RE:SOLE Inquiry');
  const encodedBody = encodeURIComponent(body || '');

  const dynamicGmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodedSubject}&body=${encodedBody}`;
  const dynamicMailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;

  return (
    <div className="min-h-screen bg-obsidian pb-24 pt-28 text-white">
      <div className="container-resole max-w-2xl">
        <span className="font-mono text-xs font-bold tracking-[0.25em] text-acid">CONTACT</span>
        <h1 className="mt-3 font-display text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
          <WordReveal text="SLIDE INTO OUR INBOX." />
        </h1>
        <p className="mt-4 text-base text-chrome leading-relaxed">
          Questions about sizing, sneaker authentication, buyback payouts, or custom care orders?
          Drop us a direct line and our team will get back to you within 24 hours.
        </p>

        {/* Primary Contact Action Card */}
        <div className="mt-8 rounded-3xl border-2 border-midgray bg-darkgray/80 p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-midgray">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-acid/10 border border-acid/30 text-acid flex items-center justify-center shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase text-silver tracking-wider block">OFFICIAL EMAIL</span>
                <a
                  href={dynamicGmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-black text-xl sm:text-2xl text-white hover:text-acid transition-colors underline decoration-acid/40 underline-offset-4"
                  aria-label={`Email us at ${CONTACT_EMAIL} via Gmail`}
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-obsidian border border-midgray hover:border-chrome/60 text-xs font-mono font-bold text-silver hover:text-white transition-all self-start sm:self-center"
              aria-label="Copy email address"
            >
              {copied ? <Check size={14} className="text-acid" /> : <Copy size={14} />}
              <span>{copied ? 'COPIED' : 'COPY'}</span>
            </button>
          </div>

          {/* Quick Note Pre-populator */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-silver">
              <MessageSquare size={14} className="text-acid" />
              <span>PRE-FILL YOUR EMAIL (OPTIONAL)</span>
            </div>

            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject (e.g. Authentication Question, Order Help)"
              className="w-full rounded-xl border border-midgray bg-obsidian px-4 py-3 text-sm text-white outline-none focus:border-acid transition-colors placeholder:text-silver/60"
              aria-label="Email Subject"
            />

            <textarea
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Your note or message..."
              className="w-full rounded-xl border border-midgray bg-obsidian px-4 py-3 text-sm text-white outline-none focus:border-acid transition-colors placeholder:text-silver/60 resize-none"
              aria-label="Email Message"
            />
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {/* Gmail Direct Compose */}
            <motion.a
              href={dynamicGmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 flex items-center justify-center gap-2 rounded-full bg-acid px-6 py-4 font-display font-black text-xs uppercase tracking-wider text-obsidian shadow-xl shadow-acid/20 hover:bg-acid-dark transition-colors"
              aria-label="Open new email in Gmail"
            >
              <ExternalLink size={16} />
              COMPOSE IN GMAIL
            </motion.a>

            {/* Standard Mailto Fallback */}
            <motion.a
              href={dynamicMailtoUrl}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 rounded-full border border-chrome/50 px-6 py-4 font-display font-bold text-xs uppercase tracking-wider text-white hover:border-acid hover:text-acid transition-colors"
              aria-label="Open default mail client"
            >
              DEFAULT MAIL APP
            </motion.a>
          </div>
        </div>

        {/* Support Highlights */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs text-silver">
          <div className="p-4 rounded-2xl bg-darkgray/40 border border-midgray/60">
            <span className="text-acid font-bold block mb-1">RESPONSE TIME</span>
            Under 24 hours Monday through Saturday.
          </div>
          <div className="p-4 rounded-2xl bg-darkgray/40 border border-midgray/60">
            <span className="text-acid font-bold block mb-1">AUTHENTICATION</span>
            Include clear outsole, stitching & tag photos.
          </div>
          <div className="p-4 rounded-2xl bg-darkgray/40 border border-midgray/60">
            <span className="text-acid font-bold block mb-1">DIRECT BUYBACK</span>
            Mention shoe size, box status & target price.
          </div>
        </div>
      </div>
    </div>
  );
}
