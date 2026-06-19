import { useMemo, useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  ChevronRight,
  CircleDollarSign,
  Cpu,
  Crown,
  FlaskConical,
  Gavel,
  Handshake,
  LockKeyhole,
  Menu,
  Network,
  Orbit,
  PanelTop,
  Scale,
  ShieldCheck,
  Sparkles,
  Swords,
  Target,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import JoinModal from '../components/JoinModal';
import { RemotionHero } from '../components/RemotionPlayer';
import { SainpseCore3D } from '../components/SainpseCore3D';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#members', label: 'Members' },
  { href: '#crucible', label: 'Crucible' },
  { href: '#governance', label: 'Governance' },
];

const proofPoints = [
  { label: 'Member-only', value: 'Operating businesses' },
  { label: 'Exchange rule', value: 'Discount reciprocity' },
  { label: 'Annual duty', value: 'One co-project minimum' },
  { label: 'Power model', value: 'Distributed autonomy' },
];

const ecosystemNodes = [
  {
    label: 'Nonprofit Core',
    detail: 'Curation, ethics, research',
    tone: 'border-accent/50 text-accent',
    position: 'top-[-10%] left-[5%] rotate-[-2deg]',
  },
  {
    label: 'Emergence Layer',
    detail: 'Revenue, IP, infrastructure',
    tone: 'border-amber-300/50 text-amber-200',
    position: 'bottom-[-10%] right-[5%] rotate-[2deg]',
  },
  {
    label: 'Member Network',
    detail: 'Discounts, projects, insight',
    tone: 'border-rose-300/50 text-rose-200',
    position: 'top-[35%] right-[-15%] rotate-[1deg]',
  },
];

const architecture = [
  {
    eyebrow: 'Nonprofit Core',
    title: 'Sainpse Institute',
    summary: 'The curatorial brain, ethical compass, and integrator for a network of serious operating companies.',
    icon: BrainCircuit,
    accent: 'text-accent',
    units: [
      'Board of Trustees',
      'Executive Director',
      'Network Strategy Council',
      'Ethics & AI Oversight Panel',
      'Member Ecosystem & Curation',
      'Knowledge & Research Lab',
      'Augmentation Tools & Education',
      'Funding & External Partnerships',
    ],
  },
  {
    eyebrow: 'For-Profit Platform',
    title: 'Sainpse Emergence',
    summary: 'The applied collective intelligence layer that turns network learning into shared tools, ventures, capital, and IP.',
    icon: Orbit,
    accent: 'text-amber-200',
    units: [
      'Shared Infrastructure & Tech Stack',
      'Commercialization & IP Office',
      'Collaborative Business Services Portal',
      'Capital & Revenue Engine',
    ],
  },
];

const valueFlows = [
  {
    from: 'Member Curation',
    bridge: 'reputation scoring and service exchange',
    to: 'Business Services Portal',
    icon: BadgeCheck,
  },
  {
    from: 'Knowledge Lab',
    bridge: 'open research, data APIs, and commercial insight',
    to: 'Commercialization & IP Office',
    icon: FlaskConical,
  },
  {
    from: 'Education & Tooling',
    bridge: 'tool deployments, usage patterns, and co-design sprints',
    to: 'Shared Infrastructure Stack',
    icon: Cpu,
  },
  {
    from: 'Funding Partnerships',
    bridge: 'grant matching, syndicates, and venture pools',
    to: 'Capital & Revenue Engine',
    icon: CircleDollarSign,
  },
];

const tiers = [
  {
    id: 'associate',
    label: 'Associate',
    icon: Users,
    intent: 'Enter the network with clear contribution duties and immediate service reciprocity.',
    benefits: ['Member service discounts', 'General release augmentation tools', 'Education access', 'Project participation channels'],
    contribution: 'Offer a core product or service at discount, join at least one co-project yearly, uphold the ethical code.',
    influence: 'Informal influence through project work, feedback, and visible contribution history.',
    color: 'text-accent',
  },
  {
    id: 'partner',
    label: 'Partner',
    icon: Handshake,
    intent: 'Move from participant to network builder with beta access and formal strategic voice.',
    benefits: ['Priority beta tools', 'Research previews', 'Micro-grant eligibility', 'Enhanced network visibility'],
    contribution: 'Lead a co-project or working group, mentor associates, and contribute insight to the research lab.',
    influence: 'Eligible to vote for and sit on the Network Strategy Council.',
    color: 'text-amber-200',
  },
  {
    id: 'steward',
    label: 'Steward',
    icon: Crown,
    intent: 'Shape the long-term architecture through strategic resources, governance, and co-development.',
    benefits: ['Research Lab co-development', 'IP rights and revenue sharing', 'Equity pool eligibility', 'Leadership advisory access'],
    contribution: 'Contribute core technology, meaningful data, capital, or strategic resources to cross-network initiatives.',
    influence: 'Guaranteed or nominated council presence with direct advisory input to trustees and ethics roadmaps.',
    color: 'text-rose-200',
  },
];

const founderSeats = [
  {
    role: 'Founding Executive Director',
    remit: 'Sets the vision, integrates both arms, leads fundraising, and becomes the primary public signal.',
    icon: Target,
  },
  {
    role: 'Head of Ecosystem & Curation',
    remit: 'Designs vetting, onboarding, collaboration rituals, value exchange, and reputation mechanics.',
    icon: Network,
  },
  {
    role: 'Head of Research & Augmentation',
    remit: 'Leads the lab, AI tooling, open research protocols, and member intelligence infrastructure.',
    icon: FlaskConical,
  },
  {
    role: 'Chair of Ethics & Governance',
    remit: 'Establishes trustees, drafts adaptive AI oversight principles, and protects long-term mission integrity.',
    icon: Scale,
  },
];

const crucibleActs = [
  {
    title: 'Blackbook Nomination',
    detail: 'Candidates surface through referral chains, then face a dossier review of projects, testimony, and ideological fit.',
  },
  {
    title: 'Agora of Provocation',
    detail: 'A three-hour Socratic pressure test for paradox tolerance, first-principles thinking, and radical candor.',
  },
  {
    title: "Alchemist's Crucible",
    detail: 'A six-hour live simulation for grey-zone judgment, alliance formation, and strategy under hostile constraints.',
  },
  {
    title: 'Unanimous Covenant',
    detail: 'A single veto can stall entry. The council is designed for trust dense enough to survive hard disagreement.',
  },
];

const ethos = [
  {
    title: 'Secular Reinvention',
    body: 'No inherited doctrine gets permanent authority. Evidence, experiments, and transparent systems outrank tradition.',
    icon: Sparkles,
  },
  {
    title: 'Shadow Alchemy',
    body: 'Ambition is named directly, then routed into mutual gain, accountable incentives, and compounding network value.',
    icon: Swords,
  },
  {
    title: 'Adaptive Ethics',
    body: 'The ethical code behaves like living software: principled, reviewable, and ready for new AI realities.',
    icon: Gavel,
  },
  {
    title: 'Tactical Irreverence',
    body: 'The institute pressure-tests norms, breaks brittle assumptions, and rebuilds from first principles without losing responsibility.',
    icon: Zap,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const Index = () => {
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTier, setActiveTier] = useState(tiers[1].id);
  const [activeAct, setActiveAct] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, shouldReduceMotion ? 0 : 120]);
  const sceneY = useTransform(scrollY, [0, 800], [0, shouldReduceMotion ? 0 : -80]);

  const selectedTier = useMemo(() => tiers.find((tier) => tier.id === activeTier) ?? tiers[1], [activeTier]);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.section-reveal', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.section-reveal',
          start: 'top 80%',
        }
      });

      gsap.to('.hero-glow', {
        opacity: 0.8,
        scale: 1.1,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div ref={mainRef} className="min-h-screen overflow-hidden bg-[#070808] text-snow font-sans">
      <div className="grain" />
      <div className="scanline" />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#070808]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-3" onClick={closeMenu}>
            <img src="/sainpse_logo_white.png" alt="Sainpse logo" className="h-9 w-9 object-contain" />
            <div className="min-w-0">
              <p className="truncate text-sm font-black uppercase tracking-widest text-snow">Sainpse</p>
              <p className="hidden text-[10px] font-bold uppercase tracking-tighter text-accent sm:block">Applied Intelligence</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-snow/70 transition hover:bg-white/5 hover:text-snow"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link
              to="/tools"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-white/10 px-4 text-sm font-semibold text-snow/80 transition hover:border-accent/50 hover:text-snow"
            >
              <PanelTop className="h-4 w-4" />
              Tools
            </Link>
            <button
              type="button"
              onClick={() => setShowJoinModal(true)}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-bold text-[#03110f] transition hover:bg-[#6be7d4]"
            >
              Apply
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-snow md:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-white/10 bg-[#070808]/95 px-4 py-4 md:hidden"
            >
              <div className="mx-auto grid max-w-7xl gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="rounded-md px-3 py-3 text-sm font-medium text-snow/75 hover:bg-white/5 hover:text-snow"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setShowJoinModal(true);
                    closeMenu();
                  }}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-bold text-[#03110f]"
                >
                  Apply to the network
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      <main>
        <section className="relative isolate min-h-[92vh] overflow-hidden pt-16">
          <motion.div className="absolute inset-0 sainpse-grid opacity-30" style={{ y: sceneY }} aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,173,169,0.15),transparent_70%)]" aria-hidden="true" />
          <motion.div className="absolute inset-0" style={{ y: sceneY }} aria-hidden="true">
            <div className="absolute left-1/2 top-1/2 h-[48rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/5 blur-3xl" />
            <div className="absolute left-[10%] top-[15%] h-64 w-64 rotate-12 border border-accent/10 blur-xl" />
            <div className="absolute bottom-[10%] right-[10%] h-80 w-80 -rotate-12 border border-amber-200/5 blur-xl" />
          </motion.div>

          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,8,0)_0%,rgba(7,8,8,0.9)_80%,#070808_100%)]" aria-hidden="true" />

          <div className="relative z-10 mx-auto grid min-h-[calc(90vh-4rem)] max-w-7xl content-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
            <motion.div
              className="flex flex-col justify-center"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ y: heroY }}
            >
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-3 py-2 text-xs font-bold uppercase text-accent">
                <LockKeyhole className="h-4 w-4" />
                Curated network. Applied intelligence. Shared upside.
              </div>
              <h1 className="max-w-4xl text-5xl font-black leading-[0.96] text-snow sm:text-6xl lg:text-9xl tracking-tighter">
                <span className="glitch-text block">Sainpse</span>
              </h1>
              <p className="mt-8 max-w-3xl text-2xl font-bold leading-tight text-accent/90 sm:text-3xl lg:text-4xl uppercase tracking-tighter">
                Mission critical applied intelligence for the global vanguard.
              </p>
              <p className="mt-6 max-w-2xl text-base leading-7 text-snow/60 sm:text-lg border-l-2 border-accent/20 pl-6">
                The Institute curates trust, ethics, and research. The Emergence layer weaponizes collaboration into infrastructure, IP, and compounding revenue engines.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowJoinModal(true)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-black uppercase text-[#03110f] transition hover:bg-[#6be7d4]"
                >
                  Enter the selection path
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#architecture"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/15 px-5 text-sm font-bold uppercase text-snow/80 transition hover:border-amber-200/50 hover:text-snow"
                >
                  See the operating model
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            <motion.div
              className="relative hidden min-h-[450px] lg:flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            >
              <div className="absolute inset-0 z-0 scale-90 xl:scale-110">
                <SainpseCore3D />
              </div>
              
              <div className="relative z-10 w-full max-w-[320px] pointer-events-none">
                <RemotionHero />
                <div className="absolute -inset-10 rounded-full border border-accent/10 blur-2xl hero-glow opacity-30" />
              </div>
              <div className="absolute inset-0 pointer-events-none">
                {ecosystemNodes.map((node, index) => (
                  <motion.div
                    key={node.label}
                    className={`absolute w-48 border bg-[#090b0b]/80 p-4 shadow-2xl backdrop-blur ${node.position} ${node.tone}`}
                    animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                    transition={{ duration: 4 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
                  >
                    <p className="text-sm font-black uppercase">{node.label}</p>
                    <p className="mt-2 text-xs leading-5 text-snow/60">{node.detail}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section aria-label="Sainpse network proof points" className="relative z-20 bg-[#070808]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid border-y border-white/10 bg-[#0d1110]/80 sm:grid-cols-2 lg:grid-cols-4">
              {proofPoints.map((point) => (
                <div key={point.label} className="border-white/10 p-4 sm:border-r last:border-r-0">
                  <p className="text-[11px] font-bold uppercase text-snow/40">{point.label}</p>
                  <p className="mt-1 text-sm font-semibold text-snow">{point.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="architecture" className="section-reveal bg-[#101312] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Dual architecture"
              title="The institute is not a marketplace. It is an intelligence architecture."
              body="The blueprint splits mission stewardship from economic compounding, then connects both through explicit value-flow channels."
            />

            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {architecture.map((arm) => (
                <motion.article
                  key={arm.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className="border border-white/10 bg-[#070808] p-6 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className={`text-xs font-black uppercase ${arm.accent}`}>{arm.eyebrow}</p>
                      <h2 className="mt-3 text-3xl font-black text-snow sm:text-4xl">{arm.title}</h2>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-md border border-white/10 bg-white/5">
                      <arm.icon className={`h-6 w-6 ${arm.accent}`} />
                    </div>
                  </div>
                  <p className="mt-5 max-w-2xl text-base leading-7 text-snow/60">{arm.summary}</p>
                  <div className="mt-8 grid gap-2 sm:grid-cols-2">
                    {arm.units.map((unit) => (
                      <div key={unit} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-snow/75">
                        <span className={`h-2 w-2 rounded-full ${arm.eyebrow === 'Nonprofit Core' ? 'bg-accent' : 'bg-amber-200'}`} />
                        {unit}
                      </div>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="mt-10 grid gap-3">
              {valueFlows.map((flow, index) => (
                <motion.div
                  key={flow.from}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="grid items-center gap-4 border border-white/10 bg-[#070808] p-4 md:grid-cols-[0.9fr_1.2fr_0.9fr]"
                >
                  <div className="flex items-center gap-3">
                    <flow.icon className="h-5 w-5 text-accent" />
                    <span className="font-bold text-snow">{flow.from}</span>
                  </div>
                  <div className="text-sm leading-6 text-snow/60">{flow.bridge}</div>
                  <div className="flex items-center justify-between gap-3 text-sm font-bold text-amber-100">
                    {flow.to}
                    <ArrowRight className="h-4 w-4 text-amber-200" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="members" className="section-reveal bg-[#070808] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Membership model"
              title="Admission is for builders who bring an operating engine, not spectators."
              body="Every member contributes a discounted service, joins live co-development, and earns deeper influence by putting useful work into the network."
            />

            <div className="mt-10 flex flex-wrap gap-2">
              {tiers.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setActiveTier(tier.id)}
                  className={`inline-flex items-center gap-2 rounded-md border px-4 py-3 text-sm font-black uppercase transition ${
                    selectedTier.id === tier.id
                      ? 'border-accent bg-accent text-[#03110f]'
                      : 'border-white/10 bg-white/[0.03] text-snow/70 hover:border-white/30 hover:text-snow'
                  }`}
                >
                  <tier.icon className="h-4 w-4" />
                  {tier.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTier.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.25 }}
                className="mt-8 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]"
              >
                <div className="border border-white/10 bg-[#111514] p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-md border border-white/10 bg-white/5">
                      <selectedTier.icon className={`h-6 w-6 ${selectedTier.color}`} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase text-snow/40">Active tier</p>
                      <h3 className="text-3xl font-black text-snow">{selectedTier.label} Member</h3>
                    </div>
                  </div>
                  <p className="mt-6 text-lg font-semibold leading-7 text-snow/80">{selectedTier.intent}</p>
                  <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="text-xs font-black uppercase text-accent">Required contribution</p>
                    <p className="mt-3 text-sm leading-6 text-snow/60">{selectedTier.contribution}</p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="border border-white/10 bg-[#111514] p-6">
                    <p className="text-xs font-black uppercase text-amber-200">Benefits</p>
                    <ul className="mt-5 space-y-3">
                      {selectedTier.benefits.map((benefit) => (
                        <li key={benefit} className="flex gap-3 text-sm leading-6 text-snow/70">
                          <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-accent" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border border-white/10 bg-[#111514] p-6">
                    <p className="text-xs font-black uppercase text-rose-200">Decision-making power</p>
                    <p className="mt-5 text-sm leading-6 text-snow/70">{selectedTier.influence}</p>
                    <div className="mt-6 rounded-md border border-white/10 bg-black/25 p-4">
                      <p className="text-[11px] font-black uppercase text-snow/40">Network principle</p>
                      <p className="mt-2 text-sm font-semibold text-snow">Autonomy stays local. Enablement becomes shared.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section id="crucible" className="section-reveal bg-[#101312] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Founding council"
              title="The first council is forged for paradox, pressure, and high-trust dissent."
              body="The founding-member framework becomes a selection experience: rigorous enough to protect the network, strange enough to attract rule-rewriters."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {founderSeats.map((seat, index) => (
                <motion.article
                  key={seat.role}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="border border-white/10 bg-[#070808] p-5"
                >
                  <seat.icon className="h-6 w-6 text-accent" />
                  <h3 className="mt-5 text-lg font-black text-snow">{seat.role}</h3>
                  <p className="mt-3 text-sm leading-6 text-snow/60">{seat.remit}</p>
                </motion.article>
              ))}
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-[0.65fr_1.35fr]">
              <div className="grid gap-2">
                {crucibleActs.map((act, index) => (
                  <button
                    key={act.title}
                    type="button"
                    onClick={() => setActiveAct(index)}
                    className={`flex items-center justify-between rounded-md border p-4 text-left transition ${
                      activeAct === index
                        ? 'border-rose-200/60 bg-rose-200/10 text-snow'
                        : 'border-white/10 bg-[#070808] text-snow/70 hover:border-white/25 hover:text-snow'
                    }`}
                  >
                    <span>
                      <span className="block text-[11px] font-black uppercase text-snow/40">Act {index + 1}</span>
                      <span className="mt-1 block text-sm font-black">{act.title}</span>
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAct}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="relative overflow-hidden border border-white/10 bg-[#070808] p-7 sm:p-10"
                >
                  <div className="absolute right-0 top-0 h-full w-1/3 bg-[linear-gradient(90deg,transparent,rgba(244,114,182,0.08))]" aria-hidden="true" />
                  <p className="text-xs font-black uppercase text-rose-200">Selection pressure</p>
                  <h3 className="mt-3 text-3xl font-black text-snow sm:text-4xl">{crucibleActs[activeAct].title}</h3>
                  <p className="mt-5 max-w-3xl text-lg leading-8 text-snow/70">{crucibleActs[activeAct].detail}</p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {['Evidence speed', 'Strategic courage', 'Alliance alchemy'].map((metric) => (
                      <div key={metric} className="rounded-md border border-white/10 bg-white/[0.03] p-4">
                        <p className="text-xs font-black uppercase text-snow/40">{metric}</p>
                        <div className="mt-3 h-2 rounded-full bg-white/10">
                          <div className="h-2 rounded-full bg-rose-200" style={{ width: `${72 + activeAct * 7}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section id="governance" className="section-reveal bg-[#070808] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <SectionHeader
                  eyebrow="Founding ethos"
                  title="A living code for responsible strategic heresy."
                  body="The manifesto is sharp by design. The site translates it into a public operating posture: rebellious, experimental, accountable, and useful."
                />
                <button
                  type="button"
                  onClick={() => setShowJoinModal(true)}
                  className="mt-8 inline-flex h-12 items-center gap-2 rounded-md bg-snow px-5 text-sm font-black uppercase text-[#070808] transition hover:bg-accent"
                >
                  Apply as an operator
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {ethos.map((item, index) => (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                    className="border border-white/10 bg-[#111514] p-6"
                  >
                    <item.icon className="h-6 w-6 text-amber-200" />
                    <h3 className="mt-5 text-xl font-black text-snow">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-snow/60">{item.body}</p>
                  </motion.article>
                ))}
              </div>
            </div>

            <div className="mt-14 border border-white/10 bg-[#111514] p-6 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="text-xs font-black uppercase text-accent">Final vision</p>
                  <h2 className="mt-3 text-3xl font-black text-snow sm:text-4xl">
                    Sainpse becomes a neural network of businesses.
                  </h2>
                </div>
                <p className="text-base leading-8 text-snow/70">
                  Trust, aligned incentives, shared infrastructure, adaptive ethics, and collective vision bind the network. Members do not simply transact. They exchange capability, co-own upside, and help machines and people create futures neither could produce alone.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#070808]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <img src="/sainpse_logo_white.png" alt="Sainpse logo" className="h-10 w-10 object-contain" />
            <div>
              <p className="text-sm font-black uppercase tracking-wider text-snow">Sainpse Institute</p>
              <p className="text-[10px] font-bold uppercase text-accent tracking-tighter">Augmented Intelligence Collective</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-snow/60">
            <a className="hover:text-accent" href="mailto:marcusmadumo.k@live.com">marcusmadumo.k@live.com</a>
            <span aria-hidden="true">/</span>
            <a className="hover:text-accent" href="https://github.com/Sainpse" target="_blank" rel="noreferrer">GitHub</a>
            <span aria-hidden="true">/</span>
            <a className="hover:text-accent" href="https://www.linkedin.com/company/sainpse" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>

      <JoinModal isOpen={showJoinModal} onClose={() => setShowJoinModal(false)} />
    </div>
  );
};

const SectionHeader = ({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-80px' }}
    variants={fadeUp}
    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    className="max-w-3xl"
  >
    <p className="text-xs font-black uppercase text-accent">{eyebrow}</p>
    <h2 className="mt-3 text-3xl font-black leading-tight text-snow sm:text-5xl">{title}</h2>
    <p className="mt-5 text-base leading-7 text-snow/60 sm:text-lg">{body}</p>
  </motion.div>
);

export default Index;
