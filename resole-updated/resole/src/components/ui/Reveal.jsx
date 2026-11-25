import { motion, useReducedMotion } from 'framer-motion';
import { EASE, VIEWPORT, staggerParent, staggerItem } from '../../lib/motion';

/** Fade + rise on scroll. */
export function Reveal({ children, delay = 0, y = 48, className = '', as = 'div' }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.85, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

/** Parent that staggers any <StaggerItem> children as it scrolls in. */
export function StaggerGroup({ children, className = '', stagger = 0.1, delay = 0 }) {
  return (
    <motion.div
      variants={staggerParent(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}

/** Headline that reveals word by word (masked rise). */
export function WordReveal({ text, className = '', wordClass = '', delay = 0, as = 'span', inView = false }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.span;
  const words = String(text).split(' ');
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.08em]" aria-hidden="true">
          <motion.span
            className={`inline-block ${wordClass}`}
            initial={reduce ? false : { y: '110%', rotate: 3 }}
            {...(inView
              ? { whileInView: { y: 0, rotate: 0 }, viewport: VIEWPORT }
              : { animate: { y: 0, rotate: 0 } })}
            transition={{ duration: 0.8, delay: delay + i * 0.07, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Image with a clip-path wipe reveal + settle zoom. Lazy loaded, async decoding.
 * `alt` is required: describe what the image actually is.
 */
export function RevealImage({ src, alt, className = '', imgClassName = '', delay = 0, direction = 'up' }) {
  const from = {
    up: 'inset(100% 0% 0% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
  }[direction];
  return (
    <motion.div
      initial={{ clipPath: from }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={VIEWPORT}
      transition={{ duration: 1.1, delay, ease: EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        initial={{ scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.6, delay, ease: EASE }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </motion.div>
  );
}
