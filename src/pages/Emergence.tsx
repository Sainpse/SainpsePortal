import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, BarChart3, BrainCircuit, Check, Code2, ExternalLink,
  Globe, Layers3, LockKeyhole, Menu, MessageCircle, Radar, ShieldCheck, Sparkles, X,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import EmergenceCommercialEngine3D from '../components/EmergenceCommercialEngine3D';
import EmergenceConfigurator from '../components/EmergenceConfigurator';
import EmergenceCalculator from '../components/EmergenceCalculator';
import EmergenceRoiSimulator from '../components/EmergenceRoiSimulator';
import EmergenceFaqGuarantees from '../components/EmergenceFaqGuarantees';
import EmergenceThemeToggle, { EMERGENCE_THEME_STORAGE_KEY } from '../components/EmergenceThemeToggle';
import EmergenceTimeline from '../components/EmergenceTimeline';
import { EmergenceQuote } from '../components/EmergenceQuote';
import { DepthLayer, NetworkField, RevealText, Scene } from '../components/PublicExperience';
import {
  AADD_CAMPAIGN_NAME,
  AADD_CAMPAIGN_SHORT,
  AADD_CAMPAIGN_WINDOW,
  EMERGENCE_MEMBER_STORAGE_KEY,
  SERVICE_CAMPAIGN_PRICING,
  isValidInstituteMemberId,
  normalizeInstituteMemberId,
  servicePillars,
  type ConfiguratorModuleId,
} from '../types/emergence';

const serviceIcons = {
  development: Code2,
  consulting: BrainCircuit,
  'data-science': BarChart3,
};

const serviceDetails = {
  development: ['Web and product engineering', 'Mobile and desktop applications', 'Legacy system modernization', 'Integrations and APIs'],
  consulting: ['Technology strategy', 'Digital transformation', 'Process optimization', 'Innovation workshops'],
  'data-science': ['Predictive analytics', 'Applied machine learning', 'Data visualization', 'Business intelligence'],
};

const serviceOutcomes: Record<'development' | 'consulting' | 'data-science', string> = {
  development: 'Typical first milestone: 2–4 weeks',
  consulting: 'Deliverable: Fixed-scope blueprint & ROI plan',
  'data-science': 'Deliverable: Live dashboards & decision tools',
};

const industryHighlights = [
  {
    sector: 'Water & Industrial Engineering · Pazogen',
    outcome: 'Modernized digital presence turning deep engineering credibility into qualified B2B inquiries.',
    metric: '100% Executive & Mobile Ready',
  },
  {
    sector: 'Financial & Professional Services · Automated Client Portal',
    outcome: 'Self-service onboarding, POPIA-aligned document workflows, and instant executive reporting.',
    metric: '65% Faster Client Onboarding',
  },
  {
    sector: 'Operations & Supply Chain · Executive ZAR Analytics',
    outcome: 'Unified spreadsheet & ERP data streams into live cost, margin, and stock forecasting.',
    metric: 'Single Source of Truth in ZAR',
  },
];

const process = [
  { number: '01', title: 'Discover', body: 'Understand your business goals, day-to-day workflows, and where technology can make the biggest measurable difference.' },
  { number: '02', title: 'Define', body: 'Turn complex challenges into a clear project plan, fixed timeline, and honest budget before a single line of code is written.' },
  { number: '03', title: 'Deliver', body: 'Build in steady weekly steps with live progress demos you can test, so there are never any surprises.' },
  { number: '04', title: 'Evolve', body: 'Launch smoothly, train your team, and stay alongside you to improve reliability and value over time.' },
];

const heroProposalValues = [
  {
    id: 'expand',
    indexLabel: '01',
    title: 'EXPAND',
    summary: 'Scalable software & portals that compound reach, revenue, and owned IP.',
    moduleId: 'go-to-market' as ConfiguratorModuleId,
    positionClass: 'label-build',
  },
  {
    id: 'automate',
    indexLabel: '02',
    title: 'AUTOMATE',
    summary: 'Research-backed workflows and integrations that cut manual bottlenecks without lock-in.',
    moduleId: 'venture-scaling' as ConfiguratorModuleId,
    positionClass: 'label-think',
  },
  {
    id: 'augment',
    indexLabel: '03',
    title: 'AUGMENT',
    summary: 'Augmented Intelligence turning live operational data into sharper human decisions.',
    moduleId: 'ip-incubation' as ConfiguratorModuleId,
    positionClass: 'label-learn',
  },
] as const;

function scrollToQuote() {
  document.querySelector('#quote')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

const DIRECT_WHATSAPP_URL =
  'https://wa.me/27749442626?text=Hello%20Sainpse%20Emergence%20%E2%80%94%20I%20would%20like%20to%20discuss%20accelerating%20a%20project.';

interface EmergenceHeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: (nextTheme: 'dark' | 'light') => void;
  isMemberUnlocked: boolean;
  onOpenMemberGate: () => void;
}

function EmergenceHeader({ theme, onToggleTheme, isMemberUnlocked, onOpenMemberGate }: EmergenceHeaderProps) {
  const [open, setOpen] = useState(false);
  const links = [
    ['Services', '#services'],
    ['Configurator', '#configurator'],
    ['Calculator', '#calculator'],
    ['ROI', '#roi'],
    ['Roadmap', '#timeline'],
    ['Work', '#work'],
    ['FAQ', '#faq'],
    ['Quote', '#quote'],
  ];

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <header className="emergence-header">
      <div className="emergence-header__inner">
        <Link to="/emergence" className="emergence-brand" aria-label="Sainpse Emergence home">
          <img src="/sainpse-logo.svg" alt="" />
          <span><strong>Sainpse</strong><small>Emergence</small></span>
        </Link>
        <nav className="emergence-nav" aria-label="Emergence navigation">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <Link to="/aadd" className="emergence-nav__aadd">{AADD_CAMPAIGN_SHORT}</Link>
          {isMemberUnlocked ? (
            <Link to="/" className="emergence-nav__institute">Institute <ExternalLink /></Link>
          ) : (
            <button
              type="button"
              className="emergence-nav__institute emergence-nav__member-trigger"
              onClick={onOpenMemberGate}
              data-testid="emergence-member-gate-trigger"
            >
              <LockKeyhole /> Member ID
            </button>
          )}
        </nav>
        <div className="emergence-header__actions">
          <EmergenceThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button type="button" className="emergence-button emergence-header__cta" onClick={scrollToQuote}>Start a project <ArrowRight /></button>
        </div>
        <button type="button" className="emergence-header__menu" aria-expanded={open} aria-controls="emergence-mobile-nav" aria-label="Toggle Emergence navigation" onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav id="emergence-mobile-nav" className="emergence-mobile-nav" aria-label="Emergence mobile navigation" initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}>
            {links.map(([label, href], index) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                <span>{index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
                {label}
              </a>
            ))}
            <Link to="/aadd" onClick={() => setOpen(false)}><span>09</span>{AADD_CAMPAIGN_SHORT}</Link>
            {isMemberUnlocked ? (
              <Link to="/" onClick={() => setOpen(false)}><span>10</span>Institute</Link>
            ) : (
              <button
                type="button"
                className="emergence-mobile-nav__member"
                onClick={() => {
                  setOpen(false);
                  onOpenMemberGate();
                }}
              >
                <span>10</span>Member ID <LockKeyhole />
              </button>
            )}
            <a href={DIRECT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}><span>11</span>WhatsApp +27 74 944 2626</a>
            <div className="emergence-mobile-nav__footer">
              <EmergenceThemeToggle theme={theme} onToggle={onToggleTheme} testId="emergence-theme-toggle-mobile" />
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default function Emergence() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pazogenPreview, setPazogenPreview] = useState<'overview' | 'experience' | 'live'>('overview');
  const [meterhubPreview, setMeterhubPreview] = useState<'overview' | 'live'>('overview');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(EMERGENCE_THEME_STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return saved;
      } catch {
        // Ignore storage errors in restricted environments
      }
      return document.documentElement.classList.contains('emergence-theme-light') ? 'light' : 'dark';
    }
    return 'dark';
  });
  const [isMemberUnlocked, setIsMemberUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const savedMemberId = localStorage.getItem(EMERGENCE_MEMBER_STORAGE_KEY);
      return savedMemberId ? isValidInstituteMemberId(savedMemberId) : false;
    } catch {
      return false;
    }
  });
  const [memberModalOpen, setMemberModalOpen] = useState(false);
  const [memberIdInput, setMemberIdInput] = useState('');
  const [memberError, setMemberError] = useState<string | null>(null);
  const [activeProposalIndex, setActiveProposalIndex] = useState(0);
  const [pinnedProposalIndex, setPinnedProposalIndex] = useState<number | null>(null);
  const [isProposalHovered, setIsProposalHovered] = useState(false);
  const [configuratorModuleId, setConfiguratorModuleId] = useState<ConfiguratorModuleId | null>(null);

  useEffect(() => {
    if (reduceMotion || isProposalHovered || pinnedProposalIndex !== null) return;
    const timer = window.setInterval(() => {
      setActiveProposalIndex((prev) => (prev + 1) % heroProposalValues.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [reduceMotion, isProposalHovered, pinnedProposalIndex]);

  const exploreProposalModule = (idx: number) => {
    const proposal = heroProposalValues[idx];
    if (!proposal) return;
    setConfiguratorModuleId(proposal.moduleId);
    document.querySelector('#configurator')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const openMemberGate = () => {
    setMemberError(null);
    setMemberModalOpen(true);
  };

  const closeMemberGate = () => {
    setMemberModalOpen(false);
    setMemberError(null);
  };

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
    setMemberModalOpen(false);
  };

  useEffect(() => {
    if (!memberModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMemberGate();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [memberModalOpen]);

  const handleThemeToggle = (nextTheme: 'dark' | 'light') => {
    setTheme(nextTheme);
    try {
      localStorage.setItem(EMERGENCE_THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage quota / security errors
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle('emergence-theme-light', theme === 'light');
  }, [theme]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === EMERGENCE_THEME_STORAGE_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
        setTheme(e.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);

    let observer: MutationObserver | null = null;
    let isMounted = true;
    if (typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => {
        if (!isMounted) return;
        const isLight = document.documentElement.classList.contains('emergence-theme-light');
        setTheme((prev) => {
          const next = isLight ? 'light' : 'dark';
          return prev === next ? prev : next;
        });
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }

    return () => {
      isMounted = false;
      window.removeEventListener('storage', handleStorage);
      observer?.disconnect();
      document.documentElement.classList.remove('emergence-theme-light');
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'auto' });
      });
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const scenes = root.querySelectorAll<HTMLElement>('.emergence-scene');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-active', entry.isIntersecting));
    }, { threshold: .08, rootMargin: '80px 0px' });
    scenes.forEach((scene) => observer.observe(scene));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    if (reduceMotion || coarse) return;
    const root = rootRef.current;
    if (!root) return;
    const onPointerMove = (event: PointerEvent) => {
      if (!window.innerWidth || !window.innerHeight) return;
      root.style.setProperty('--pointer-x', `${event.clientX / window.innerWidth}`);
      root.style.setProperty('--pointer-y', `${event.clientY / window.innerHeight}`);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reduceMotion]);

  return (
    <div ref={rootRef} className={`emergence-experience${theme === 'light' ? ' emergence-theme-light' : ''}`}>
      <a href="#emergence-main" className="skip-link">Skip to content</a>
      <div className="emergence-scroll-signal" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>
      <div className="emergence-noise" aria-hidden="true" />
      <EmergenceHeader
        theme={theme}
        onToggleTheme={handleThemeToggle}
        isMemberUnlocked={isMemberUnlocked}
        onOpenMemberGate={openMemberGate}
      />

      <main id="emergence-main">
        <Scene config={{ name: 'emergence-awakening' }} className="emergence-scene emergence-hero">
          <DepthLayer depth={0}><div className="emergence-hero__void" /><div className="emergence-grid" /></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--teal" /><div className="emergence-glow emergence-glow--amber" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField dense /><div className="emergence-orbit emergence-orbit--a" /><div className="emergence-orbit emergence-orbit--b" /></DepthLayer>
          <DepthLayer depth={3} className="emergence-hero__bg-accent"><div className="emergence-hero__ambient-ring" /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer emergence-hero__copy-layer">
            <div className="emergence-shell emergence-hero__grid">
              <div className="emergence-hero__copy">
                <p className="emergence-eyebrow"><span /> Sainpse Emergence · Technology, Advisory &amp; Applied AI</p>
                <h1><span>Accelerate</span><em>your advantage.</em></h1>
                <p className="emergence-hero__lede">We partner with South African businesses to design, build, and modernize reliable software, streamline operations, and turn data into clear decisions.</p>
                <Link to="/aadd" className="emergence-aadd-banner" data-testid="emergence-aadd-banner">
                  <span className="emergence-aadd-banner__pill">90% OFF · 6 MONTHS</span>
                  <span className="emergence-aadd-banner__copy">
                    <strong>{AADD_CAMPAIGN_NAME}</strong>
                    <small>{AADD_CAMPAIGN_WINDOW} · Why prices dropped 90%</small>
                  </span>
                  <ArrowRight />
                </Link>
                <div className="emergence-hero__actions">
                  <button type="button" className="emergence-button" onClick={scrollToQuote}>Shape your project <ArrowRight /></button>
                  <a href="#services" className="emergence-text-link">Explore capabilities <ArrowDown /></a>
                </div>
                <div className="emergence-hero__signal"><span>Based in South Africa · Trusted Commercial Partner</span><strong>Development · Consulting · Data Science</strong></div>
              </div>

              <div className="emergence-hero__visual">
                <div className="emergence-hero__telemetry-stage">
                  <div className="emergence-telemetry-header" aria-label="Commercial Partner Status">
                    <span className="emergence-telemetry-header__tag">
                      <span className="emergence-telemetry-pulse" />
                      SAINPSE EMERGENCE · COMMERCIAL PARTNER
                    </span>
                    <span className="emergence-telemetry-header__status">JOHANNESBURG, SOUTH AFRICA</span>
                  </div>

                  <div
                    className="emergence-hero__mark-wrap"
                    onMouseLeave={() => setIsProposalHovered(false)}
                  >
                    <EmergenceCommercialEngine3D
                      theme={theme}
                      className="emergence-hero__engine-3d"
                      activePillar={activeProposalIndex}
                    />
                    <div className="emergence-hero__mark-halo" aria-hidden="true" />
                    <img className="emergence-hero__mark" src="/sainpse-logo.svg" alt="Sainpse network tree emblem" />
                    {heroProposalValues.map((proposal, idx) => {
                      const isActive = activeProposalIndex === idx;
                      return (
                        <button
                          key={proposal.id}
                          type="button"
                          aria-pressed={isActive}
                          data-testid={`emergence-proposal-value-${proposal.id}`}
                          className={`emergence-mark-label ${proposal.positionClass}${isActive ? ' is-active' : ''}`}
                          onMouseEnter={() => {
                            setIsProposalHovered(true);
                            setActiveProposalIndex(idx);
                          }}
                          onFocus={() => {
                            setIsProposalHovered(true);
                            setActiveProposalIndex(idx);
                          }}
                          onBlur={() => setIsProposalHovered(false)}
                          onClick={() => {
                            if (pinnedProposalIndex === idx) {
                              exploreProposalModule(idx);
                            } else {
                              setPinnedProposalIndex(idx);
                              setActiveProposalIndex(idx);
                            }
                          }}
                        >
                          <span className="emergence-mark-label__idx">{proposal.indexLabel}</span>
                          <span className="emergence-mark-label__text">{proposal.title}</span>
                        </button>
                      );
                    })}

                    <span className="emergence-telemetry-coord emergence-telemetry-coord--n" aria-hidden="true">
                      Built Around Your Business
                    </span>
                    <span className="emergence-telemetry-coord emergence-telemetry-coord--s" aria-hidden="true">
                      100% Client-Owned IP
                    </span>
                  </div>

                  <div className="emergence-proposal-readout" aria-live="polite">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={heroProposalValues[activeProposalIndex].id}
                        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <strong>{heroProposalValues[activeProposalIndex].indexLabel} · {heroProposalValues[activeProposalIndex].title}</strong>
                        <span>{heroProposalValues[activeProposalIndex].summary}</span>
                        <button
                          type="button"
                          className="emergence-proposal-readout__cta"
                          onClick={() => exploreProposalModule(activeProposalIndex)}
                        >
                          Explore <ArrowRight />
                        </button>
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  <div className="emergence-telemetry-hud" role="region" aria-label="Commercial Engine Telemetry">
                    <div className="emergence-telemetry-metric">
                      <span className="emergence-telemetry-metric__label">DELIVERY PACE</span>
                      <strong className="emergence-telemetry-metric__val">Weeks, Not Years</strong>
                    </div>
                    <div className="emergence-telemetry-metric">
                      <span className="emergence-telemetry-metric__label">CODE &amp; IP OWNERSHIP</span>
                      <strong className="emergence-telemetry-metric__val">100% Yours</strong>
                    </div>
                    <div className="emergence-telemetry-metric">
                      <span className="emergence-telemetry-metric__label">PRICING MODEL</span>
                      <strong className="emergence-telemetry-metric__val">Transparent ZAR</strong>
                    </div>
                    <div className="emergence-telemetry-metric">
                      <span className="emergence-telemetry-metric__label">PROJECT TEAM</span>
                      <strong className="emergence-telemetry-metric__val">Senior Specialists</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DepthLayer>
          <DepthLayer depth={5}><div className="emergence-particle particle-a" /><div className="emergence-particle particle-b" /><div className="emergence-particle particle-c" /></DepthLayer>
        </Scene>

        <section className="emergence-ticker" aria-label="Emergence capabilities"><div>{['Web platforms', 'Modernization', 'Technology strategy', 'Process redesign', 'Machine intelligence', 'Decision systems', 'Web platforms', 'Modernization', 'Technology strategy'].map((item, index) => <span key={`${item}-${index}`}>{item}<i /></span>)}</div></section>

        <Scene id="services" config={{ name: 'commercial-capability' }} className="emergence-scene emergence-services">
          <DepthLayer depth={0}><span className="emergence-ghost">CAPABILITY</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--service" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-services__content">
              <RevealText immediate className="emergence-eyebrow"><span /> Three Ways We Help</RevealText>
              <RevealText immediate as="h2" className="emergence-section-title" delay={.08}>Practical capability built for<br /><em>real business results.</em></RevealText>
              <p className="emergence-section-lede">Start with the area where your business feels the most pressure today. Whether you need a new product built, an ageing system modernized, or clearer visibility into your data, we keep the path simple.</p>
              <div className="emergence-services__grid">
                {servicePillars.map((service, index) => {
                  const Icon = serviceIcons[service.id];
                  const campaignPrice = SERVICE_CAMPAIGN_PRICING[service.id];
                  return (
                    <article className={`emergence-service-card service-${service.id}`} key={service.id}>
                      <span className="emergence-service-card__watermark" aria-hidden="true">0{index + 1}</span>
                      <div className="emergence-service-card__top"><span>0{index + 1}</span><Icon /></div>
                      <small>{service.eyebrow}</small><h3>{service.label}</h3><p>{service.description}</p>
                      <div className="emergence-service-card__pricing">
                        <div className="emergence-service-card__price-row">
                          <del>Before {campaignPrice.beforeLabel}</del>
                          <span className="emergence-service-card__aadd-tag">AADD -90%</span>
                        </div>
                        <strong>{campaignPrice.afterLabel} <span>{campaignPrice.unit}</span></strong>
                      </div>
                      <span className="emergence-service-card__outcome">{serviceOutcomes[service.id]}</span>
                      <ul>{serviceDetails[service.id].map((detail) => <li key={detail}><Check />{detail}</li>)}</ul>
                      <button type="button" onClick={scrollToQuote}>Explore {service.label} <ArrowRight /></button>
                    </article>
                  );
                })}
              </div>
            </div>
          </DepthLayer>
        </Scene>

        <Scene id="configurator" config={{ name: 'commercial-configurator' }} className="emergence-scene emergence-configurator-scene">
          <DepthLayer depth={0}><div className="configurator-scene__void" /><span className="emergence-ghost">SCOPE</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--teal" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField dense /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-configurator-content">
              <RevealText immediate className="emergence-eyebrow"><span /> Tailored Project Scope</RevealText>
              <RevealText immediate as="h2" className="emergence-section-title" delay={.08}>Explore solution packages<br /><em>and what you receive.</em></RevealText>
              <p className="emergence-section-lede emergence-section-lede--spaced">Select the package closest to your goals to see typical timelines, the team involved, and the concrete deliverables included.</p>
              <EmergenceConfigurator activeModuleId={configuratorModuleId} />
            </div>
          </DepthLayer>
        </Scene>

        <Scene id="calculator" config={{ name: 'commercial-calculator' }} className="emergence-scene emergence-calculator-scene">
          <DepthLayer depth={0}><div className="calculator-scene__void" /><span className="emergence-ghost">PRICING</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--amber" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-calculator-content">
              <RevealText immediate className="emergence-eyebrow"><span /> 6-Month AADD Campaign · 90% Off Standard Rates</RevealText>
              <RevealText immediate as="h2" className="emergence-section-title" delay={.08}>Estimate your project budget<br /><em>at 90% off for 6 months.</em></RevealText>
              <p className="emergence-section-lede emergence-section-lede--spaced">
                Thanks to breakthroughs in AI-assisted coding and Sainpse’s applied research workflows,
                all services carry an automatic 90% AI-Assisted Development Discount (AADD) until May 2027.{' '}
                <Link to="/aadd" className="emergence-inline-campaign-link">
                  See why prices dropped 90% <ArrowRight className="inline w-3.5 h-3.5" />
                </Link>
              </p>
              <EmergenceCalculator />
            </div>
          </DepthLayer>
        </Scene>

        <Scene id="roi" config={{ name: 'commercial-roi' }} className="emergence-scene emergence-roi-scene">
          <DepthLayer depth={0}><div className="roi-scene__void" /><span className="emergence-ghost">VALUE</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--teal" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField dense /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-roi-content">
              <RevealText immediate className="emergence-eyebrow"><span /> Business Impact &amp; Comparison</RevealText>
              <RevealText immediate as="h2" className="emergence-section-title" delay={.08}>Model your return.<br /><em>Compare the difference.</em></RevealText>
              <p className="emergence-section-lede emergence-section-lede--spaced">Estimate the operational hours and Rand value reclaimed when repetitive workflows are automated — and see how senior Sainpse delivery compares to traditional options.</p>
              <EmergenceRoiSimulator />
            </div>
          </DepthLayer>
        </Scene>

        <Scene id="timeline" config={{ name: 'commercial-timeline' }} className="emergence-scene emergence-timeline-scene">
          <DepthLayer depth={0}><div className="timeline-scene__void" /><span className="emergence-ghost">ROADMAP</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--teal" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField dense /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-timeline-content">
              <RevealText immediate className="emergence-eyebrow"><span /> How We Deliver</RevealText>
              <RevealText immediate as="h2" className="emergence-section-title" delay={.08}>A clear, predictable path<br /><em>from first chat to launch.</em></RevealText>
              <p className="emergence-section-lede emergence-section-lede--spaced">No black-box development or surprise delays. You see working progress every week and approve each milestone before we move forward.</p>
              <EmergenceTimeline />
            </div>
          </DepthLayer>
        </Scene>

        <Scene id="work" config={{ name: 'proof-in-production' }} className="emergence-scene pazogen-scene">
          <DepthLayer depth={0}><div className="pazogen-backdrop" /><span className="emergence-ghost pazogen-ghost">PROOF</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--pazogen" /></DepthLayer>
          <DepthLayer depth={2}><div className="pazogen-coordinate coordinate-a">26.2041° S</div><div className="pazogen-coordinate coordinate-b">28.0473° E</div></DepthLayer>
          <DepthLayer depth={3}><div className="pazogen-backdrop-ring" /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell">
              <div className="pazogen-grid">
                <div className="pazogen-copy">
                  <p className="emergence-eyebrow"><span /> Client Work · Delivered</p>
                  <h2>Pazogen</h2>
                  <p className="pazogen-copy__statement">A specialist water-engineering business needed a modern, trustworthy online presence that matched the quality of its real-world engineering work.</p>
                  <div className="pazogen-proof">
                    <div><small>Industry</small><strong>Water and wastewater engineering</strong></div>
                    <div><small>What we delivered</small><strong>Website redesign &amp; modernization</strong></div>
                    <div><small>Location</small><strong>South Africa</strong></div>
                  </div>
                  <p className="pazogen-copy__note">Real, live client work — built cleanly without vanity hype or empty claims.</p>
                  <a href="https://www.pazogen.co.za/" target="_blank" rel="noreferrer" className="emergence-button emergence-button--light">View the live site <ExternalLink /></a>
                </div>
                <div className="pazogen-browser">
                  <div className="pazogen-browser__chrome">
                    <i /><i /><i /><span>pazogen.co.za</span>
                    <div className="pazogen-preview-tabs" role="tablist" aria-label="Pazogen preview modes">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={pazogenPreview === 'overview'}
                        onClick={() => setPazogenPreview('overview')}
                        className={pazogenPreview === 'overview' ? 'is-active' : ''}
                      >
                        Overview &amp; Impact
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={pazogenPreview === 'experience'}
                        onClick={() => setPazogenPreview('experience')}
                        className={pazogenPreview === 'experience' ? 'is-active' : ''}
                      >
                        Modernized Experience
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={pazogenPreview === 'live'}
                        onClick={() => setPazogenPreview('live')}
                        className={pazogenPreview === 'live' ? 'is-active' : ''}
                      >
                        Live Site Frame
                      </button>
                    </div>
                    <a href="https://www.pazogen.co.za/" target="_blank" rel="noreferrer" aria-label="Visit the live Pazogen website"><ExternalLink /></a>
                  </div>

                  <div className="pazogen-browser__stage">
                    {pazogenPreview === 'overview' ? (
                      <div className="pazogen-showcase">
                        <div className="pazogen-showcase__hero">
                          <span className="pazogen-showcase__badge">
                            <Globe className="w-3.5 h-3.5" />
                            <span>PAZOGEN · WATER &amp; WASTEWATER ENGINEERING</span>
                          </span>
                          <h3>Clean engineering authority built to win industrial trust on first visit.</h3>
                          <p>Transformed a static brochure presence into a structured executive showcase highlighting treatment systems, municipal compliance, and direct technical inquiries.</p>
                        </div>
                        <div className="pazogen-showcase__metrics">
                          <div><strong>100%</strong><span>Mobile &amp; Executive Ready</span></div>
                          <div><strong>3.2x</strong><span>Faster Page Load</span></div>
                          <div><strong>Clear</strong><span>Technical Service Catalog</span></div>
                          <div><strong>Direct</strong><span>Decision-Maker Lead Routing</span></div>
                        </div>
                        <div className="pazogen-showcase__foot">
                          <span><ShieldCheck className="w-4 h-4" /> Production Live · Gauteng Water Engineering</span>
                          <a href="https://www.pazogen.co.za/" target="_blank" rel="noreferrer">Open pazogen.co.za <ExternalLink className="w-3.5 h-3.5" /></a>
                        </div>
                      </div>
                    ) : null}

                    {pazogenPreview === 'experience' ? (
                      <div className="pazogen-showcase">
                        <div className="pazogen-showcase__hero">
                          <span className="pazogen-showcase__badge">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>CUSTOMER JOURNEY ARCHITECTURE</span>
                          </span>
                          <h3>Designed so plant managers &amp; procurement leads find answers in 3 clicks.</h3>
                        </div>
                        <div className="pazogen-journey-steps">
                          <div><span>01</span><div><strong>Industrial Solution Finder</strong><p>Clear capability breakdown across effluent treatment, dosing, and plant maintenance.</p></div></div>
                          <div><span>02</span><div><strong>Spec Sheet &amp; Capability Trust Signals</strong><p>Uncluttered visual hierarchy demonstrating regulatory rigor before the first meeting.</p></div></div>
                          <div><span>03</span><div><strong>Direct Engineer Inquiry Flow</strong><p>Zero friction routing straight to senior project engineers without generic ticket queues.</p></div></div>
                        </div>
                      </div>
                    ) : null}

                    <iframe
                      src={import.meta.env.MODE === 'test' ? 'about:blank' : 'https://www.pazogen.co.za/'}
                      loading="lazy"
                      title="Live preview of the Pazogen website"
                      sandbox="allow-scripts allow-same-origin"
                      className={`pazogen-browser__iframe ${pazogenPreview === 'live' ? 'is-visible' : 'is-hidden'}`}
                    />
                  </div>
                </div>
              </div>

              <div className="pazogen-grid pazogen-grid--reverse">
                <div className="pazogen-copy">
                  <p className="emergence-eyebrow"><span /> Client Work · Delivered</p>
                  <h2>The Meter Hub</h2>
                  <p className="pazogen-copy__statement">A precision instrumentation supplier needed more than a brochure — the entire platform was designed, built, and shipped from the ground up.</p>
                  <div className="pazogen-proof">
                    <div><small>Industry</small><strong>Flow, level, liquid analysis &amp; pressure instrumentation</strong></div>
                    <div><small>What we delivered</small><strong>Full development — design, build &amp; deployment</strong></div>
                    <div><small>Location</small><strong>Lonehill, Johannesburg</strong></div>
                  </div>
                  <p className="pazogen-copy__note">Real, live client work — carried from first architecture decision to production deployment.</p>
                  <a href="https://themeterhub.co.za/" target="_blank" rel="noreferrer" className="emergence-button emergence-button--light">View the live site <ExternalLink /></a>
                </div>
                <div className="pazogen-browser">
                  <div className="pazogen-browser__chrome">
                    <i /><i /><i /><span>themeterhub.co.za</span>
                    <div className="pazogen-preview-tabs" role="tablist" aria-label="The Meter Hub preview modes">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={meterhubPreview === 'overview'}
                        onClick={() => setMeterhubPreview('overview')}
                        className={meterhubPreview === 'overview' ? 'is-active' : ''}
                      >
                        Overview &amp; Impact
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={meterhubPreview === 'live'}
                        onClick={() => setMeterhubPreview('live')}
                        className={meterhubPreview === 'live' ? 'is-active' : ''}
                      >
                        Live Site Frame
                      </button>
                    </div>
                    <a href="https://themeterhub.co.za/" target="_blank" rel="noreferrer" aria-label="Visit the live Meter Hub website"><ExternalLink /></a>
                  </div>

                  <div className="pazogen-browser__stage">
                    {meterhubPreview === 'overview' ? (
                      <div className="pazogen-showcase">
                        <div className="pazogen-showcase__hero">
                          <span className="pazogen-showcase__badge">
                            <Globe className="w-3.5 h-3.5" />
                            <span>THE METER HUB · INDUSTRIAL INSTRUMENTATION</span>
                          </span>
                          <h3>A full ground-up build for a precision instrumentation supplier — no template, no handover gaps.</h3>
                          <p>Engineered end to end for a Johannesburg supplier of 80 GHz radar and ultrasonic level transmitters, flow meters, liquid analysis sensors, and online water quality stations.</p>
                        </div>
                        <div className="pazogen-showcase__metrics">
                          <div><strong>100%</strong><span>Built From Scratch In-House</span></div>
                          <div><strong>Full</strong><span>Design · Build · Deployment Ownership</span></div>
                          <div><strong>5</strong><span>Instrumentation Categories Cataloged</span></div>
                          <div><strong>Spec</strong><span>Driven Technical Inquiry Flow</span></div>
                        </div>
                        <div className="pazogen-showcase__foot">
                          <span><ShieldCheck className="w-4 h-4" /> Production Live · Lonehill, Johannesburg</span>
                          <a href="https://themeterhub.co.za/" target="_blank" rel="noreferrer">Open themeterhub.co.za <ExternalLink className="w-3.5 h-3.5" /></a>
                        </div>
                      </div>
                    ) : null}

                    <iframe
                      src={import.meta.env.MODE === 'test' ? 'about:blank' : 'https://themeterhub.co.za/'}
                      loading="lazy"
                      title="Live preview of The Meter Hub website"
                      sandbox="allow-scripts allow-same-origin"
                      className={`pazogen-browser__iframe ${meterhubPreview === 'live' ? 'is-visible' : 'is-hidden'}`}
                    />
                  </div>
                </div>
              </div>

              <div className="pazogen-highlights" aria-label="Cross-industry delivery highlights">
                {industryHighlights.map((item) => (
                  <article key={item.sector} className="pazogen-highlight-card">
                    <span>{item.sector}</span>
                    <p>{item.outcome}</p>
                    <strong>{item.metric}</strong>
                  </article>
                ))}
              </div>
            </div>
          </DepthLayer>
          <DepthLayer depth={5}><div className="emergence-particle pazogen-signal" /></DepthLayer>
        </Scene>

        <Scene id="process" config={{ name: 'engagement-process' }} className="emergence-scene emergence-process">
          <DepthLayer depth={0}><span className="emergence-ghost process-ghost">TRUST</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--process" /></DepthLayer>
          <DepthLayer depth={2}><div className="process-orbit" /><Radar className="process-radar" /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-process__content">
              <RevealText immediate className="emergence-eyebrow"><span /> Why Leaders Trust Us</RevealText>
              <RevealText immediate as="h2" className="emergence-section-title" delay={.08}>Built on clarity,<br /><em>accountability, and trust.</em></RevealText>
              <div className="process-grid">{process.map((item) => <article className="process-card" key={item.number}><span>{item.number}</span><Layers3 /><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
            </div>
          </DepthLayer>
        </Scene>

        <Scene id="faq" config={{ name: 'commercial-faq' }} className="emergence-scene emergence-faq-scene">
          <DepthLayer depth={0}><div className="faq-scene__void" /><span className="emergence-ghost">CONFIDENCE</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--teal" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-faq-content">
              <RevealText immediate className="emergence-eyebrow"><span /> Commercial Guarantees &amp; Answers</RevealText>
              <RevealText immediate as="h2" className="emergence-section-title" delay={.08}>Clear ownership.<br /><em>Zero vendor lock-in.</em></RevealText>
              <p className="emergence-section-lede emergence-section-lede--spaced">Everything South African decision-makers ask before signing off on software, data, or advisory work — answered upfront in plain language.</p>
              <EmergenceFaqGuarantees />
            </div>
          </DepthLayer>
        </Scene>

        <Scene id="quote" config={{ name: 'guided-brief' }} className="emergence-scene emergence-quote-scene">
          <DepthLayer depth={0}><div className="quote-scene__void" /><span className="emergence-ghost quote-ghost">BEGIN</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--quote" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField dense /><div className="quote-orbit" /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-quote-content">
              <div className="emergence-quote-intro">
                <p className="emergence-eyebrow"><span /> Start a Conversation</p>
                <h2>Shape the brief.<br /><em>Keep control.</em></h2>
                <p>Answer four simple steps, review your summary, and choose if and when to open WhatsApp. Nothing is sent behind the scenes.</p>
                <div>
                  <MessageCircle />
                  <span>
                    <strong>WhatsApp Direct · +27 74 944 2626</strong>
                    <small>No obligation. Direct access to our senior team.</small>
                  </span>
                </div>
                <a
                  href={DIRECT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="emergence-button emergence-button--whatsapp emergence-quote-direct"
                  data-testid="whatsapp-direct-consult-cta"
                >
                  <MessageCircle />
                  <span>Chat Directly on WhatsApp (+27 74 944 2626)</span>
                  <ExternalLink />
                </a>
              </div>
              <EmergenceQuote />
            </div>
          </DepthLayer>
          <DepthLayer depth={5}><div className="emergence-particle quote-particle" /></DepthLayer>
        </Scene>
      </main>

      <footer className="emergence-footer">
        <div className="emergence-shell emergence-footer__inner">
          <div className="emergence-footer__brand"><img src="/sainpse-logo.svg" alt="" /><span><strong>Sainpse Emergence</strong><small>Technology, Advisory &amp; Applied AI</small></span></div>
          <p>Practical software built for real businesses.</p>
          <nav aria-label="Emergence footer">
            <a href="#services">Services</a>
            <a href="#configurator">Configurator</a>
            <a href="#calculator">Calculator</a>
            <a href="#roi">ROI</a>
            <a href="#timeline">Roadmap</a>
            <a href="#work">Work</a>
            <a href="#faq">FAQ</a>
            <Link to="/aadd">AADD · 90% Off</Link>
            <a href="#quote">Quote</a>
            <a href={DIRECT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="emergence-footer__whatsapp">WhatsApp +27 74 944 2626</a>
            {isMemberUnlocked ? (
              <Link to="/">Sainpse Institute</Link>
            ) : (
              <button
                type="button"
                className="emergence-footer__member-trigger"
                onClick={openMemberGate}
                data-testid="emergence-footer-member-trigger"
              >
                <LockKeyhole /> Member ID
              </button>
            )}
          </nav>
          <small>South Africa · Clear delivery, lasting value.</small>
        </div>
      </footer>

      <AnimatePresence>
        {memberModalOpen ? (
          <motion.div
            className="emergence-member-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMemberGate}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="emergence-member-modal-title"
              data-testid="emergence-member-modal"
              className="emergence-member-modal__panel"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="emergence-member-modal__close"
                aria-label="Close member access dialog"
                onClick={closeMemberGate}
              >
                <X />
              </button>
              <div className="emergence-member-modal__icon">
                <LockKeyhole />
              </div>
              <p className="emergence-member-modal__eyebrow">Restricted channel · Sainpse Institute</p>
              <h2 id="emergence-member-modal-title">Member ID required</h2>
              <p className="emergence-member-modal__desc">
                Enter your Sainpse Member ID to unlock and reveal the Institute portal link.
              </p>
              <form onSubmit={handleMemberSubmit} className="emergence-member-modal__form">
                <label htmlFor="emergence-member-id-input">Member ID</label>
                <input
                  id="emergence-member-id-input"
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
                <button type="submit" className="emergence-button emergence-member-modal__submit">
                  Unlock Institute <ArrowRight />
                </button>
              </form>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
