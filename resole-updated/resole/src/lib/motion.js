// RE:SOLE — shared motion tokens. Reduced motion is honoured globally via
// <MotionConfig reducedMotion="user"> in main.jsx (transforms are disabled).
export const EASE = [0.16, 1, 0.3, 1];
export const SPRING = { type: 'spring', stiffness: 380, damping: 28 };
export const SOFT_SPRING = { type: 'spring', stiffness: 220, damping: 26 };
export const VIEWPORT = { once: true, margin: '-80px' };

export const staggerParent = (stagger = 0.1, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

export const staggerItem = {
  hidden: { opacity: 0, y: 44, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.75, ease: EASE } },
};
