import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { safeNext, themeFor } from '../lib/entry';
import { EASE } from '../lib/motion';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (mode, v) => {
  const e = {};
  if (mode === 'register' && v.name.trim().length < 2) e.name = 'Tell us what to call you (at least 2 characters).';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email, like you@example.com.';
  if (mode !== 'forgot') {
    if (v.password.length < 8) e.password = 'Password needs at least 8 characters.';
  }
  if (mode === 'register' && v.confirm !== v.password) e.confirm = "Passwords don't match.";
  return e;
};

const COPY = {
  login: { title: 'WELCOME BACK.', sub: 'Log in to enter RE:SOLE.', cta: 'LOG IN' },
  register: { title: 'JOIN THE ROTATION.', sub: 'Create an account to enter RE:SOLE.', cta: 'CREATE ACCOUNT' },
  forgot: { title: 'LOST THE PLOT?', sub: 'Enter your email and we will show you how recovery works.', cta: 'SEND RESET LINK' },
};

export default function Login() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const identity = useStore((s) => s.identity);
  const session = useStore((s) => s.session);
  const signIn = useStore((s) => s.signIn);
  const next = safeNext(params.get('next'));

  const [mode, setMode] = useState('login');
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '' });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [recoverySent, setRecoverySent] = useState(false);

  // Already signed in -> straight into the site. No identity -> choose one first.
  if (session) return <Navigate to={next} replace />;
  if (!identity) {
    return <Navigate to={`/welcome${next !== '/' ? `?next=${encodeURIComponent(next)}` : ''}`} replace />;
  }

  const t = themeFor(identity);
  const art = identity === 'baddies' ? '/images/editorial/baddies-banner.jpg' : '/images/editorial/broski-banner.jpg';
  const errors = validate(mode, values);
  const show = (f) => (submitted || touched[f]) && errors[f];

  const set = (f) => (e) => setValues((v) => ({ ...v, [f]: e.target.value }));
  const blur = (f) => () => setTouched((x) => ({ ...x, [f]: true }));

  const switchMode = (m) => {
    setMode(m);
    setSubmitted(false);
    setTouched({});
    setRecoverySent(false);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;
    setBusy(true);
    // DEMONSTRATION ONLY — no server, no real authentication.
    setTimeout(() => {
      setBusy(false);
      if (mode === 'forgot') {
        setRecoverySent(true);
        return;
      }
      const name = mode === 'register' ? values.name.trim() : values.email.split('@')[0];
      signIn({ name, email: values.email.trim() });
      navigate(next, { replace: true });
    }, 700);
  };

  const field = (id, label, type, extra = {}) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-mono text-xs font-bold tracking-wider text-chrome">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={id === 'password' && showPw ? 'text' : type}
          value={values[id]}
          onChange={set(id)}
          onBlur={blur(id)}
          aria-invalid={!!show(id)}
          aria-describedby={show(id) ? `${id}-err` : undefined}
          className={`w-full rounded-xl border bg-obsidian px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-silver/80 ${t.focusBorder} ${
            show(id) ? 'border-error' : 'border-midgray'
          }`}
          {...extra}
        />
        {id === 'password' && (
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            aria-label={showPw ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-silver hover:text-white"
          >
            {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      <AnimatePresence>
        {show(id) && (
          <motion.p
            id={`${id}-err`}
            role="alert"
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 flex items-start gap-1.5 text-xs text-error"
          >
            <AlertCircle size={14} className="mt-px shrink-0" />
            {errors[id]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="min-h-[100dvh] bg-obsidian text-white lg:grid lg:grid-cols-2">
      {/* Visual side */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="relative h-44 overflow-hidden sm:h-56 lg:h-auto"
      >
        <motion.img
          src={art}
          alt={`${t.name} editorial sneaker photography`}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1.03 }}
          transition={{ duration: 2, ease: EASE }}
          className="absolute inset-0 h-full w-full object-cover opacity-85 will-change-transform"
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 ${identity === 'baddies' ? 'to-cherry/30' : 'to-electric/30'}`} />
        <div className="relative z-10 flex h-full flex-col justify-between p-6 lg:p-12">
          <Link to="/welcome" className="inline-flex w-fit items-center gap-2 font-mono text-xs font-bold text-chrome hover:text-white" data-hoverable>
            <ArrowLeft size={14} /> CHANGE VIBE
          </Link>
          <div>
            <p className="font-display text-3xl font-black tracking-tight lg:text-5xl">
              RE<span className="text-acid">:</span>SOLE
            </p>
            <p className={`mt-1 font-mono text-xs font-bold tracking-[0.2em] ${t.text}`}>
              {identity === 'baddies' ? 'HEY, BADDIE.' : "WHAT'S GOOD, BROSKI?"}
            </p>
            <p className="mt-2 hidden max-w-sm text-sm text-chrome lg:block">OLD KICKS. NEW STORIES.</p>
          </div>
        </div>
      </motion.div>

      {/* Form side */}
      <div className="flex items-center justify-center px-5 py-10 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="w-full max-w-md"
        >
          <span className={`inline-block rounded-full border px-3 py-1 font-mono text-[11px] font-bold tracking-wider ${t.chip}`}>
            {t.name} MODE
          </span>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <h1 className="mt-4 font-display text-4xl font-black uppercase leading-none tracking-tight">{COPY[mode].title}</h1>
              <p className="mt-2 text-sm text-chrome">{COPY[mode].sub}</p>

              {mode === 'forgot' && recoverySent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 rounded-xl border border-success/40 bg-success/10 p-4 text-sm"
                  role="status"
                >
                  <p className="flex items-center gap-2 font-bold text-success">
                    <CheckCircle2 size={16} /> Demo only — no email was sent.
                  </p>
                  <p className="mt-1 text-chrome">
                    In a live version, a reset link would go to <strong className="text-white">{values.email}</strong>.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="mt-8 space-y-4">
                  {mode === 'register' && field('name', 'NAME', 'text', { autoComplete: 'name', placeholder: 'What should we call you?' })}
                  {field('email', 'EMAIL', 'email', { autoComplete: 'email', placeholder: 'you@example.com', inputMode: 'email' })}
                  {mode !== 'forgot' &&
                    field('password', 'PASSWORD', 'password', {
                      autoComplete: mode === 'register' ? 'new-password' : 'current-password',
                      placeholder: 'At least 8 characters',
                    })}
                  {mode === 'register' && field('confirm', 'CONFIRM PASSWORD', 'password', { autoComplete: 'new-password', placeholder: 'Type it again' })}

                  {mode === 'login' && (
                    <button type="button" onClick={() => switchMode('forgot')} className={`text-xs font-bold underline-offset-4 hover:underline ${t.text}`}>
                      Forgot your password?
                    </button>
                  )}

                  <motion.button
                    type="submit"
                    disabled={busy}
                    whileHover={{ scale: busy ? 1 : 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 font-display text-sm font-black tracking-wider text-white shadow-xl outline-none focus-visible:ring-4 disabled:opacity-70 ${t.bg} ${t.bgHover} ${t.glow} ${t.ring}`}
                  >
                    {busy ? <Loader2 size={18} className="animate-spin" /> : COPY[mode].cta}
                  </motion.button>
                </form>
              )}

              <div className="mt-6 text-center text-sm text-chrome">
                {mode === 'login' && (
                  <>
                    New here?{' '}
                    <button onClick={() => switchMode('register')} className={`font-bold underline-offset-4 hover:underline ${t.text}`}>
                      Create an account
                    </button>
                  </>
                )}
                {mode === 'register' && (
                  <>
                    Already in?{' '}
                    <button onClick={() => switchMode('login')} className={`font-bold underline-offset-4 hover:underline ${t.text}`}>
                      Log in
                    </button>
                  </>
                )}
                {mode === 'forgot' && (
                  <button onClick={() => switchMode('login')} className={`font-bold underline-offset-4 hover:underline ${t.text}`}>
                    Back to log in
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
