// Entry-flow helpers.
export const IDENTITIES = ['baddies', 'broski'];

/** Only allow same-site internal paths; never bounce back into the entry screens. */
export function safeNext(next) {
  if (!next || typeof next !== 'string') return '/';
  if (!next.startsWith('/') || next.startsWith('//')) return '/';
  if (next.startsWith('/welcome') || next.startsWith('/login')) return '/';
  return next;
}

export const THEME = {
  baddies: {
    id: 'baddies',
    name: 'BADDIES',
    text: 'text-cherry',
    bg: 'bg-cherry-btn',
    bgHover: 'hover:bg-cherry-dark',
    border: 'border-cherry',
    borderSoft: 'border-cherry/40',
    soft: 'bg-cherry/15',
    ring: 'focus-visible:ring-cherry',
    focusBorder: 'focus:border-cherry',
    grad: 'text-gradient-cherry',
    glow: 'shadow-cherry/40',
    chip: 'bg-cherry/15 text-cherry border-cherry/50',
  },
  broski: {
    id: 'broski',
    name: 'BROSKI',
    text: 'text-electric',
    bg: 'bg-electric-btn',
    bgHover: 'hover:bg-electric-dark',
    border: 'border-electric',
    borderSoft: 'border-electric/40',
    soft: 'bg-electric/15',
    ring: 'focus-visible:ring-electric',
    focusBorder: 'focus:border-electric',
    grad: 'text-gradient-electric',
    glow: 'shadow-electric/40',
    chip: 'bg-electric/15 text-electric border-electric/50',
  },
  default: {
    id: 'default',
    name: 'RE:SOLE',
    text: 'text-acid',
    bg: 'bg-acid',
    bgHover: 'hover:bg-acid-dark',
    border: 'border-acid',
    borderSoft: 'border-acid/40',
    soft: 'bg-acid/15',
    ring: 'focus-visible:ring-acid',
    focusBorder: 'focus:border-acid',
    grad: 'text-gradient-acid',
    glow: 'shadow-acid/40',
    chip: 'bg-acid/15 text-acid border-acid/50',
  },
};
export const themeFor = (identity) => THEME[identity] || THEME.default;
