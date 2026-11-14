import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown, ArrowRight, BadgeCheck, BrainCircuit, CircleDollarSign, Crown,
  FlaskConical, Gavel, Handshake, LockKeyhole, Network, Orbit, Scale, ShieldCheck, Sparkles,
  Swords, Target, Users, Zap,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import JoinModal from '../components/JoinModal';
import CyberneticCore3D from '../components/CyberneticCore3D';
import EngineFlowSimulator from '../components/EngineFlowSimulator';
import CrucibleDiagnostic from '../components/CrucibleDiagnostic';
import {
  DepthLayer, NetworkField, PublicFooter, PublicShell, RevealText, Scene,
} from '../components/PublicExperience';
import { contentMeta } from '../types/content';
import {
  EMERGENCE_MEMBER_STORAGE_KEY,
  isValidInstituteMemberId,
  normalizeInstituteMemberId,
} from '../types/emergence';

gsap.registerPlugin(ScrollTrigger);

const proofPoints = [
  ['Member-only', 'Operating businesses'], ['Exchange rule', 'Discount reciprocity'],
  ['Annual duty', 'One co-project minimum'], ['Power model', 'Distributed autonomy'],
];

const architecture = [
  {
    id: '01', eyebrow: 'Nonprofit core', title: 'Institute', icon: BrainCircuit, tone: 'teal',
    summary: 'Curation, ethics, research, education, and trust architecture.',
    units: ['Trustees & strategy', 'Ethics oversight', 'Member curation', 'Knowledge lab'],
  },
  {
    id: '02', eyebrow: 'For-profit platform', title: 'Emergence', icon: Orbit, tone: 'amber',
    summary: 'Shared infrastructure, commercialization, capital, and network IP.',
    units: ['Technology stack', 'Commercialization', 'Services exchange', 'Capital engine'],
  },
];

const valueFlows = [
  { from: 'Curation', to: 'Trusted exchange', icon: BadgeCheck },
  { from: 'Research', to: 'Commercial insight', icon: FlaskConical },
  { from: 'Education', to: 'Shared infrastructure', icon: Network },
  { from: 'Partnerships', to: 'Capital engines', icon: CircleDollarSign },
];

const tiers = [
  {
    id: 'associate', number: '01', label: 'Associate', icon: Users,
    signal: 'Enter the network', intent: 'Contribute a real operating service and immediately participate in reciprocal value.',
    benefits: ['Member service discounts', 'General-release tools', 'Education access'],
    contribution: 'Offer a core service at discount and join one co-project each year.',
  },
  {
    id: 'partner', number: '02', label: 'Partner', icon: Handshake,
    signal: 'Build the network', intent: 'Lead working groups, mentor operators, and earn a formal strategic voice.',
    benefits: ['Priority beta tools', 'Research previews', 'Micro-grant eligibility'],
    contribution: 'Lead a co-project and contribute insight to the research lab.',
  },
  {
    id: 'steward', number: '03', label: 'Steward', icon: Crown,
    signal: 'Shape the architecture', intent: 'Commit strategic resources and co-own long-term infrastructure and upside.',
    benefits: ['IP and revenue share', 'Equity-pool eligibility', 'Leadership advisory access'],
    contribution: 'Contribute technology, data, capital, or strategic leverage.',
  },
];

const crucibleActs = [
  { title: 'Blackbook Nomination', label: 'Evidence', body: 'Referral chains surface candidates. Projects, testimony, and operating proof establish the first signal.', metric: 'Proof over posture' },
  { title: 'Agora of Provocation', label: 'Paradox', body: 'A Socratic pressure test exposes first-principles thinking, radical candor, and tolerance for contradiction.', metric: 'Candor under heat' },
  { title: "Alchemist's Crucible", label: 'Pressure', body: 'A live simulation reveals grey-zone judgment, alliance formation, and strategy under hostile constraints.', metric: 'Agency in motion' },
  { title: 'Unanimous Covenant', label: 'Trust', body: 'A single veto can stall entry. The standard is trust dense enough to survive hard disagreement.', metric: 'Trust without theatre' },
];

const ethos = [
  { title: 'Secular reinvention', icon: Sparkles, body: 'Evidence and experiments outrank inherited doctrine.' },
  { title: 'Shadow alchemy', icon: Swords, body: 'Ambition is named, then routed into accountable mutual gain.' },
  { title: 'Adaptive ethics', icon: Gavel, body: 'Principles behave like living software: stable, reviewable, evolvable.' },
  { title: 'Tactical irreverence', icon: Zap, body: 'Brittle norms are pressure-tested without abandoning responsibility.' },
];

const credibilitySignals = [
  { label: 'Operating model', value: 'Member-led exchange', note: 'A shared system for tools, services, research, and capital.' },
  { label: 'Contribution rule', value: 'One co-project minimum', note: 'Participation is measured by useful work, not passive access.' },
  { label: 'Governance stance', value: 'Adaptive ethics', note: 'Principles stay reviewable as capability and context change.' },
  { label: 'Capital velocity', value: 'Reciprocal upside engine', note: 'Downstream IP and equity upside pool compounds back into operating member assets.' },
];

const faq = [
  ['Is Sainpse a community or a company?', 'It is designed as a protected institute layer connected to a commercial platform: trust and learning stay distinct from value creation, while both can exchange capability.'],
  ['What does membership require?', 'The current model asks members to contribute a real operating service, participate in reciprocal exchange, and complete at least one co-project each year.'],
  ['Can I join before there is a fit?', 'The application is a selection path, not a checkout. It helps establish whether your capability, intent, and operating context can add signal to the network.'],
];

function HomeExperience({ onApply }: { onApply: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [activeTier, setActiveTier] = useState('partner');
  const [activeAct, setActiveAct] = useState(0);
  const selectedTier = useMemo(() => tiers.find((tier) => tier.id === activeTier) ?? tiers[1], [activeTier]);

  useEffect(() => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const ctx = gsap.context(() => {
      gsap.to('.hero-emblem', {
        yPercent: 16, rotate: 10, scale: 1.14, ease: 'none',
        scrollTrigger: { trigger: '.hero-scene', start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.hero-copy', {
        yPercent: -22, opacity: .15, ease: 'none',
        scrollTrigger: { trigger: '.hero-scene', start: '40% top', end: 'bottom top', scrub: 1 },
      });
      gsap.fromTo('.architecture-card',
        { y: 120, rotateX: -12, opacity: 0 },
        { y: 0, rotateX: 0, opacity: 1, stagger: .16, ease: 'power4.out', scrollTrigger: { trigger: '.architecture-grid', start: 'top 75%' } },
      );
      gsap.utils.toArray<HTMLElement>('.manifesto-word').forEach((word, index) => {
        gsap.to(word, { color: '#fff', opacity: 1, scrollTrigger: { trigger: '.manifesto-copy', start: `${index * 2}% 75%`, end: `${index * 2 + 22}% 55%`, scrub: true } });
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <div ref={rootRef}>
      <main id="main-content">
        <Scene config={{ name: 'awakening' }} className="hero-scene home-hero">
          <DepthLayer depth={0}><div className="hero-void" /><div className="hero-grid" /></DepthLayer>
          <DepthLayer depth={1}><div className="hero-aura aura-teal" /><div className="hero-aura aura-rose" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField dense /><div className="orbit-ring orbit-one" /><div className="orbit-ring orbit-two" /></DepthLayer>
          <DepthLayer depth={3} decorative={false} className="hero-object-layer">
            <div className="hero-emblem-wrap">
              <CyberneticCore3D />
              <div className="hero-emblem-pulse" aria-hidden="true" />
              <img className="hero-emblem" src="/sainpse-logo.svg" alt="Sainpse tree network emblem" />
              <span className="orbit-label orbit-label-a">Institute / Trust</span>
              <span className="orbit-label orbit-label-b">Emergence / Value</span>
              <span className="orbit-label orbit-label-c">Members / Agency</span>
            </div>
          </DepthLayer>
          <DepthLayer depth={4} decorative={false} className="hero-copy-layer">
            <div className="scene-content hero-copy">
              <p className="eyebrow">Institute of Augmented Intelligence</p>
              <h1 className="display-title"><span>Intelligence</span><span>needs a</span><em>network.</em></h1>
              <p className="hero-declaration">Operating businesses become a living system for tools, capital, research, and shared advantage.</p>
              <div className="hero-actions">
                <button type="button" className="signal-button" onClick={onApply}>Enter the selection path <ArrowRight /></button>
                <a href="#architecture" className="text-link">See the architecture <ArrowDown /></a>
              </div>
            </div>
          </DepthLayer>
          <DepthLayer depth={5}><div className="foreground-orb orb-a" /><div className="foreground-orb orb-b" /></DepthLayer>
        </Scene>

        <section className="proof-marquee" aria-label="Network operating principles">
          <div className="proof-marquee__track">
            {[...proofPoints, ...proofPoints].map(([label, value], index) => (
              <div key={`${label}-${index}`}><span>{label}</span><strong>{value}</strong><i /></div>
            ))}
          </div>
        </section>

        <Scene id="architecture" config={{ name: 'architecture' }} className="architecture-scene">
          <DepthLayer depth={0}><span className="ghost-type architecture-ghost">DUAL / CORE</span></DepthLayer>
          <DepthLayer depth={1}><div className="architecture-glow" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField /></DepthLayer>
          <div className="scene-content architecture-content">
            <RevealText className="eyebrow">One mission. Two engines.</RevealText>
            <RevealText className="section-title architecture-title" delay={.08}>Trust stays protected.<br /><em>Value compounds.</em></RevealText>
            <div className="architecture-grid">
              {architecture.map((arm) => (
                <article className={`architecture-card tone-${arm.tone}`} key={arm.title}>
                  <div className="architecture-card__index">{arm.id}</div>
                  <arm.icon />
                  <p>{arm.eyebrow}</p><h2>{arm.title}</h2><span>{arm.summary}</span>
                  <ul>{arm.units.map((unit) => <li key={unit}>{unit}</li>)}</ul>
                </article>
              ))}
              <div className="architecture-bridge" aria-hidden="true"><span>Shared intelligence</span></div>
            </div>
            <div className="flow-rail">
              {valueFlows.map((flow, index) => (
                <div key={flow.from}><span>0{index + 1}</span><flow.icon /><strong>{flow.from}</strong><i /><b>{flow.to}</b></div>
              ))}
            </div>
            <EngineFlowSimulator />
          </div>
        </Scene>

        <Scene id="members" config={{ name: 'membership' }} className="membership-scene">
          <DepthLayer depth={0}><span className="ghost-type membership-ghost">ACCESS</span></DepthLayer>
          <DepthLayer depth={1}><div className="membership-aura" /></DepthLayer>
          <DepthLayer depth={2}><div className="membership-rings" /></DepthLayer>
          <div className="scene-content membership-content">
            <RevealText className="eyebrow">Contribution earns proximity</RevealText>
            <RevealText className="section-title" delay={.08}>Membership is a<br /><em>progression of agency.</em></RevealText>
            <div className="tier-console">
              <div className="tier-tabs" role="tablist" aria-label="Membership tiers">
                {tiers.map((tier) => (
                  <button key={tier.id} role="tab" aria-selected={activeTier === tier.id} aria-controls="tier-panel" onClick={() => setActiveTier(tier.id)}>
                    <span>{tier.number}</span><tier.icon /><strong>{tier.label}</strong><small>{tier.signal}</small>
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div id="tier-panel" role="tabpanel" className="tier-panel" key={selectedTier.id}
                  initial={{ opacity: 0, x: 48, clipPath: 'inset(0 0 0 25%)' }} animate={{ opacity: 1, x: 0, clipPath: 'inset(0 0 0 0%)' }} exit={{ opacity: 0, x: -32 }}>
                  <div className="tier-artifact"><span>{selectedTier.number}</span><selectedTier.icon /><i /></div>
                  <div className="tier-copy"><p>{selectedTier.signal}</p><h3>{selectedTier.label} member</h3><strong>{selectedTier.intent}</strong>
                    <div><span><b>Required signal</b>{selectedTier.contribution}</span><span><b>Unlocked value</b>{selectedTier.benefits.join(' / ')}</span></div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Scene>

        <Scene id="crucible" config={{ name: 'crucible' }} className={`crucible-scene crucible-act-${activeAct}`}>
          <DepthLayer depth={0}><div className="crucible-bg" /><span className="ghost-type crucible-ghost">PRESSURE</span></DepthLayer>
          <DepthLayer depth={1}><div className="crucible-glow" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField /></DepthLayer>
          <div className="scene-content crucible-content">
            <div className="crucible-intro"><p className="eyebrow">The founding crucible</p><h2 className="section-title">Trust is forged<br />under pressure.</h2></div>
            <div className="crucible-console">
              <nav aria-label="Crucible acts">
                {crucibleActs.map((act, index) => <button key={act.title} className={activeAct === index ? 'is-active' : ''} onClick={() => setActiveAct(index)}><span>Act 0{index + 1}</span>{act.title}</button>)}
              </nav>
              <AnimatePresence mode="wait">
                <motion.article key={activeAct} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}>
                  <span className="crucible-number">0{activeAct + 1}</span><p>{crucibleActs[activeAct].label}</p><h3>{crucibleActs[activeAct].title}</h3><strong>{crucibleActs[activeAct].body}</strong>
                  <div className="pressure-meter"><span>{crucibleActs[activeAct].metric}</span><i><b style={{ transform: `scaleX(${.64 + activeAct * .1})` }} /></i><em>{64 + activeAct * 10}%</em></div>
                </motion.article>
              </AnimatePresence>
            </div>
            <CrucibleDiagnostic onApply={onApply} />
          </div>
        </Scene>

        <Scene id="governance" config={{ name: 'manifesto' }} className="manifesto-scene">
          <DepthLayer depth={0}><div className="manifesto-void" /></DepthLayer>
          <DepthLayer depth={1}><div className="manifesto-aura" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField dense /></DepthLayer>
          <div className="scene-content manifesto-content">
            <p className="eyebrow">A living code</p>
            <h2 className="manifesto-copy" aria-label="Build systems brave enough to evolve and responsible enough to matter.">
              {'Build systems brave enough to evolve and responsible enough to matter.'.split(' ').map((word, index) => <span className="manifesto-word" key={`${word}-${index}`} aria-hidden="true">{word} </span>)}
            </h2>
            <div className="ethos-rail">
              {ethos.map((item, index) => <article key={item.title}><span>0{index + 1}</span><item.icon /><h3>{item.title}</h3><p>{item.body}</p></article>)}
            </div>
          </div>
        </Scene>

        <section className="credibility-scene" aria-labelledby="credibility-title">
          <div className="scene-content credibility-content">
            <RevealText className="eyebrow">Signal before spectacle</RevealText>
            <RevealText as="h2" className="section-title" delay={.08}>A network earns trust<br /><em>by making its rules visible.</em></RevealText>
            <p className="credibility-lede">Sainpse is being built around a simple premise: capability becomes more valuable when the people, protocols, and boundaries around it are legible.</p>
            <div className="credibility-grid">
              {credibilitySignals.map((signal, index) => <article key={signal.label} className="credibility-card">
                <span>0{index + 1}</span><small>{signal.label}</small><h3>{signal.value}</h3><p>{signal.note}</p><b className={`evidence-badge evidence-${contentMeta.verified.status}`}>Documented direction</b>
              </article>)}
            </div>
          </div>
        </section>

        <section className="faq-scene" aria-labelledby="faq-title">
          <div className="scene-content faq-content">
            <div><p className="eyebrow">Before you enter</p><h2 id="faq-title" className="section-title">Clear questions.<br /><em>Useful answers.</em></h2></div>
            <div className="faq-list">{faq.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
          </div>
        </section>

        <section className="final-cta">
          <NetworkField dense />
          <div className="final-cta__iris" aria-hidden="true" />
          <div className="final-cta__content">
            <img src="/sainpse-logo.svg" alt="" />
            <p>For operating businesses ready to exchange capability</p>
            <h2>Enter the<br /><em>network.</em></h2>
            <button type="button" className="signal-button" onClick={onApply}>Begin the dossier <ArrowRight /></button>
            <Link to="/tools" className="text-link">Explore shared infrastructure</Link>
          </div>
        </section>
      </main>
      <PublicFooter onApply={onApply} />
    </div>
  );
}

const commercialCapabilities = [
  'Custom Web & Mobile Apps',
  'AI & Workflow Automation',
  '100% IP & Code Ownership',
  'Instant Cost & ROI Estimator',
];

export default function Index() {
  const [showJoinModal, setShowJoinModal] = useState(false);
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

  const openApplication = () => setShowJoinModal(true);

  return (
    <PublicShell onApply={openApplication}>
      <div aria-hidden={!isMemberUnlocked}>
        <HomeExperience onApply={openApplication} />
      </div>
      <JoinModal isOpen={showJoinModal} onClose={() => setShowJoinModal(false)} />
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
                  The Sainpse Institute is a private network reserved for verified member organizations. Enter your Member ID to unlock the Institute portal.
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
    </PublicShell>
  );
}
