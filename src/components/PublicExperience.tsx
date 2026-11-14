import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BadgeCheck, BookOpen, LockKeyhole, Menu, PanelsTopLeft, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  EMERGENCE_MEMBER_STORAGE_KEY,
  isValidInstituteMemberId,
  normalizeInstituteMemberId,
} from '../types/emergence';

export type DepthLevel = 0 | 1 | 2 | 3 | 4 | 5;
export type MotionIntensity = 'quiet' | 'cinematic' | 'spectacle';

export interface SceneConfig {
  name: string;
  intensity?: MotionIntensity;
  mobileFallback?: 'static' | 'reduced';
}

const publicNav = [
  { to: '/', label: 'Institute', icon: null },
  { to: '/emergence', label: 'Emergence', icon: null },
  { to: '/tools', label: 'Exchange', icon: PanelsTopLeft },
  { to: '/education', label: 'Field Lab', icon: BookOpen },
];

export function DepthLayer({
  depth,
  children,
  className = '',
  decorative = true,
}: {
  depth: DepthLevel;
  children?: ReactNode;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <div
      className={`depth-layer depth-${depth} ${className}`}
      data-depth={depth}
      aria-hidden={decorative ? 'true' : undefined}
    >
      {children}
    </div>
  );
}

export function Scene({
  config,
  children,
  className = '',
  id,
  style,
}: {
  config: SceneConfig;
  children: ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
}) {
  return (
    <section
      id={id}
      className={`cinematic-scene ${className}`}
      data-scene={config.name}
      data-intensity={config.intensity ?? 'spectacle'}
      data-mobile-fallback={config.mobileFallback ?? 'reduced'}
      style={style}
    >
      {children}
    </section>
  );
}

export function RevealText({
  children,
  as = 'div',
  className = '',
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  as?: 'div' | 'p' | 'span' | 'h1' | 'h2';
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const Component = motion[as];
  const reduceMotion = useReducedMotion();
  return (
    <Component
      className={className}
      initial={reduceMotion || immediate ? false : { opacity: 0, y: 32, clipPath: 'inset(0 0 100% 0)' }}
      animate={immediate ? { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Component>
  );
}

const constellationNodes = [
  { x: 10, y: 27 }, { x: 23, y: 12 }, { x: 37, y: 34 }, { x: 50, y: 17 },
  { x: 67, y: 31 }, { x: 83, y: 16 }, { x: 91, y: 45 }, { x: 73, y: 62 },
  { x: 53, y: 52 }, { x: 31, y: 68 }, { x: 13, y: 78 }, { x: 48, y: 86 },
  { x: 84, y: 83 },
];

export function NetworkField({ className = '', dense = false }: { className?: string; dense?: boolean }) {
  const nodes = dense ? [...constellationNodes, ...constellationNodes.map((node) => ({ x: 100 - node.x, y: Math.min(96, node.y + 9) }))] : constellationNodes;
  return (
    <div className={`network-field ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="presentation">
        <path className="network-path path-a" d="M7 75 C18 20 38 15 50 50 S78 86 94 22" />
        <path className="network-path path-b" d="M3 30 C28 55 54 5 98 68" />
        <path className="network-path path-c" d="M14 91 C32 60 64 73 88 9" />
      </svg>
      {nodes.map((node, index) => (
        <span
          key={`${node.x}-${node.y}-${index}`}
          className="network-point"
          style={{ left: `${node.x}%`, top: `${node.y}%`, animationDelay: `${-(index % 7) * 0.8}s` }}
        />
      ))}
    </div>
  );
}

function PublicHeader({ onApply }: { onApply: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header className="public-header">
      <div className="public-header__inner">
        <Link to="/" className="brand-lockup" aria-label="Sainpse Institute home">
          <img src="/sainpse-logo.svg" alt="" className="brand-lockup__mark" />
          <span><strong>Sainpse</strong><small>Institute of Augmented Intelligence</small></span>
        </Link>
        <nav className="public-nav" aria-label="Primary navigation">
          {publicNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => isActive ? 'is-active' : ''}>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="hidden xl:inline-flex items-center gap-2 px-3 py-1 border border-white/10 bg-white/[0.03] font-mono text-[10px] tracking-widest text-teal-300 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          <span>LIVE PROTOCOL · 24 NODES</span>
        </div>
        <button className="signal-button public-header__apply" type="button" onClick={onApply}>
          Apply <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="public-header__menu"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            className="public-nav-mobile"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          >
            {publicNav.map((item, index) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                <span>0{index + 1}</span>{item.label}
              </NavLink>
            ))}
            <button type="button" onClick={onApply}>Enter the selection path <ArrowRight /></button>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

const commercialCapabilities = [
  'Custom Web & Mobile Apps',
  'AI & Workflow Automation',
  '100% IP & Code Ownership',
  'Instant Cost & ROI Estimator',
];

export function PublicShell({
  children,
  onApply,
  showApply = true,
}: {
  children: ReactNode;
  onApply?: () => void;
  showApply?: boolean;
}) {
  const location = useLocation();
  const reduced = useReducedMotion();
  const [coarsePointer, setCoarsePointer] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMemberUnlocked, setIsMemberUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const savedMemberId = localStorage.getItem(EMERGENCE_MEMBER_STORAGE_KEY);
      return savedMemberId ? isValidInstituteMemberId(savedMemberId) : false;
    } catch {
      return false;
    }
  });
  const [memberIdInput, setMemberIdInput] = useState('');
  const [memberError, setMemberError] = useState<string | null>(null);

  useEffect(() => {
    if (isMemberUnlocked) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMemberUnlocked]);

  const handleMemberSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedId = normalizeInstituteMemberId(memberIdInput);
    if (!isValidInstituteMemberId(normalizedId)) {
      setMemberError('Invalid Member ID. Please check your credentials and try again.');
      return;
    }

    try {
      localStorage.setItem(EMERGENCE_MEMBER_STORAGE_KEY, normalizedId);
    } catch {
      // Ignore storage quota / security errors
    }

    setIsMemberUnlocked(true);
    setMemberError(null);
    setMemberIdInput('');
  };

  useEffect(() => {
    const media = window.matchMedia('(pointer: coarse)');
    const update = () => setCoarsePointer(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (reduced || coarsePointer) return;
    const root = document.querySelector<HTMLElement>('.public-experience');
    if (!root) return;
    const move = (event: PointerEvent) => {
      root.style.setProperty('--pointer-x', `${event.clientX / window.innerWidth}`);
      root.style.setProperty('--pointer-y', `${event.clientY / window.innerHeight}`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [coarsePointer, reduced]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const value = useMemo(() => ({ openApplication: onApply ?? (() => undefined), reduceMotion: Boolean(reduced || coarsePointer) }), [coarsePointer, onApply, reduced]);

  return (
      <div className={`public-experience ${value.reduceMotion ? 'motion-reduced' : ''}`}>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <div className="scroll-signal" aria-hidden="true"><span style={{ transform: `scaleX(${scrollProgress})` }} /></div>
        <div className="experience-noise" aria-hidden="true" />
        <div className="experience-vignette" aria-hidden="true" />
        <PublicHeader onApply={showApply ? value.openApplication : () => undefined} />
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={value.reduceMotion ? false : { opacity: 0, clipPath: 'inset(0 0 10% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={value.reduceMotion ? undefined : { opacity: 0, clipPath: 'inset(0 0 10% 0)' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
        <AnimatePresence>
          {!isMemberUnlocked ? (
            <motion.div
              className="institute-gate-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="institute-gate-title"
                data-testid="institute-member-gate-modal"
                className="institute-gate-modal__panel"
                initial={{ scale: 0.94, y: 18, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 12, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <section className="institute-gate-commercial-card" aria-label="Sainpse Emergence Commercial Studio">
                  <div className="institute-gate-commercial-badge">
                    <span className="institute-gate-pulse" aria-hidden="true" />
                    <Sparkles aria-hidden="true" />
                    <span>OPEN FOR BUSINESS · SAINPSE EMERGENCE</span>
                  </div>
                  <h3 className="institute-gate-commercial-title">
                    Build Custom Software, AI &amp; Smart Automation With Our Commercial Team
                  </h3>
                  <p className="institute-gate-commercial-desc">
                    Looking to launch a web or mobile app, automate operations, modernize legacy systems, or unlock data science ROI? Enter our commercial studio directly.
                  </p>
                  <ul className="institute-gate-commercial-pills" aria-label="Commercial capabilities">
                    {commercialCapabilities.map((item) => (
                      <li key={item}>
                        <BadgeCheck aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/emergence"
                    className="institute-gate-commercial-cta"
                    data-testid="institute-gate-commercial-cta"
                  >
                    <span>Explore Sainpse Emergence</span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                  <span className="institute-gate-commercial-note">
                    No Member ID required — explore solutions &amp; estimate your project instantly
                  </span>
                </section>

                <div className="institute-gate-divider" aria-hidden="true">
                  <span>OR ENTER INSTITUTE CREDENTIALS</span>
                </div>

                <section className="institute-gate-member-box">
                  <div className="institute-gate-member-header">
                    <div className="emergence-member-modal__icon">
                      <LockKeyhole aria-hidden="true" />
                    </div>
                    <div>
                      <p className="emergence-member-modal__eyebrow">Restricted Channel · Sainpse Institute</p>
                      <h2 id="institute-gate-title">Member ID required</h2>
                    </div>
                  </div>
                  <p className="emergence-member-modal__desc">
                    The Sainpse Institute — including the Institute Portal, Exchange, and Field Lab — is a private network reserved for verified member organizations. Enter your Member ID to unlock access.
                  </p>
                  <form onSubmit={handleMemberSubmit} className="emergence-member-modal__form">
                    <label htmlFor="institute-gate-member-input">Member ID</label>
                    <input
                      id="institute-gate-member-input"
                      data-testid="institute-gate-member-input"
                      type="text"
                      value={memberIdInput}
                      onChange={(event) => {
                        setMemberIdInput(event.target.value);
                        if (memberError) setMemberError(null);
                      }}
                      placeholder="Enter your Member ID"
                      autoComplete="off"
                      autoFocus
                    />
                    {memberError ? (
                      <p role="alert" className="emergence-member-modal__error">
                        {memberError}
                      </p>
                    ) : null}
                    <button
                      type="submit"
                      className="signal-button emergence-member-modal__submit"
                      data-testid="institute-gate-submit"
                    >
                      <span>Unlock Institute</span>
                      <ArrowRight aria-hidden="true" />
                    </button>
                  </form>
                </section>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
  );
}

export function PublicFooter({ onApply }: { onApply?: () => void }) {
  return (
    <footer className="public-footer">
      <div>
        <img src="/sainpse-logo.svg" alt="" />
        <p><strong>Sainpse Institute</strong><span>Institute of Augmented Intelligence</span></p>
      </div>
      <p className="public-footer__statement">Autonomy stays local.<br />Intelligence becomes shared.</p>
      <div className="public-footer__route-note"><span>Public routes</span><Link to="/tools">Exchange capability</Link><Link to="/education">Study in the field</Link></div>
      <div className="public-footer__links">
        <a href="mailto:marcusmadumo.k@live.com">Email</a>
        <a href="https://github.com/Sainpse" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/company/sainpse" target="_blank" rel="noreferrer">LinkedIn</a>
        {onApply ? <button type="button" onClick={onApply}>Apply <ArrowRight /></button> : null}
      </div>
    </footer>
  );
}
