import { motion } from 'framer-motion';

const ACCENT_CLASSES = {
  acid: 'text-acid',
  cherry: 'text-cherry',
  electric: 'text-electric',
};

const SectionHeader = ({
  label,
  title,
  description,
  accentColor = 'acid',
  align = 'left',
}) => {
  const accentClass = ACCENT_CLASSES[accentColor] || ACCENT_CLASSES.acid;
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 56 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col gap-3 ${alignClass}`}
    >
      {label && (
        <span
          className={`font-mono text-xs uppercase tracking-[0.2em] ${accentClass}`}
        >
          {label}
        </span>
      )}

      {title && (
        <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-5xl">
          {title}
        </h2>
      )}

      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-silver md:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
