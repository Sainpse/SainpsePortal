import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Cpu,
  FlaskConical,
  Gauge,
  KeyRound,
  LockKeyhole,
  Network,
  PanelsTopLeft,
  ShieldCheck,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { useState, type FormEvent, type PointerEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface CapabilityItem {
  id: string;
  label: string;
  detail: string;
  icon: typeof Code2;
}

const commercialCapabilities: CapabilityItem[] = [
  {
    id: 'apps',
    label: 'Web & Apps',
    detail: 'Production web & mobile platforms engineered to scale.',
    icon: Code2,
  },
  {
    id: 'ai',
    label: 'AI & Ops',
    detail: 'Autonomous agents & workflows that remove manual drag.',
    icon: Cpu,
  },
  {
    id: 'ip',
    label: '100% IP',
    detail: 'Full source code, models, and ownership stay yours.',
    icon: ShieldCheck,
  },
  {
    id: 'roi',
    label: 'ROI Scope',
    detail: 'Interactive cost, timeline, and ROI estimator.',
    icon: Gauge,
  },
];

const institutePerks = [
  { label: 'Associate · R0/yr', note: 'Approval-gated SMME entry, Exchange & Field Lab', icon: PanelsTopLeft },
  { label: 'Partner · R4,800/yr', note: 'Co-project leadership, beta tools & micro-grants', icon: FlaskConical },
  { label: 'Steward · R0 upfront', note: 'Investors · Custom term-sheet & equity/IP negotiation', icon: Network },
];

type InstituteTab = 'login' | 'join';

interface InteractiveSpotlightCardProps {
  children: ReactNode;
  className?: string;
  reduceMotion: boolean;
  ariaLabel?: string;
}

/**
 * Interactive card surface with pointer-tracking spotlight and subtle 3D spring tilt
 * on fine-pointer desktops; falls back cleanly on touch devices and reduced motion.
 */
function InteractiveSpotlightCard({
  children,
  className = '',
  reduceMotion,
  ariaLabel,
}: InteractiveSpotlightCardProps) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-3.5, 3.5]), {
    stiffness: 260,
    damping: 26,
  });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const xPct = (event.clientX - rect.left) / rect.width;
    const yPct = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty('--spot-x', `${(xPct * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty('--spot-y', `${(yPct * 100).toFixed(1)}%`);
    if (!reduceMotion && event.pointerType !== 'touch') {
      rawX.set(xPct - 0.5);
      rawY.set(yPct - 0.5);
    }
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.section
      aria-label={ariaLabel}
      className={`institute-gate-card ${className}`}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={reduceMotion ? undefined : { scale: 0.995 }}
    >
      <div className="institute-gate-card__spotlight" aria-hidden="true" />
      {children}
    </motion.section>
  );
}

export interface InstituteGateModalProps {
  memberIdInput: string;
  memberError: string | null;
  onMemberInputChange: (value: string) => void;
  onMemberSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onApply?: () => void;
  reduceMotion: boolean;
}

export function InstituteGateModal({
  memberIdInput,
  memberError,
  onMemberInputChange,
  onMemberSubmit,
  onApply,
  reduceMotion,
}: InstituteGateModalProps) {
  const [selectedCapabilityId, setSelectedCapabilityId] = useState<string>(commercialCapabilities[0].id);
  const [activeTab, setActiveTab] = useState<InstituteTab>('login');
  const [errorShakeKey, setErrorShakeKey] = useState(0);

  const selectedCapability =
    commercialCapabilities.find((item) => item.id === selectedCapabilityId) ?? commercialCapabilities[0];

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    onMemberSubmit(event);
    // Trigger subtle shake animation on failed submit attempts.
    if (!memberIdInput.trim() || memberError !== null) {
      setErrorShakeKey((count) => count + 1);
    }
  };

  return (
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
        initial={reduceMotion ? false : { scale: 0.95, y: 18, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { scale: 0.96, y: 12, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Card 1: Commercial Studio (Open Access) */}
        <InteractiveSpotlightCard
          className="institute-gate-commercial-card"
          reduceMotion={reduceMotion}
          ariaLabel="Sainpse Emergence Commercial Studio"
        >
          <div className="institute-gate-card__top-row">
            <div className="institute-gate-commercial-badge">
              <span className="institute-gate-pulse" aria-hidden="true" />
              <Sparkles aria-hidden="true" />
              <span>OPEN FOR BUSINESS · SAINPSE EMERGENCE</span>
            </div>
            <span className="institute-gate-open-tag">No ID needed</span>
          </div>

          <h3 className="institute-gate-commercial-title">
            Custom Software, AI &amp; Automation.
          </h3>

          <div className="institute-gate-commercial-pills" role="group" aria-label="Commercial capabilities">
            {commercialCapabilities.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === selectedCapability.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  data-testid={`institute-gate-chip-${item.id}`}
                  className={`institute-gate-chip ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedCapabilityId(item.id)}
                  onMouseEnter={() => setSelectedCapabilityId(item.id)}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="emergence-chip-active"
                      className="institute-gate-chip__glow"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <Icon aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="institute-gate-capability-readout" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p
                key={selectedCapability.id}
                data-testid="institute-gate-capability-detail"
                initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: 0.18 }}
              >
                {selectedCapability.detail}
              </motion.p>
            </AnimatePresence>
          </div>

          <Link
            to="/emergence"
            className="institute-gate-commercial-cta"
            data-testid="institute-gate-commercial-cta"
          >
            <span>Explore Sainpse Emergence</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </InteractiveSpotlightCard>

        {/* Card 2: Private Institute Network (Login or Join) */}
        <InteractiveSpotlightCard
          className="institute-gate-member-box"
          reduceMotion={reduceMotion}
          ariaLabel="Sainpse Institute Access"
        >
          <div className="institute-gate-member-header">
            <div className="institute-gate-member-icon" aria-hidden="true">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeTab}
                  initial={reduceMotion ? false : { scale: 0.7, opacity: 0, rotate: -12 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={reduceMotion ? undefined : { scale: 0.7, opacity: 0, rotate: 12 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === 'login' ? <LockKeyhole /> : <UserPlus />}
                </motion.span>
              </AnimatePresence>
            </div>
            <div>
              <p className="institute-gate-eyebrow">Sainpse Institute</p>
              <h2 id="institute-gate-title">Private Network</h2>
            </div>
          </div>

          <div className="institute-gate-tabs" role="tablist" aria-label="Institute access options">
            <button
              type="button"
              role="tab"
              id="gate-tab-login"
              aria-selected={activeTab === 'login'}
              aria-controls="gate-panel-login"
              data-testid="institute-gate-tab-login"
              className={`institute-gate-tab ${activeTab === 'login' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('login')}
            >
              {activeTab === 'login' ? (
                <motion.span
                  layoutId="institute-mode-pill"
                  className="institute-gate-tab__pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  aria-hidden="true"
                />
              ) : null}
              <KeyRound aria-hidden="true" />
              <span>Member ID</span>
            </button>

            <button
              type="button"
              role="tab"
              id="gate-tab-join"
              aria-selected={activeTab === 'join'}
              aria-controls="gate-panel-join"
              data-testid="institute-gate-tab-join"
              className={`institute-gate-tab ${activeTab === 'join' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('join')}
            >
              {activeTab === 'join' ? (
                <motion.span
                  layoutId="institute-mode-pill"
                  className="institute-gate-tab__pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  aria-hidden="true"
                />
              ) : null}
              <UserPlus aria-hidden="true" />
              <span>Join Institute</span>
            </button>
          </div>

          <div className="institute-gate-tab-stage">
            <AnimatePresence mode="wait">
              {activeTab === 'login' ? (
                <motion.form
                  key="login"
                  id="gate-panel-login"
                  role="tabpanel"
                  aria-labelledby="gate-tab-login"
                  onSubmit={handleFormSubmit}
                  className="institute-gate-form"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <label htmlFor="institute-gate-member-input" className="sr-only">
                    Member ID
                  </label>
                  <motion.div
                    key={errorShakeKey}
                    className={`institute-gate-input-wrap ${memberError ? 'has-error' : ''}`}
                    animate={
                      memberError && !reduceMotion ? { x: [0, -7, 7, -4, 4, 0] } : undefined
                    }
                    transition={{ duration: 0.35 }}
                  >
                    <input
                      id="institute-gate-member-input"
                      data-testid="institute-gate-member-input"
                      type="text"
                      value={memberIdInput}
                      onChange={(event) => onMemberInputChange(event.target.value)}
                      placeholder="Enter your Member ID"
                      autoComplete="off"
                      spellCheck={false}
                      autoCapitalize="characters"
                    />
                    {memberIdInput ? (
                      <button
                        type="button"
                        className="institute-gate-input-clear"
                        aria-label="Clear Member ID"
                        onClick={() => onMemberInputChange('')}
                      >
                        <X aria-hidden="true" />
                      </button>
                    ) : null}
                  </motion.div>

                  {memberError ? (
                    <motion.p
                      role="alert"
                      className="emergence-member-modal__error institute-gate-error"
                      initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {memberError}
                    </motion.p>
                  ) : null}

                  <button
                    type="submit"
                    className="signal-button emergence-member-modal__submit institute-gate-submit"
                    data-testid="institute-gate-submit"
                  >
                    <span>Unlock Institute</span>
                    <ArrowRight aria-hidden="true" />
                  </button>

                  {onApply ? (
                    <button
                      type="button"
                      className="institute-gate-switch-hint"
                      onClick={() => setActiveTab('join')}
                    >
                      New organization? <span>Apply to join</span>
                    </button>
                  ) : null}
                </motion.form>
              ) : (
                <motion.div
                  key="join"
                  id="gate-panel-join"
                  role="tabpanel"
                  aria-labelledby="gate-tab-join"
                  className="institute-gate-join-panel"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ul className="institute-gate-perks" aria-label="Membership highlights">
                    {institutePerks.map((perk, index) => {
                      const Icon = perk.icon;
                      return (
                        <motion.li
                          key={perk.label}
                          initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: index * 0.05 }}
                        >
                          <Icon aria-hidden="true" />
                          <div>
                            <strong>{perk.label}</strong>
                            <span>{perk.note}</span>
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>

                  <button
                    type="button"
                    className="signal-button institute-gate-join-cta"
                    data-testid="institute-gate-join-cta"
                    onClick={() => onApply?.()}
                  >
                    <span>Apply to Join</span>
                    <ArrowRight aria-hidden="true" />
                  </button>

                  <div className="flex items-center justify-between gap-3 w-full">
                    <button
                      type="button"
                      className="institute-gate-switch-hint"
                      onClick={() => setActiveTab('login')}
                    >
                      Have a Member ID? <span>Sign in</span>
                    </button>
                    <Link
                      to="/join"
                      className="institute-gate-switch-hint"
                      data-testid="institute-gate-full-join-link"
                    >
                      <span>Open /join page</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </InteractiveSpotlightCard>
      </motion.div>
    </motion.div>
  );
}
