import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  BrainCircuit,
  CalendarClock,
  Check,
  ChevronDown,
  Code2,
  Cpu,
  FlaskConical,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import EmergenceThemeToggle, { EMERGENCE_THEME_STORAGE_KEY } from '../components/EmergenceThemeToggle';
import { DepthLayer, NetworkField, RevealText, Scene } from '../components/PublicExperience';
import {
  AADD_CAMPAIGN_END_ISO,
  AADD_CAMPAIGN_NAME,
  AADD_CAMPAIGN_WINDOW,
  ADDON_OPTIONS,
  BASE_ENGINEER_WEEK_RATE_ZAR,
  CALCULATOR_PRESETS,
  SERVICE_CAMPAIGN_PRICING,
  STANDARD_ENGINEER_WEEK_RATE_ZAR,
  calculateProjectEstimate,
  servicePillars,
} from '../types/emergence';

const DIRECT_AADD_WHATSAPP_URL =
  'https://wa.me/27749442626?text=' +
  encodeURIComponent(
    'Hello Sainpse Emergence — I would like to claim the 6-month AI-Assisted Development Discount (AADD · 90% Off) for a project.'
  );

const RESEARCH_PILLARS = [
  {
    number: '01',
    tag: 'CODING MODEL BREAKTHROUGHS',
    title: 'Boilerplate synthesis compressed from weeks to hours',
    body: 'Modern coding models generate UI states, typed API endpoints, database migrations, and integration adapters at 8–10x traditional speed. Instead of billing clients weeks of manual plumbing, senior engineers review, harden, and ship in days.',
    metric: '~85% boilerplate time eliminated',
    icon: Cpu,
  },
  {
    number: '02',
    tag: 'SAINPSE LAB RESEARCH',
    title: 'Multi-agent verification pipelines from our R&D core',
    body: 'Insights from Sainpse Institute’s Augmented Intelligence research gave us reusable specification harnesses, typed domain primitives, and automated E2E verification loops—removing expensive cold-start R&D overhead on client builds.',
    metric: 'Research turned directly into savings',
    icon: FlaskConical,
  },
  {
    number: '03',
    tag: 'SENIOR ARCHITECT GUARDRAILS',
    title: 'AI accelerates execution; humans own architecture & security',
    body: 'This is not unverified "vibe coding." Principal South African architects still define system boundaries, threat models, POPIA data controls, and milestone sign-off. Every AI-assisted diff is verified by typed compilers and automated suites.',
    metric: '100% Principal Architect oversight',
    icon: ShieldCheck,
  },
  {
    number: '04',
    tag: '6-MONTH ADOPTION WINDOW',
    title: 'Passing the AI productivity dividend directly to SA builders',
    body: 'From 15 Nov 2026 to 15 May 2027, we are subsidizing commercial delivery at 10% of standard rates so ambitious South African businesses can expand platforms, automate operations, and deploy applied AI without enterprise budget gatekeeping.',
    metric: 'Locked rate through delivery completion',
    icon: CalendarClock,
  },
];

const DELIVERY_STAGES = [
  {
    id: 'architecture',
    label: '01 · Discovery & Spec',
    traditionalPct: 100,
    aaddFeePct: 10,
    traditionalHours: '60–90 hrs manual workshops & docs',
    aaddProcess: 'Senior architect captures domain rules once; AI expands interactive prototypes, edge cases, and formal contracts overnight.',
    humanOwnership: 'Principal Architect owns business logic, scope lock & risk assessment.',
  },
  {
    id: 'interface',
    label: '02 · UI & Experience',
    traditionalPct: 100,
    aaddFeePct: 10,
    traditionalHours: '120–180 hrs hand-coding responsive states',
    aaddProcess: 'Component libraries, responsive breakpoints, accessibility roles, and theme tokens synthesized & refined iteratively in live demos.',
    humanOwnership: 'Product designer & lead developer polish UX ergonomics & brand craft.',
  },
  {
    id: 'backend',
    label: '03 · APIs & Integrations',
    traditionalPct: 100,
    aaddFeePct: 10,
    traditionalHours: '140–220 hrs CRUD & ERP/payment glue',
    aaddProcess: 'Typed API contracts, database schemas, PayFast/ERP adapters, and background workers generated against strict schema invariants.',
    humanOwnership: 'Senior backend lead audits data integrity, transactions & performance.',
  },
  {
    id: 'qa-popia',
    label: '04 · QA & POPIA Security',
    traditionalPct: 100,
    aaddFeePct: 10,
    traditionalHours: '80–110 hrs manual regression & checklists',
    aaddProcess: 'Adversarial boundary unit tests, integration suites, and POPIA access-control checks generated alongside every feature branch.',
    humanOwnership: 'Security lead reviews auth boundaries, encryption & launch readiness.',
  },
];

const CAMPAIGN_FAQS = [
  {
    id: 'quality',
    q: 'Does a 90% discount mean junior developers or lower code quality?',
    a: 'No. Every project is still led by Senior South African Specialists and Principal Architects. The 90% cost drop comes from removing manual boilerplate coding and repetitive test authoring via AI-assisted workflows—while keeping human architectural design, POPIA security review, and Friday live milestone demos 100% intact.',
  },
  {
    id: 'window',
    q: 'What happens if my build finishes after the 6-month AADD campaign ends?',
    a: 'Any project scoped and kicked off within the 6-month window (15 Nov 2026 – 15 May 2027) locks its AADD 90%-off engineering rate all the way through agreed milestone completion.',
  },
  {
    id: 'cloud-costs',
    q: 'Does the 90% discount apply to third-party cloud or AI API bills too?',
    a: 'AADD cuts 90% off all Sainpse Emergence engineering, consulting, data science, and setup fees. Third-party infrastructure you own directly (AWS/Azure servers, OpenAI/Gemini API token usage, PayFast merchant fees) remains billed straight to your company accounts at direct provider cost with zero markup.',
  },
  {
    id: 'ip-rights',
    q: 'Do we still own 100% of our source code, models, and data under AADD?',
    a: 'Yes — 100% client ownership from day one. Everything sits in repositories and cloud accounts controlled by your business, with full handover documentation and zero ongoing lock-in.',
  },
];

function formatZAR(val: number): string {
  return `R ${val.toLocaleString('en-US')}`;
}

function getDaysRemaining(): number {
  const end = new Date(AADD_CAMPAIGN_END_ISO).getTime();
  const now = Date.now();
  if (!Number.isFinite(end) || end <= now) return 180;
  return Math.max(1, Math.ceil((end - now) / (1000 * 60 * 60 * 24)));
}

export default function AaddCampaign() {
  const reduceMotion = useReducedMotion();
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(EMERGENCE_THEME_STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return saved;
      } catch {
        // Ignore storage errors
      }
      return document.documentElement.classList.contains('emergence-theme-light') ? 'light' : 'dark';
    }
    return 'dark';
  });

  const [selectedPresetIdx, setSelectedPresetIdx] = useState(1);
  const [selectedStageId, setSelectedStageId] = useState(DELIVERY_STAGES[0].id);
  const [openFaqId, setOpenFaqId] = useState<string>(CAMPAIGN_FAQS[0].id);

  useEffect(() => {
    document.documentElement.classList.toggle('emergence-theme-light', theme === 'light');
    return () => {
      document.documentElement.classList.remove('emergence-theme-light');
    };
  }, [theme]);

  const handleToggleTheme = (nextTheme: 'dark' | 'light') => {
    setTheme(nextTheme);
    try {
      localStorage.setItem(EMERGENCE_THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage quota errors
    }
  };

  const presetComparisons = useMemo(
    () =>
      CALCULATOR_PRESETS.map((preset) => ({
        preset,
        outputs: calculateProjectEstimate({
          weeks: preset.weeks,
          specialists: preset.specialists,
          complexity: preset.complexity,
          selectedAddons: preset.addons,
        }),
      })),
    []
  );

  const activeComparison = presetComparisons[selectedPresetIdx] ?? presetComparisons[1];
  const activeStage = DELIVERY_STAGES.find((s) => s.id === selectedStageId) ?? DELIVERY_STAGES[0];
  const daysRemaining = useMemo(() => getDaysRemaining(), []);

  return (
    <div
      className={`emergence-experience${theme === 'light' ? ' emergence-theme-light' : ''}`}
      data-testid="aadd-campaign-page"
    >
      <a href="#aadd-main" className="skip-link">
        Skip to content
      </a>
      <div className="emergence-noise" aria-hidden="true" />

      <header className="emergence-header">
        <div className="emergence-header__inner">
          <Link to="/emergence" className="emergence-brand" aria-label="Sainpse Emergence home">
            <img src="/sainpse_logo_white.png" alt="" />
            <span>
              <strong>Sainpse</strong>
              <small>AADD · 90% Off</small>
            </span>
          </Link>

          <nav className="emergence-nav" aria-label="AADD campaign navigation">
            <Link to="/emergence">
              <ArrowLeft /> Emergence
            </Link>
            <a href="#why-90">Why 90% Off</a>
            <a href="#breakdown">Cost Compression</a>
            <a href="#services-menu">Before vs. Now</a>
            <a href="#faq-campaign">FAQ</a>
          </nav>

          <div className="emergence-header__actions">
            <EmergenceThemeToggle theme={theme} onToggle={handleToggleTheme} />
            <Link to="/emergence#calculator" className="emergence-button emergence-header__cta">
              Open Estimator <ArrowRight />
            </Link>
          </div>
        </div>
      </header>

      <main id="aadd-main">
        {/* Hero */}
        <Scene config={{ name: 'aadd-hero' }} className="emergence-scene emergence-hero">
          <DepthLayer depth={0}>
            <div className="emergence-hero__void" />
            <div className="emergence-grid" />
          </DepthLayer>
          <DepthLayer depth={1}>
            <div className="emergence-glow emergence-glow--teal" />
            <div className="emergence-glow emergence-glow--amber" />
          </DepthLayer>
          <DepthLayer depth={2}>
            <NetworkField dense />
          </DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell pt-8 pb-10">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Link
                  to="/emergence"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 [.emergence-theme-light_&]:border-slate-300 bg-white/[0.04] [.emergence-theme-light_&]:bg-white text-xs font-bold uppercase tracking-wider text-white/80 [.emergence-theme-light_&]:text-slate-700 hover:border-[#13d9d1] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Emergence
                </Link>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-400/40 [.emergence-theme-light_&]:border-amber-600/40 bg-amber-400/15 [.emergence-theme-light_&]:bg-amber-50 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] text-xs font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  {AADD_CAMPAIGN_WINDOW}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#13d9d1]/35 [.emergence-theme-light_&]:border-sky-300 bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0369a1] text-xs font-bold uppercase tracking-wider">
                  <CalendarClock className="w-3.5 h-3.5" />
                  ~{daysRemaining} Days Remaining
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <p className="emergence-eyebrow">
                    <span /> {AADD_CAMPAIGN_NAME}
                  </p>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.02] text-white [.emergence-theme-light_&]:text-[#09111e]">
                    90% off engineering.{' '}
                    <em className="not-italic text-[#f7d760] [.emergence-theme-light_&]:text-[#0284c7]">
                      The AI efficiency dividend, passed directly to you.
                    </em>
                  </h1>
                  <p className="text-base sm:text-lg text-white/75 [.emergence-theme-light_&]:text-slate-700 leading-relaxed max-w-2xl">
                    Recent leaps in AI-assisted coding and automated verification pipelines from our
                    Augmented Intelligence research lab have slashed software boilerplate hours by
                    up to 90%. For the next <strong>6 months</strong>, we are cutting our commercial
                    service rates across the board by 90% so South African businesses can build,
                    automate, and modernize now.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link to="/emergence#calculator" className="emergence-button">
                      Calculate Your 90%-Off Scope <ArrowRight />
                    </Link>
                    <a
                      href={DIRECT_AADD_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="emergence-button emergence-button--whatsapp"
                    >
                      <MessageCircle /> Claim AADD Rate on WhatsApp
                    </a>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200 max-w-xl">
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-white/50 [.emergence-theme-light_&]:text-slate-500 font-bold">
                        DISCOUNT APPLIED
                      </span>
                      <strong className="text-xl font-black text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">
                        90% Off
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-white/50 [.emergence-theme-light_&]:text-slate-500 font-bold">
                        WEEKLY TEAM RATE
                      </span>
                      <strong className="text-xl font-black text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]">
                        <del className="text-xs opacity-55 mr-1 font-semibold">
                          R{(STANDARD_ENGINEER_WEEK_RATE_ZAR / 1000).toLocaleString('en-US')}k
                        </del>{' '}
                        R{(BASE_ENGINEER_WEEK_RATE_ZAR / 1000).toLocaleString('en-US')}k
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-white/50 [.emergence-theme-light_&]:text-slate-500 font-bold">
                        CLIENT IP RIGHTS
                      </span>
                      <strong className="text-xl font-black text-emerald-400 [.emergence-theme-light_&]:text-emerald-700">
                        100% Yours
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Interactive Before vs. After AADD Card */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-[#13d9d1]/30 [.emergence-theme-light_&]:border-sky-300 bg-[#070e0d]/95 [.emergence-theme-light_&]:bg-white p-6 shadow-2xl space-y-5">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200">
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] flex items-center gap-1.5">
                        <TrendingDown className="w-4 h-4" /> LIVE AADD PRICE COMPARISON
                      </span>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-400/15 [.emergence-theme-light_&]:bg-amber-50 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]">
                        PAY 10% OF STANDARD
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {presetComparisons.map(({ preset }, idx) => {
                        const isSelected = idx === selectedPresetIdx;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => setSelectedPresetIdx(idx)}
                            className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1]/15 [.emergence-theme-light_&]:bg-sky-50 text-white [.emergence-theme-light_&]:text-[#09111e]'
                                : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 text-white/60 [.emergence-theme-light_&]:text-slate-600 hover:border-white/25'
                            }`}
                          >
                            <span className="block text-[10px] font-bold uppercase tracking-wider opacity-70">
                              {preset.weeks} Wks
                            </span>
                            <span className="block text-xs font-extrabold mt-0.5 truncate">
                              {preset.id === 'sprint-mvp'
                                ? 'MVP Build'
                                : preset.id === 'production-scale'
                                  ? 'Business'
                                  : 'Enterprise'}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeComparison.preset.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-4"
                      >
                        <div>
                          <span className="text-xs font-bold text-white/80 [.emergence-theme-light_&]:text-slate-800 block">
                            {activeComparison.preset.name}
                          </span>
                          <p className="text-xs text-white/55 [.emergence-theme-light_&]:text-slate-600 mt-0.5">
                            {activeComparison.preset.description}
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-white/[0.03] [.emergence-theme-light_&]:bg-slate-50 border border-white/10 [.emergence-theme-light_&]:border-slate-200 space-y-2">
                          <div className="flex items-center justify-between text-xs text-white/55 [.emergence-theme-light_&]:text-slate-500">
                            <span>Before AADD (Standard Rate):</span>
                            <del className="font-semibold">
                              {formatZAR(activeComparison.outputs.standardMinBudgetZAR)} –{' '}
                              {formatZAR(activeComparison.outputs.standardMaxBudgetZAR)}
                            </del>
                          </div>
                          <div className="flex items-baseline justify-between gap-2 pt-1 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">
                              Now (90% Off):
                            </span>
                            <strong className="text-2xl font-black text-white [.emergence-theme-light_&]:text-[#09111e]">
                              {formatZAR(activeComparison.outputs.minBudgetZAR)} –{' '}
                              {formatZAR(activeComparison.outputs.maxBudgetZAR)}
                            </strong>
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] pt-1">
                            <span>Instant AADD Savings:</span>
                            <strong className="font-extrabold">
                              ~{formatZAR(activeComparison.outputs.aaddSavingsZAR)} saved
                            </strong>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-white/60 [.emergence-theme-light_&]:text-slate-600">
                          <span>
                            {activeComparison.preset.specialists} Senior Specialists ·{' '}
                            {activeComparison.outputs.accelerationFactor.toFixed(1)}x velocity
                          </span>
                          <Link
                            to="/emergence#calculator"
                            className="text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] font-bold hover:underline"
                          >
                            Customize in Estimator →
                          </Link>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </DepthLayer>
        </Scene>

        {/* Section 2: Why 90% Off Is Possible */}
        <Scene id="why-90" config={{ name: 'aadd-why' }} className="emergence-scene emergence-services">
          <DepthLayer depth={0}>
            <span className="emergence-ghost">RESEARCH</span>
          </DepthLayer>
          <DepthLayer depth={1}>
            <div className="emergence-glow emergence-glow--service" />
          </DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell space-y-10">
              <div className="max-w-3xl">
                <RevealText immediate className="emergence-eyebrow">
                  <span /> How We Cut Cost 90% Without Cutting Quality
                </RevealText>
                <RevealText immediate as="h2" className="emergence-section-title" delay={0.06}>
                  Why prices dropped by 90% —<br />
                  <em>and why senior rigor didn’t.</em>
                </RevealText>
                <p className="emergence-section-lede mt-4">
                  Traditional software pricing was designed when humans typed every form, schema,
                  and test line-by-line. Recent coding AI breakthroughs combined with Sainpse’s own
                  research infrastructure changed the unit economics of building reliable software.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {RESEARCH_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <article
                      key={pillar.number}
                      className="rounded-2xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#09100f]/95 [.emergence-theme-light_&]:bg-white p-7 space-y-4 shadow-xl"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold tracking-widest text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">
                          {pillar.number} · {pillar.tag}
                        </span>
                        <Icon className="w-5 h-5 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]" />
                      </div>
                      <h3 className="text-xl font-bold text-white [.emergence-theme-light_&]:text-[#09111e] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-white/70 [.emergence-theme-light_&]:text-slate-600 leading-relaxed">
                        {pillar.body}
                      </p>
                      <div className="pt-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#13d9d1]/30 [.emergence-theme-light_&]:border-sky-200 bg-[#13d9d1]/10 [.emergence-theme-light_&]:bg-sky-50 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0369a1] text-xs font-bold">
                          <Check className="w-3.5 h-3.5" />
                          {pillar.metric}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </DepthLayer>
        </Scene>

        {/* Section 3: Interactive Stage-by-Stage Cost Compression */}
        <Scene id="breakdown" config={{ name: 'aadd-breakdown' }} className="emergence-scene emergence-configurator-scene">
          <DepthLayer depth={0}>
            <div className="configurator-scene__void" />
            <span className="emergence-ghost">EFFICIENCY</span>
          </DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell space-y-8">
              <div className="max-w-3xl">
                <RevealText immediate className="emergence-eyebrow">
                  <span /> Anatomy of a 90% Fee Reduction
                </RevealText>
                <RevealText immediate as="h2" className="emergence-section-title" delay={0.06}>
                  Where every hour compressed,<br />
                  <em>stage by stage.</em>
                </RevealText>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-2.5">
                  {DELIVERY_STAGES.map((stage) => {
                    const active = stage.id === selectedStageId;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setSelectedStageId(stage.id)}
                        className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                          active
                            ? 'border-[#13d9d1] [.emergence-theme-light_&]:border-[#0284c7] bg-[#13d9d1]/15 [.emergence-theme-light_&]:bg-sky-50 text-white [.emergence-theme-light_&]:text-[#09111e]'
                            : 'border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-white text-white/70 [.emergence-theme-light_&]:text-slate-700 hover:border-white/25'
                        }`}
                      >
                        <span className="font-bold text-sm">{stage.label}</span>
                        <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400/15 [.emergence-theme-light_&]:bg-amber-50 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]">
                          10% Fee
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7 rounded-2xl border border-white/15 [.emergence-theme-light_&]:border-slate-200 bg-[#080e0d]/95 [.emergence-theme-light_&]:bg-white p-7 space-y-6 shadow-2xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200">
                    <h3 className="text-xl font-bold text-white [.emergence-theme-light_&]:text-[#09111e]">
                      {activeStage.label}
                    </h3>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">
                      90% Cost Compression
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1.5 text-white/55 [.emergence-theme-light_&]:text-slate-500">
                        <span>Legacy Manual Agency Effort (100% billed)</span>
                        <span>{activeStage.traditionalHours}</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-white/10 [.emergence-theme-light_&]:bg-slate-200 overflow-hidden">
                        <div className="h-full w-full bg-white/30 [.emergence-theme-light_&]:bg-slate-400 rounded-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1.5 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] font-bold">
                        <span>AADD AI-Assisted Client Fee</span>
                        <span>10% of standard cost</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-white/10 [.emergence-theme-light_&]:bg-slate-200 overflow-hidden">
                        <div className="h-full w-[10%] bg-gradient-to-r from-[#13d9d1] to-[#f7d760] rounded-full" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-50 space-y-1.5">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] flex items-center gap-1.5">
                        <Bot className="w-3.5 h-3.5" /> AI-Assisted Synthesis
                      </span>
                      <p className="text-xs text-white/75 [.emergence-theme-light_&]:text-slate-700 leading-relaxed">
                        {activeStage.aaddProcess}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-50 space-y-1.5">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" /> Senior Human Ownership
                      </span>
                      <p className="text-xs text-white/75 [.emergence-theme-light_&]:text-slate-700 leading-relaxed">
                        {activeStage.humanOwnership}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DepthLayer>
        </Scene>

        {/* Section 4: Complete Before vs. After AADD Service Menu */}
        <Scene id="services-menu" config={{ name: 'aadd-services-menu' }} className="emergence-scene emergence-calculator-scene">
          <DepthLayer depth={0}>
            <div className="calculator-scene__void" />
            <span className="emergence-ghost">90% OFF</span>
          </DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell space-y-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <RevealText immediate className="emergence-eyebrow">
                    <span /> Full 6-Month Campaign Rate Card
                  </RevealText>
                  <RevealText immediate as="h2" className="emergence-section-title" delay={0.06}>
                    Every service cut by 90%.<br />
                    <em>Before vs. AADD rates.</em>
                  </RevealText>
                </div>
                <div className="text-xs px-4 py-2 rounded-xl border border-amber-400/35 [.emergence-theme-light_&]:border-amber-600/35 bg-amber-400/10 [.emergence-theme-light_&]:bg-amber-50 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309] font-bold">
                  Weekly Senior Rate: <del className="opacity-60 mx-1">R{STANDARD_ENGINEER_WEEK_RATE_ZAR.toLocaleString('en-US')}</del>{' '}
                  → R{BASE_ENGINEER_WEEK_RATE_ZAR.toLocaleString('en-US')} / wk
                </div>
              </div>

              {/* 3 Core Services */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {servicePillars.map((pillar) => {
                  const campaignPrice = SERVICE_CAMPAIGN_PRICING[pillar.id];
                  const Icon =
                    pillar.id === 'development'
                      ? Code2
                      : pillar.id === 'consulting'
                        ? BrainCircuit
                        : Layers;
                  return (
                    <article
                      key={pillar.id}
                      className="rounded-2xl border border-white/15 [.emergence-theme-light_&]:border-slate-200 bg-[#09100f]/95 [.emergence-theme-light_&]:bg-white p-6 flex flex-col justify-between gap-5 shadow-xl"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-widest text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]">
                            {pillar.eyebrow}
                          </span>
                          <Icon className="w-5 h-5 text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]" />
                        </div>
                        <h3 className="text-2xl font-bold text-white [.emergence-theme-light_&]:text-[#09111e]">
                          {pillar.label}
                        </h3>
                        <p className="text-sm text-white/70 [.emergence-theme-light_&]:text-slate-600 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10 [.emergence-theme-light_&]:border-slate-200 space-y-2">
                        <div className="flex items-center justify-between text-xs text-white/50 [.emergence-theme-light_&]:text-slate-500">
                          <span>Before AADD</span>
                          <del>{campaignPrice.beforeLabel}</del>
                        </div>
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]">
                            AADD (-90%)
                          </span>
                          <strong className="text-2xl font-black text-white [.emergence-theme-light_&]:text-[#09111e]">
                            {campaignPrice.afterLabel}
                          </strong>
                        </div>
                        <span className="block text-[11px] text-white/50 [.emergence-theme-light_&]:text-slate-500 text-right">
                          {campaignPrice.unit}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Infrastructure & Specialist Add-ons */}
              <div className="rounded-2xl border border-white/15 [.emergence-theme-light_&]:border-slate-200 bg-[#080e0d]/95 [.emergence-theme-light_&]:bg-white p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10 [.emergence-theme-light_&]:border-slate-200">
                  <h3 className="text-base font-extrabold uppercase tracking-wider text-white [.emergence-theme-light_&]:text-[#09111e] flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7]" />
                    Infrastructure, Security &amp; AI Add-ons (Also Cut 90%)
                  </h3>
                  <Link
                    to="/emergence#calculator"
                    className="text-xs font-bold text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] hover:underline"
                  >
                    Mix &amp; match in Calculator →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ADDON_OPTIONS.map((addon) => (
                    <div
                      key={addon.id}
                      className="p-4 rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-white/[0.02] [.emergence-theme-light_&]:bg-slate-50 flex items-center justify-between gap-4"
                    >
                      <div>
                        <strong className="text-sm font-bold text-white [.emergence-theme-light_&]:text-[#09111e] block">
                          {addon.label}
                        </strong>
                        <span className="text-xs text-white/55 [.emergence-theme-light_&]:text-slate-600">
                          {addon.deliverables}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <del className="block text-[11px] text-white/45 [.emergence-theme-light_&]:text-slate-400">
                          {addon.standardCostDescription}
                        </del>
                        <strong className="text-sm font-extrabold text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]">
                          {addon.costDescription}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DepthLayer>
        </Scene>

        {/* Section 5: Campaign Q&A & CTA */}
        <Scene id="faq-campaign" config={{ name: 'aadd-faq' }} className="emergence-scene emergence-faq-scene">
          <DepthLayer depth={0}>
            <div className="faq-scene__void" />
          </DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell space-y-10 max-w-4xl">
              <div>
                <RevealText immediate className="emergence-eyebrow">
                  <span /> Honest Executive Q&amp;A
                </RevealText>
                <RevealText immediate as="h2" className="emergence-section-title" delay={0.06}>
                  Questions every CFO &amp; founder asks<br />
                  <em>about a 90% price cut.</em>
                </RevealText>
              </div>

              <div className="space-y-3">
                {CAMPAIGN_FAQS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-white/10 [.emergence-theme-light_&]:border-slate-200 bg-[#080e0d]/95 [.emergence-theme-light_&]:bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="font-bold text-sm sm:text-base text-white [.emergence-theme-light_&]:text-[#09111e]">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-[#13d9d1] [.emergence-theme-light_&]:text-[#0284c7] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen ? (
                        <div className="px-6 pb-5 text-sm text-white/70 [.emergence-theme-light_&]:text-slate-600 leading-relaxed border-t border-white/10 [.emergence-theme-light_&]:border-slate-100 pt-3">
                          {item.a}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#13d9d1]/30 [.emergence-theme-light_&]:border-sky-300 bg-gradient-to-r from-[#0b1816] via-[#091211] to-[#121009] [.emergence-theme-light_&]:from-sky-50 [.emergence-theme-light_&]:via-white [.emergence-theme-light_&]:to-amber-50 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#f7d760] [.emergence-theme-light_&]:text-[#b45309]">
                    {AADD_CAMPAIGN_WINDOW}
                  </span>
                  <h3 className="text-2xl font-black text-white [.emergence-theme-light_&]:text-[#09111e]">
                    Ready to lock in 90% off before May 2027?
                  </h3>
                  <p className="text-sm text-white/70 [.emergence-theme-light_&]:text-slate-600">
                    Explore your exact budget in our interactive calculator or start a direct WhatsApp scope check with our senior team.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link to="/emergence#calculator" className="emergence-button">
                    Estimate Scope <ArrowRight />
                  </Link>
                  <a
                    href={DIRECT_AADD_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="emergence-button emergence-button--whatsapp"
                  >
                    <MessageCircle /> WhatsApp +27 74 944 2626
                  </a>
                </div>
              </div>
            </div>
          </DepthLayer>
        </Scene>
      </main>

      <footer className="emergence-footer">
        <div className="emergence-shell emergence-footer__inner">
          <div className="emergence-footer__brand">
            <img src="/sainpse_logo_white.png" alt="Sainpse network tree emblem" />
            <span>
              <strong>Sainpse Emergence</strong>
              <small>AADD Campaign · 90% Off for 6 Months</small>
            </span>
          </div>
          <p>Built cleanly around your business.</p>
          <nav aria-label="Footer navigation">
            <Link to="/emergence">Emergence</Link>
            <a href="#why-90">Why 90% Off</a>
            <a href="#services-menu">Rate Card</a>
            <a
              href={DIRECT_AADD_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="emergence-footer__whatsapp"
            >
              WhatsApp +27 74 944 2626
            </a>
          </nav>
          <small>South Africa · {AADD_CAMPAIGN_WINDOW}.</small>
        </div>
      </footer>
    </div>
  );
}
