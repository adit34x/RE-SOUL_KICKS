import { Navigate, useLocation } from 'react-router-dom';
import { useStore } from '../../store/useStore';

/**
 * Protects the main site behind the entry flow, without affecting navigation
 * inside it:
 *   no session, no identity -> /welcome   (first visit)
 *   no session, has identity -> /login    (picked a vibe, hasn't signed in)
 *   session                  -> render the site (returning visitors skip the flow)
 * The attempted path is carried in ?next= so deep links survive the flow.
 * It only ever redirects OUT of the site, and /welcome + /login never redirect
 * back to a gated route unless a session exists, so there is no loop.
 */
export default function EntryGate({ children }) {
  const session = useStore((s) => s.session);
  const identity = useStore((s) => s.identity);
  const { pathname, search, hash } = useLocation();

  if (!session) {
    const target = pathname + search + hash;
    const q = target === '/' ? '' : `?next=${encodeURIComponent(target)}`;
    return <Navigate to={`${identity ? '/login' : '/welcome'}${q}`} replace />;
  }
  return children;
}
