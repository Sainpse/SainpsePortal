import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  FileCheck2,
  FileUp,
  FolderGit2,
  Globe,
  Handshake,
  Landmark,
  Layers,
  Link2,
  Loader2,
  MapPin,
  MessageSquare,
  Plus,
  Scale,
  ShieldCheck,
  Sparkles,
  Store,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { Link, useInRouterContext } from 'react-router-dom';
import {
  MEMBERSHIP_TIERS,
  getMembershipTier,
  type MembershipTierId,
} from '@/data/membershipTiers';
import { submitWatchlistEntry, type WatchlistSubmissionSummary } from '@/services/watchlistApi';
import type { PresenceChannelType, ProofItemType, ProofVaultItem } from '@/types/join';

export interface JoinInstituteFlowProps {
  mode?: 'modal' | 'page';
  onClose?: () => void;
  initialTier?: MembershipTierId | '';
}

type EntityProfileId = 'smme' | 'solo-operator' | 'studio-agency' | 'investor-fund';

interface PresenceOption {
  id: PresenceChannelType;
  label: string;
  hint: string;
  icon: typeof Globe;
}

const ENTITY_OPTIONS: Array<{
  id: EntityProfileId;
  label: string;
  note: string;
  icon: typeof Building2;
}> = [
  { id: 'smme', label: 'SMME / Operating Business', note: 'Active business delivering goods or services', icon: Store },
  { id: 'solo-operator', label: 'Solo Operator / Practice', note: 'Independent specialist, consultant, or trader', icon: UserCheck },
  { id: 'studio-agency', label: 'Studio / Tech Agency', note: 'Engineering, design, or advisory firm', icon: Layers },
  { id: 'investor-fund', label: 'Investor / Capital Partner', note: 'Angel, fund, family office, or strategic partner', icon: Landmark },
];

const PRESENCE_OPTIONS: PresenceOption[] = [
  { id: 'website', label: 'Website / Web App', hint: 'Company domain or live web platform', icon: Globe },
  { id: 'social', label: 'Social / Marketplace', hint: 'Instagram, Facebook, TikTok, LinkedIn, Takealot', icon: Users },
  { id: 'whatsapp-google', label: 'WhatsApp / Google Profile', hint: 'WhatsApp Business catalog or Google Maps listing', icon: MessageSquare },
  { id: 'offline-cipc', label: 'Offline / Trade / CIPC', hint: 'Physical trade or CIPC-registered without a site', icon: MapPin },
];

const SOCIAL_PLATFORMS = ['Instagram', 'Facebook', 'LinkedIn', 'TikTok', 'Takealot / Marketplace'];

const OPERATING_TENURES = [
  { id: '<1-year', label: '< 1 Year', note: 'Emerging / launching' },
  { id: '1-3-years', label: '1 – 3 Years', note: 'Operating & proven' },
  { id: '3-7-years', label: '3 – 7 Years', note: 'Established track record' },
  { id: '7-plus-years', label: '7+ Years', note: 'Mature enterprise / fund' },
];

const PROOF_TYPE_OPTIONS: Array<{
  id: ProofItemType;
  label: string;
  hint: string;
  placeholderPrimary: string;
  placeholderSecondary?: string;
  icon: typeof FolderGit2;
}> = [
  {
    id: 'live-work',
    label: 'Live Work / Case Study / Repo',
    hint: 'Link to a live product, client project, GitHub, or shipped work',
    placeholderPrimary: 'https://... (live project, repo, or case study URL)',
    placeholderSecondary: 'Project title & what you shipped (e.g. Fleet portal for 14 trucks)',
    icon: FolderGit2,
  },
  {
    id: 'cipc-reg',
    label: 'CIPC / Registration / Tax Ref',
    hint: 'Registered entity number or formal business registration',
    placeholderPrimary: 'e.g. CIPC 2021/123456/07 or Sole Prop Tax Ref',
    placeholderSecondary: 'Registered legal name & registration year',
    icon: ShieldCheck,
  },
  {
    id: 'client-ref',
    label: 'Client or Partner Reference',
    hint: 'Verifiable client, supplier, or co-project referee',
    placeholderPrimary: 'Referee Name & Company (e.g. Thabo M., Kasi Logistics)',
    placeholderSecondary: 'Contact phone/email + project delivered',
    icon: Handshake,
  },
  {
    id: 'deck-drive',
    label: 'Deck / Portfolio / Track Record',
    hint: 'Google Drive, Notion, DocSend, LinkedIn, or fund memo link',
    placeholderPrimary: 'https://... (Drive, DocSend, Notion, or portfolio link)',
    placeholderSecondary: 'Document summary (e.g. 2025 Company Profile / Angel Track Record)',
    icon: Link2,
  },
  {
    id: 'trade-sample',
    label: 'SMME Storefront / Trade Evidence',
    hint: 'No website? Share WhatsApp catalog, invoice ref, or physical shop proof',
    placeholderPrimary: 'e.g. WhatsApp Business +27 82... or Shop 12, Polokwane CBD',
    placeholderSecondary: 'Monthly customer volume or sample services/goods',
    icon: Store,
  },
  {
    id: 'file-upload',
    label: 'Attach File (PDF / Image)',
    hint: 'Company profile, CIPC doc, portfolio PDF, or work photo (max 1.5 MB)',
    placeholderPrimary: 'Short caption for this document or photo',
    icon: FileUp,
  },
];

const EXCHANGE_CHANNELS = [
  {
    id: 'discounted-services',
    label: 'Discounted Member Services',
    note: 'Offer a core business or technical service at member-only rates.',
    icon: Sparkles,
  },
  {
    id: 'co-project-leadership',
    label: 'Co-Project Delivery / Lead',
    note: 'Build or lead a 12-week collaborative build with other members.',
    icon: Briefcase,
  },
  {
    id: 'research-data',
    label: 'Research, Data or Tooling',
    note: 'Share industry benchmarks, datasets, or internal workflows.',
    icon: Layers,
  },
  {
    id: 'field-lab-mentorship',
    label: 'Field Lab / Mentorship',
    note: 'Host practical sessions or mentor operators in the Field Lab.',
    icon: Award,
  },
];

const AI_READINESS_LEVELS = [
  { id: 'Exploring', label: 'Exploring', note: 'Manual ops today; ready to adopt AI & automation.' },
  { id: 'Applying', label: 'Applying', note: 'Already using AI tools across daily operations.' },
  { id: 'Building', label: 'Building', note: 'Shipping custom software, data pipelines, or agents.' },
  { id: 'Researching', label: 'Researching', note: 'Developing frontier models, tooling, or R&D.' },
];

const CO_PROJECT_TOPICS = [
  'Workflow Automation',
  'SMME Digitalization',
  'Data & Analytics',
  'Custom Web / App',
  'Field Research',
  'Supply & Logistics',
];

const INVESTOR_PROFILES = [
  { id: 'angel', label: 'Angel / Operator Investor', note: 'Personal capital + hands-on operator leverage' },
  { id: 'venture-fund', label: 'Venture Fund / Syndicate', note: 'Structured equity or co-investment mandate' },
  { id: 'family-office', label: 'Family Office', note: 'Long-horizon patient capital & asset allocation' },
  { id: 'strategic-corporate', label: 'Strategic Corporate / Infra', note: 'Compute, distribution, data, or commercial backing' },
];

const STEWARD_CONTRIBUTION_MIX = [
  'Direct Capital',
  'Compute / Infra / Data',
  'Commercial Distribution',
  'IP / Co-Venture Formation',
  'Board & Governance',
];

const STEWARD_TERM_PILLARS = [
  { id: 'revenue-ip-share', label: 'Revenue & IP Share', note: 'Royalty or commercial revenue split on co-developed assets' },
  { id: 'equity-pool', label: 'Co-Venture Equity Pool', note: 'Direct equity or venture-studio SPV participation' },
  { id: 'safe-convertible', label: 'Convertible / SAFE', note: 'Standardized convertible instrument with negotiated cap/discount' },
  { id: 'milestone-tranches', label: 'Milestone-Gated Tranches', note: 'Capital released against verified engineering & revenue KPIs' },
  { id: 'governance-seat', label: 'Governance / Advisory Seat', note: 'Formal oversight, deal-flow priority, & strategic voting' },
];

const COMMITMENT_BANDS = [
  'R100k – R500k',
  'R500k – R2M',
  'R2M – R10M',
  'R10M+ / Institutional',
  'Non-Cash Strategic IP & Infra',
];

const NEGOTIATION_MODES = [
  { id: 'draft-term-sheet', label: 'Send Draft Term Sheet' },
  { id: 'founding-call', label: 'Book Founding Negotiation Call' },
  { id: 'both', label: 'Both (Term Sheet + Call)' },
];

const MAX_ATTACHMENT_BYTES = 1.5 * 1024 * 1024;

interface JoinFormState {
  tierId: MembershipTierId | '';
  partnerBillingCycle: 'annual' | 'monthly-guide';
  foundingCouncilInterest: boolean;
  entityType: EntityProfileId;
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  company: string;
  presenceType: PresenceChannelType;
  presencePlatform: string;
  presenceValue: string;
  presenceLocation: string;
  operatingTenure: string;
  operatingSummary: string;
  proofItems: ProofVaultItem[];
  // Associate / Partner branch
  engagementType: string;
  aiReadiness: string;
  coProjectTopics: string[];
  serviceOfferPitch: string;
  coProjectGoal: string;
  motivation: string;
  // Steward (Investor) branch
  investorProfile: string;
  contributionMix: string[];
  termPillars: string[];
  commitmentBand: string;
  negotiationMode: string;
  proposedTerms: string;
}

const createInitialState = (initialTier: MembershipTierId | '' = ''): JoinFormState => ({
  tierId: initialTier,
  partnerBillingCycle: 'annual',
  foundingCouncilInterest: false,
  entityType: initialTier === 'steward-member' ? 'investor-fund' : 'smme',
  fullName: '',
  email: '',
  phone: '',
  jobTitle: '',
  company: '',
  presenceType: 'website',
  presencePlatform: 'Instagram',
  presenceValue: '',
  presenceLocation: '',
  operatingTenure: '',
  operatingSummary: '',
  proofItems: [],
  engagementType: '',
  aiReadiness: '',
  coProjectTopics: [],
  serviceOfferPitch: '',
  coProjectGoal: '',
  motivation: '',
  investorProfile: '',
  contributionMix: [],
  termPillars: [],
  commitmentBand: '',
  negotiationMode: 'both',
  proposedTerms: '',
});

const formatBytes = (bytes?: number) => {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export function JoinInstituteFlow({
  mode = 'modal',
  onClose,
  initialTier = '',
}: JoinInstituteFlowProps) {
  const inRouter = useInRouterContext();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<JoinFormState>(() => createInitialState(initialTier));
  const [expandedTierBenefits, setExpandedTierBenefits] = useState<Record<string, boolean>>({});
  const [activeProofDraftType, setActiveProofDraftType] = useState<ProofItemType>('live-work');
  const [proofPrimaryInput, setProofPrimaryInput] = useState('');
  const [proofSecondaryInput, setProofSecondaryInput] = useState('');
  const [proofFileDraft, setProofFileDraft] = useState<{
    name: string;
    size: number;
    dataUrl: string;
  } | null>(null);
  const [proofDraftError, setProofDraftError] = useState<string | null>(null);

  const [formError, setFormError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [summary, setSummary] = useState<WatchlistSubmissionSummary | null>(null);

  const selectedTier = useMemo(() => getMembershipTier(form.tierId), [form.tierId]);
  const isSteward = form.tierId === 'steward-member';
  const requiredProofCount = selectedTier?.minProofItems ?? 1;

  const stepLabels = useMemo(
    () => [
      { id: 1, label: 'Tier & Fees' },
      { id: 2, label: 'Entity & Presence' },
      { id: 3, label: 'Proof Vault' },
      { id: 4, label: isSteward ? 'Terms & Mandate' : 'Value Exchange' },
    ],
    [isSteward]
  );

  const selectTier = (tierId: MembershipTierId) => {
    setFormError(null);
    setForm((prev) => ({
      ...prev,
      tierId,
      entityType: tierId === 'steward-member' ? 'investor-fund' : prev.entityType === 'investor-fund' ? 'smme' : prev.entityType,
    }));
  };

  const toggleArrayValue = (key: 'coProjectTopics' | 'contributionMix' | 'termPillars', value: string) => {
    setFormError(null);
    setForm((prev) => {
      const current = prev[key];
      const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
      return { ...prev, [key]: next };
    });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setProofDraftError(null);
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_ATTACHMENT_BYTES) {
      setProofDraftError('Please select a file under 1.5 MB (PDF, PNG, or JPG).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProofFileDraft({
          name: file.name,
          size: file.size,
          dataUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProofItem = () => {
    setProofDraftError(null);
    const option = PROOF_TYPE_OPTIONS.find((item) => item.id === activeProofDraftType);
    if (!option) return;

    if (activeProofDraftType === 'file-upload') {
      if (!proofFileDraft) {
        setProofDraftError('Choose a PDF or image file first before adding it to your Proof Vault.');
        return;
      }
      const newItem: ProofVaultItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        type: 'file-upload',
        label: option.label,
        value: proofPrimaryInput.trim() || proofFileDraft.name,
        fileName: proofFileDraft.name,
        fileSize: proofFileDraft.size,
        fileDataUrl: proofFileDraft.dataUrl,
      };
      setForm((prev) => ({ ...prev, proofItems: [...prev.proofItems, newItem] }));
      setProofPrimaryInput('');
      setProofSecondaryInput('');
      setProofFileDraft(null);
      setFormError(null);
      return;
    }

    if (!proofPrimaryInput.trim()) {
      setProofDraftError(`Please enter your ${option.label.toLowerCase()} detail to add this proof.`);
      return;
    }

    const newItem: ProofVaultItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: activeProofDraftType,
      label: option.label,
      value: proofPrimaryInput.trim(),
      secondaryValue: proofSecondaryInput.trim() || undefined,
    };

    setForm((prev) => ({ ...prev, proofItems: [...prev.proofItems, newItem] }));
    setProofPrimaryInput('');
    setProofSecondaryInput('');
    setFormError(null);
  };

  const handleRemoveProofItem = (id: string) => {
    setForm((prev) => ({
      ...prev,
      proofItems: prev.proofItems.filter((item) => item.id !== id),
    }));
  };

  const validateStep = (targetStep = step): boolean => {
    if (targetStep === 1) {
      if (!form.tierId) {
        setFormError('Please complete the highlighted fields before continuing — select a Membership Tier card first.');
        return false;
      }
    }

    if (targetStep === 2) {
      const missingCore = !form.fullName.trim() || !form.email.trim() || !form.jobTitle.trim() || !form.company.trim();
      const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
      const missingPresence = !form.presenceValue.trim();

      if (missingCore || !hasValidEmail || missingPresence) {
        setFormError(
          !hasValidEmail && form.email.trim()
            ? 'Please provide a valid email address and complete the highlighted fields before continuing.'
            : 'Please complete the highlighted fields (identity, entity, and business presence) before continuing.'
        );
        return false;
      }
    }

    if (targetStep === 3) {
      if (!form.operatingTenure) {
        setFormError('Please select your operating history tenure and complete the highlighted fields before continuing.');
        return false;
      }
      if (form.proofItems.length < requiredProofCount) {
        setFormError(
          `Please attach at least ${requiredProofCount} verifiable Proof Vault ${requiredProofCount === 1 ? 'item' : 'items'} for ${selectedTier?.label ?? 'your tier'} before continuing.`
        );
        return false;
      }
    }

    if (targetStep === 4) {
      if (isSteward) {
        if (
          !form.investorProfile ||
          form.contributionMix.length === 0 ||
          form.termPillars.length === 0 ||
          !form.commitmentBand ||
          !form.proposedTerms.trim()
        ) {
          setFormError('Please complete the highlighted investor profile, term pillars, commitment band, and proposed terms.');
          return false;
        }
      } else {
        if (!form.engagementType || !form.aiReadiness || !form.serviceOfferPitch.trim()) {
          setFormError('Please complete the highlighted exchange channel, AI readiness card, and core offer pitch.');
          return false;
        }
      }
    }

    setFormError(null);
    return true;
  };

  const formatPresenceSummary = (): string => {
    if (form.presenceType === 'website') return form.presenceValue.trim();
    if (form.presenceType === 'social') return `${form.presencePlatform}: ${form.presenceValue.trim()}`;
    if (form.presenceType === 'whatsapp-google') {
      return form.presenceLocation.trim()
        ? `WhatsApp/Google: ${form.presenceValue.trim()} (${form.presenceLocation.trim()})`
        : `WhatsApp/Google: ${form.presenceValue.trim()}`;
    }
    return form.presenceLocation.trim()
      ? `Offline/CIPC (${form.presenceLocation.trim()}): ${form.presenceValue.trim()}`
      : `Offline/CIPC: ${form.presenceValue.trim()}`;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (step !== 4) return;
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setFormError(null);

    const proofSummaryText = form.proofItems
      .map((item) => `[${item.label}] ${item.value}${item.secondaryValue ? ` (${item.secondaryValue})` : ''}`)
      .join(' | ');

    const payload = {
      full_name: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      website: formatPresenceSummary(),
      job_title: form.jobTitle.trim(),
      company: form.company.trim(),
      experience: `${form.operatingTenure}${form.operatingSummary.trim() ? ` — ${form.operatingSummary.trim()}` : ''} | Proofs: ${proofSummaryText}`,
      service_interest: form.tierId || 'associate-member',
      engagement_type: isSteward ? `steward-negotiation:${form.investorProfile}` : form.engagementType,
      motivation: isSteward ? form.proposedTerms.trim() : form.motivation.trim() || form.serviceOfferPitch.trim(),
      goals: isSteward
        ? `Commitment: ${form.commitmentBand} | Pillars: ${form.termPillars.join(', ')} | Next step: ${form.negotiationMode}`
        : form.coProjectGoal.trim() || form.coProjectTopics.join(', '),
      ai_experience: isSteward
        ? `Contribution mix: ${form.contributionMix.join(', ')}`
        : form.aiReadiness,
      projects: isSteward ? form.proposedTerms.trim() : form.serviceOfferPitch.trim(),
      metadata: {
        source: mode === 'page' ? 'join-institute-page' : 'join-institute-modal',
        tier: {
          id: form.tierId,
          label: selectedTier?.label ?? '',
          annualFeeZar: selectedTier?.annualFeeZar ?? null,
          priceHeadline: selectedTier?.priceHeadline ?? '',
          partnerBillingCycle: form.tierId === 'partner-member' ? form.partnerBillingCycle : null,
          foundingCouncilInterest: form.tierId === 'partner-member' ? form.foundingCouncilInterest : false,
        },
        entityType: form.entityType,
        presence: {
          channel: form.presenceType,
          platform: form.presenceType === 'social' ? form.presencePlatform : undefined,
          value: form.presenceValue.trim(),
          location: form.presenceLocation.trim() || undefined,
        },
        operatingTenure: form.operatingTenure,
        operatingSummary: form.operatingSummary.trim() || undefined,
        proofVault: form.proofItems,
        exchangeProfile: !isSteward
          ? {
              channel: form.engagementType,
              aiReadiness: form.aiReadiness,
              coProjectTopics: form.coProjectTopics,
              serviceOfferPitch: form.serviceOfferPitch.trim(),
              coProjectGoal: form.coProjectGoal.trim(),
            }
          : undefined,
        stewardTerms: isSteward
          ? {
              investorProfile: form.investorProfile,
              contributionMix: form.contributionMix,
              termPillars: form.termPillars,
              commitmentBand: form.commitmentBand,
              negotiationMode: form.negotiationMode,
              proposedTerms: form.proposedTerms.trim(),
            }
          : undefined,
      },
    };

    try {
      const result = await submitWatchlistEntry(payload);
      setSummary(result.summary);
      setSubmitSuccess(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetWorkflow = () => {
    setForm(createInitialState(initialTier));
    setStep(1);
    setFormError(null);
    setSubmitError(null);
    setSubmitSuccess(false);
    setSummary(null);
  };

  if (submitSuccess) {
    return (
      <div className="join-success-state" data-testid="join-success-state">
        <div className="join-success-icon">
          <Check className="w-8 h-8 text-[#13d9d1]" />
        </div>
        <p className="join-eyebrow justify-center">Dossier Transmitted</p>
        <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2">
          {summary?.headline ?? 'Your membership dossier is queued.'}
        </h3>
        <p className="text-white/70 max-w-lg mx-auto mt-3 leading-relaxed">
          {summary?.nextSteps ??
            'Thanks for sharing verified signal. Our curation team will review your tier, presence, and Proof Vault shortly.'}
        </p>

        <div className="join-success-card">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
            <span className="text-xs uppercase tracking-[0.22em] text-[#13d9d1]">Membership Track</span>
            <span className="font-mono text-xs text-white/60">
              {summary?.submissionId ? `#${summary.submissionId}` : 'QUEUED'}
            </span>
          </div>
          <p className="text-lg font-semibold text-white">
            {summary?.serviceLabel ?? `${selectedTier?.label ?? 'Member'} · ${selectedTier?.priceHeadline ?? ''}`}
          </p>
          <div className="grid grid-cols-2 gap-3 mt-4 text-xs text-white/65">
            <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3">
              <span className="block uppercase tracking-wider text-white/40 mb-1">Presence</span>
              <strong className="text-white/90 font-medium break-all">{formatPresenceSummary()}</strong>
            </div>
            <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3">
              <span className="block uppercase tracking-wider text-white/40 mb-1">Proof Vault</span>
              <strong className="text-white/90 font-medium">{form.proofItems.length} verified item(s)</strong>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={() => {
              resetWorkflow();
              onClose?.();
            }}
            className="px-6 py-2.5 bg-[#13d9d1] text-[#03110f] font-bold text-xs uppercase tracking-wider hover:bg-[#5cece6] transition-colors"
          >
            {mode === 'modal' ? 'Done & Close' : 'Submit Another Dossier'}
          </button>
          {mode === 'page' ? (
            inRouter ? (
              <Link
                to="/emergence"
                className="px-6 py-2.5 border border-white/15 text-white/85 text-xs uppercase tracking-wider hover:border-[#13d9d1]/50 hover:text-white transition-colors"
              >
                Explore Emergence Studio
              </Link>
            ) : (
              <a
                href="/emergence"
                className="px-6 py-2.5 border border-white/15 text-white/85 text-xs uppercase tracking-wider hover:border-[#13d9d1]/50 hover:text-white transition-colors"
              >
                Explore Emergence Studio
              </a>
            )
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="join-flow" data-testid="join-institute-flow">
      <div className="application-modal__heading">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="application-modal__eyebrow !mb-0">
            <span className="h-2 w-2 rounded-full bg-[#13d9d1]" />
            Sainpse Institute · Membership Dossier
          </div>
          {mode === 'modal' ? (
            inRouter ? (
              <Link
                to="/join"
                onClick={onClose}
                className="text-[11px] font-mono uppercase tracking-wider text-[#13d9d1]/80 hover:text-[#13d9d1] underline underline-offset-4"
              >
                Open full /join page
              </Link>
            ) : (
              <a
                href="/join"
                onClick={onClose}
                className="text-[11px] font-mono uppercase tracking-wider text-[#13d9d1]/80 hover:text-[#13d9d1] underline underline-offset-4"
              >
                Open full /join page
              </a>
            )
          ) : inRouter ? (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-white/60 hover:text-[#13d9d1]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Portal
            </Link>
          ) : (
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-white/60 hover:text-[#13d9d1]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Portal
            </a>
          )}
        </div>

        <h2 id="application-title">Apply to the Sainpse Network</h2>
        <p>
          Choose your tier and annual structure, prove your SMME or investor footprint without needing a website, and attach verifiable proof of work.
        </p>

        <nav className="join-stepper" aria-label={`Application step ${step} of 4`}>
          {stepLabels.map((item) => {
            const isCompleted = item.id < step;
            const isCurrent = item.id === step;
            const canJump = item.id < step;
            return (
              <button
                key={item.id}
                type="button"
                disabled={!canJump}
                onClick={() => {
                  if (canJump) {
                    setFormError(null);
                    setStep(item.id);
                  }
                }}
                className={`join-stepper__item ${isCurrent ? 'is-active' : ''} ${isCompleted ? 'is-done' : ''}`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span className="join-stepper__num">
                  {isCompleted ? <Check className="w-3.5 h-3.5" /> : `0${item.id}`}
                </span>
                <span className="join-stepper__label">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="join-layout-grid">
        <form onSubmit={handleSubmit} noValidate className="min-w-0">
          {submitError && (
            <div role="alert" className="mb-4 p-4 bg-red-500/15 border border-red-500/40 text-red-200 text-sm">
              {submitError}
            </div>
          )}
          {formError && (
            <div role="alert" className="mb-4 p-4 bg-amber-500/10 border border-amber-400/40 text-amber-200 text-sm">
              {formError}
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.section
                key="step-1"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold text-white">01 · Select Membership Tier &amp; Annual Structure</h3>
                    <p className="text-sm text-white/60 mt-1">
                      Approval-first across every tier — zero upfront card checkout. Stewards negotiate bespoke investor terms.
                    </p>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 md:grid-cols-3 gap-4 ${
                    formError && !form.tierId ? 'ring-1 ring-amber-400/60 p-1' : ''
                  }`}
                  role="radiogroup"
                  aria-label="Membership tiers"
                >
                  {MEMBERSHIP_TIERS.map((tier) => {
                    const isSelected = form.tierId === tier.id;
                    const showAllBenefits = expandedTierBenefits[tier.id] ?? true;

                    return (
                      <div
                        key={tier.id}
                        data-testid={`tier-card-${tier.shortId}`}
                        onClick={() => selectTier(tier.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            selectTier(tier.id);
                          }
                        }}
                        role="radio"
                        aria-checked={isSelected}
                        tabIndex={0}
                        className={`join-tier-card ${isSelected ? 'is-selected' : ''}`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-[11px] uppercase tracking-widest text-[#13d9d1]">
                            {tier.number} · {tier.label}
                          </span>
                          <span
                            className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'bg-[#13d9d1] border-[#13d9d1] text-[#03110f]'
                                : 'border-white/20 text-transparent'
                            }`}
                          >
                            <Check className="w-3 h-3" />
                          </span>
                        </div>

                        <div className="mb-3">
                          <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-white/[0.06] border border-white/10 text-white/80 mb-2">
                            {tier.badge}
                          </span>
                          <div className="flex items-baseline gap-2">
                            <strong className="text-2xl font-black tracking-tight text-white">
                              {tier.priceHeadline}
                            </strong>
                          </div>
                          <p className="text-xs text-[#13d9d1]/90 mt-0.5">{tier.priceSubline}</p>
                        </div>

                        <p className="text-xs text-white/70 leading-relaxed mb-4">{tier.intent}</p>

                        <div className="border-t border-white/10 pt-3 space-y-2 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50">
                              Included Benefits
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setExpandedTierBenefits((prev) => ({
                                  ...prev,
                                  [tier.id]: !showAllBenefits,
                                }));
                              }}
                              className="text-[10px] font-mono text-[#13d9d1] hover:underline"
                            >
                              {showAllBenefits ? 'Compact' : 'Expand'}
                            </button>
                          </div>
                          <ul className="space-y-1.5">
                            {(showAllBenefits ? tier.benefits : tier.benefits.slice(0, 2)).map((benefit) => (
                              <li key={benefit} className="flex items-start gap-2 text-xs text-white/85">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#13d9d1] shrink-0 mt-0.5" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-white/55">
                          <strong className="text-white/80 block mb-0.5">Contribution:</strong>
                          {tier.contribution}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {selectedTier && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="join-subcard"
                    data-testid="tier-configuration-card"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#13d9d1]">
                          {selectedTier.label} Track Configured
                        </p>
                        <p className="text-sm text-white/80 mt-0.5">{selectedTier.billingNote}</p>
                      </div>
                      <span className="text-xs font-mono px-2.5 py-1 border border-[#13d9d1]/40 bg-[#13d9d1]/10 text-[#13d9d1]">
                        {selectedTier.proofRequirementLabel.split('(')[0].trim()}
                      </span>
                    </div>

                    {form.tierId === 'partner-member' && (
                      <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <span className="block text-[11px] font-mono uppercase tracking-wider text-white/60">
                            Billing Preference (post-approval)
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setForm((p) => ({ ...p, partnerBillingCycle: 'annual' }))}
                              className={`join-chip-btn ${form.partnerBillingCycle === 'annual' ? 'is-active' : ''}`}
                            >
                              Annual · R4,800/yr
                            </button>
                            <button
                              type="button"
                              onClick={() => setForm((p) => ({ ...p, partnerBillingCycle: 'monthly-guide' }))}
                              className={`join-chip-btn ${form.partnerBillingCycle === 'monthly-guide' ? 'is-active' : ''}`}
                            >
                              Split Guide · ~R400/mo
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setForm((p) => ({ ...p, foundingCouncilInterest: !p.foundingCouncilInterest }))
                          }
                          className={`join-toggle-card ${form.foundingCouncilInterest ? 'is-active' : ''}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <strong className="text-xs text-white">Founding Council Track</strong>
                            <span
                              className={`w-4 h-4 rounded border flex items-center justify-center ${
                                form.foundingCouncilInterest
                                  ? 'bg-[#13d9d1] border-[#13d9d1] text-[#03110f]'
                                  : 'border-white/25'
                              }`}
                            >
                              {form.foundingCouncilInterest ? <Check className="w-3 h-3" /> : null}
                            </span>
                          </div>
                          <span className="text-[11px] text-white/60 mt-1 block text-left">
                            Opt in to be considered for governance &amp; co-project leadership seats.
                          </span>
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.section>
            )}

            {step === 2 && (
              <motion.section
                key="step-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xl font-semibold text-white">02 · Operator &amp; SMME Presence</h3>
                  <p className="text-sm text-white/60 mt-1">
                    Tell us who you are and how your business actually operates. No website? Pick a social, WhatsApp, or offline CIPC channel.
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2.5">
                    Entity Profile
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ENTITY_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const active = form.entityType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, entityType: opt.id }))}
                          className={`join-select-card ${active ? 'is-active' : ''}`}
                        >
                          <Icon className="w-4 h-4 text-[#13d9d1] shrink-0 mt-0.5" />
                          <div className="text-left">
                            <strong className="block text-sm text-white">{opt.label}</strong>
                            <span className="block text-xs text-white/60 mt-0.5">{opt.note}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="join-fullName" className="block text-xs font-medium mb-1.5 text-white/80">
                      Full Name *
                    </label>
                    <input
                      id="join-fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="e.g. Thabo Mokoena"
                      className="join-input"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="join-email" className="block text-xs font-medium mb-1.5 text-white/80">
                      Work or Primary Email *
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="you@business.co.za"
                      className="join-input"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="join-phone" className="block text-xs font-medium mb-1.5 text-white/80">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="join-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+27 82 000 0000"
                      className="join-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="join-jobTitle" className="block text-xs font-medium mb-1.5 text-white/80">
                      Your Role *
                    </label>
                    <input
                      id="join-jobTitle"
                      type="text"
                      value={form.jobTitle}
                      onChange={(e) => setForm((p) => ({ ...p, jobTitle: e.target.value }))}
                      placeholder={isSteward ? 'e.g. Managing Partner / Angel Investor' : 'e.g. Founder / Operations Lead'}
                      className="join-input"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="join-company" className="block text-xs font-medium mb-1.5 text-white/80">
                    Registered or Trading Business / Fund Name *
                  </label>
                  <input
                    id="join-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                    placeholder={isSteward ? 'e.g. Horizon Seed Capital (Pty) Ltd' : 'e.g. Kasi ColdChain Trading'}
                    className="join-input"
                    required
                  />
                </div>

                <div className="join-subcard space-y-4">
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-wider text-[#13d9d1]">
                      Business Presence Channel * (No website required)
                    </span>
                    <p className="text-xs text-white/60 mt-1">
                      Select how customers, partners, or founders can verify your real-world footprint.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PRESENCE_OPTIONS.map((channel) => {
                      const Icon = channel.icon;
                      const active = form.presenceType === channel.id;
                      return (
                        <button
                          key={channel.id}
                          type="button"
                          data-testid={`presence-option-${channel.id}`}
                          onClick={() =>
                            setForm((p) => ({ ...p, presenceType: channel.id, presenceValue: '' }))
                          }
                          className={`join-select-card ${active ? 'is-active' : ''}`}
                        >
                          <Icon className="w-4 h-4 text-[#13d9d1] shrink-0 mt-0.5" />
                          <div className="text-left">
                            <strong className="block text-xs text-white">{channel.label}</strong>
                            <span className="block text-[11px] text-white/55 mt-0.5">{channel.hint}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {form.presenceType === 'social' && (
                    <div className="flex flex-wrap gap-2">
                      {SOCIAL_PLATFORMS.map((platform) => (
                        <button
                          key={platform}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, presencePlatform: platform }))}
                          className={`join-chip-btn ${form.presencePlatform === platform ? 'is-active' : ''}`}
                        >
                          {platform}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className={form.presenceType === 'website' || form.presenceType === 'social' ? 'sm:col-span-2' : ''}>
                      <label htmlFor="join-presenceValue" className="block text-xs font-medium mb-1.5 text-white/80">
                        {form.presenceType === 'website' && 'Website URL *'}
                        {form.presenceType === 'social' && `${form.presencePlatform} Handle or Page Link *`}
                        {form.presenceType === 'whatsapp-google' && 'WhatsApp Business Number or Google Profile Name *'}
                        {form.presenceType === 'offline-cipc' && 'CIPC Registration or Trade Description *'}
                      </label>
                      <input
                        id="join-presenceValue"
                        data-testid="presence-value-input"
                        type="text"
                        value={form.presenceValue}
                        onChange={(e) => setForm((p) => ({ ...p, presenceValue: e.target.value }))}
                        placeholder={
                          form.presenceType === 'website'
                            ? 'https://yourcompany.co.za'
                            : form.presenceType === 'social'
                              ? `@yourbusiness or link to ${form.presencePlatform} page`
                              : form.presenceType === 'whatsapp-google'
                                ? '+27 82... or "Apex Electrical Services (Google Maps)"'
                                : 'e.g. CIPC 2020/445566/07 — Regional grain & logistics operator'
                        }
                        className="join-input"
                        required
                      />
                    </div>

                    {(form.presenceType === 'whatsapp-google' || form.presenceType === 'offline-cipc') && (
                      <div>
                        <label htmlFor="join-presenceLocation" className="block text-xs font-medium mb-1.5 text-white/80">
                          City / Province / Trade Area
                        </label>
                        <input
                          id="join-presenceLocation"
                          type="text"
                          value={form.presenceLocation}
                          onChange={(e) => setForm((p) => ({ ...p, presenceLocation: e.target.value }))}
                          placeholder="e.g. Johannesburg, Gauteng"
                          className="join-input"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </motion.section>
            )}

            {step === 3 && (
              <motion.section
                key="step-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xl font-semibold text-white">03 · Proof Vault &amp; Operating History</h3>
                  <p className="text-sm text-white/60 mt-1">
                    Claims need evidence. Select your operating tenure and attach real Proof Cards (links, CIPC registration, client referees, or documents).
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2.5">
                    Operating Tenure *
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {OPERATING_TENURES.map((tenure) => (
                      <button
                        key={tenure.id}
                        type="button"
                        data-testid={`tenure-card-${tenure.id}`}
                        onClick={() => setForm((p) => ({ ...p, operatingTenure: tenure.label }))}
                        className={`join-select-card flex-col !items-start ${
                          form.operatingTenure === tenure.label ? 'is-active' : ''
                        }`}
                      >
                        <strong className="text-sm text-white">{tenure.label}</strong>
                        <span className="text-[11px] text-white/55">{tenure.note}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="join-subcard space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="block text-xs font-mono uppercase tracking-wider text-[#13d9d1]">
                        Proof Vault ({form.proofItems.length} / {requiredProofCount} minimum for {selectedTier?.label ?? 'Tier'})
                      </span>
                      <p className="text-xs text-white/60 mt-0.5">
                        {selectedTier?.proofRequirementLabel}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-mono px-2.5 py-1 border ${
                        form.proofItems.length >= requiredProofCount
                          ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                          : 'border-amber-400/40 bg-amber-500/10 text-amber-200'
                      }`}
                    >
                      {form.proofItems.length >= requiredProofCount ? 'Requirement Met' : 'Add Proof Card'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {PROOF_TYPE_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const active = activeProofDraftType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          data-testid={`proof-type-${opt.id}`}
                          onClick={() => {
                            setActiveProofDraftType(opt.id);
                            setProofDraftError(null);
                          }}
                          className={`join-select-card !p-3 ${active ? 'is-active' : ''}`}
                        >
                          <Icon className="w-4 h-4 text-[#13d9d1] shrink-0 mt-0.5" />
                          <div className="text-left">
                            <strong className="block text-xs text-white leading-snug">{opt.label}</strong>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {(() => {
                    const activeOpt =
                      PROOF_TYPE_OPTIONS.find((item) => item.id === activeProofDraftType) ?? PROOF_TYPE_OPTIONS[0];
                    return (
                      <div className="rounded-lg border border-white/10 bg-black/30 p-4 space-y-3">
                        <p className="text-xs text-white/70">{activeOpt.hint}</p>

                        {activeOpt.id === 'file-upload' ? (
                          <div className="space-y-3">
                            <label className="flex flex-col items-center justify-center border border-dashed border-[#13d9d1]/40 bg-[#13d9d1]/5 p-4 cursor-pointer hover:bg-[#13d9d1]/10 transition-colors">
                              <FileUp className="w-5 h-5 text-[#13d9d1] mb-1.5" />
                              <span className="text-xs font-medium text-white">
                                {proofFileDraft
                                  ? `${proofFileDraft.name} (${formatBytes(proofFileDraft.size)})`
                                  : 'Choose PDF, PNG, or JPG (max 1.5 MB)'}
                              </span>
                              <input
                                type="file"
                                accept=".pdf,image/*"
                                onChange={handleFileChange}
                                className="sr-only"
                              />
                            </label>
                            <input
                              type="text"
                              value={proofPrimaryInput}
                              onChange={(e) => setProofPrimaryInput(e.target.value)}
                              placeholder={activeOpt.placeholderPrimary}
                              className="join-input"
                            />
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              type="text"
                              data-testid="proof-primary-input"
                              value={proofPrimaryInput}
                              onChange={(e) => setProofPrimaryInput(e.target.value)}
                              placeholder={activeOpt.placeholderPrimary}
                              className="join-input"
                            />
                            {activeOpt.placeholderSecondary && (
                              <input
                                type="text"
                                data-testid="proof-secondary-input"
                                value={proofSecondaryInput}
                                onChange={(e) => setProofSecondaryInput(e.target.value)}
                                placeholder={activeOpt.placeholderSecondary}
                                className="join-input"
                              />
                            )}
                          </div>
                        )}

                        {proofDraftError && <p className="text-xs text-amber-300">{proofDraftError}</p>}

                        <div className="flex justify-end">
                          <button
                            type="button"
                            data-testid="add-proof-btn"
                            onClick={handleAddProofItem}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#13d9d1]/15 border border-[#13d9d1]/50 text-[#13d9d1] text-xs font-bold uppercase tracking-wider hover:bg-[#13d9d1] hover:text-[#03110f] transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add to Proof Vault
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {form.proofItems.length > 0 && (
                    <div className="space-y-2" data-testid="proof-vault-list">
                      {form.proofItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-start justify-between gap-3 border border-white/10 bg-white/[0.03] p-3"
                        >
                          <div className="min-w-0">
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#13d9d1]">
                              <FileCheck2 className="w-3 h-3" /> {item.label}
                            </span>
                            <p className="text-sm text-white font-medium break-all mt-0.5">{item.value}</p>
                            {item.secondaryValue && (
                              <p className="text-xs text-white/60 mt-0.5">{item.secondaryValue}</p>
                            )}
                            {item.fileName && (
                              <p className="text-[11px] font-mono text-white/50 mt-0.5">
                                Attached: {item.fileName} ({formatBytes(item.fileSize)})
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveProofItem(item.id)}
                            aria-label={`Remove ${item.label}`}
                            className="p-1.5 text-white/50 hover:text-red-400 transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="join-operatingSummary" className="block text-xs font-medium mb-1.5 text-white/80">
                    Brief Operating Context (Optional)
                  </label>
                  <input
                    id="join-operatingSummary"
                    type="text"
                    value={form.operatingSummary}
                    onChange={(e) => setForm((p) => ({ ...p, operatingSummary: e.target.value }))}
                    placeholder="e.g. 6-person logistics firm serving Limpopo & Gauteng retail hubs"
                    className="join-input"
                  />
                </div>
              </motion.section>
            )}

            {step === 4 && !isSteward && (
              <motion.section
                key="step-4-member"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xl font-semibold text-white">04 · Reciprocal Value Exchange &amp; Co-Project Fit</h3>
                  <p className="text-sm text-white/60 mt-1">
                    Define how your {selectedTier?.label ?? 'organization'} participates in the Sainpse ecosystem and what you want to build together.
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2.5">
                    Primary Value Exchange Channel *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {EXCHANGE_CHANNELS.map((channel) => {
                      const Icon = channel.icon;
                      const active = form.engagementType === channel.id;
                      return (
                        <button
                          key={channel.id}
                          type="button"
                          data-testid={`exchange-card-${channel.id}`}
                          onClick={() => setForm((p) => ({ ...p, engagementType: channel.id }))}
                          className={`join-select-card ${active ? 'is-active' : ''}`}
                        >
                          <Icon className="w-4 h-4 text-[#13d9d1] shrink-0 mt-0.5" />
                          <div className="text-left">
                            <strong className="block text-sm text-white">{channel.label}</strong>
                            <span className="block text-xs text-white/60 mt-0.5">{channel.note}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2.5">
                    AI &amp; Augmentation Readiness *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {AI_READINESS_LEVELS.map((level) => {
                      const active = form.aiReadiness === level.id;
                      return (
                        <button
                          key={level.id}
                          type="button"
                          data-testid={`ai-readiness-${level.id.toLowerCase()}`}
                          onClick={() => setForm((p) => ({ ...p, aiReadiness: level.id }))}
                          className={`join-select-card flex-col !items-start ${active ? 'is-active' : ''}`}
                        >
                          <strong className="text-sm text-white">{level.label}</strong>
                          <span className="text-xs text-white/60 mt-0.5 text-left">{level.note}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                    12-Week Co-Project Focus Areas
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CO_PROJECT_TOPICS.map((topic) => {
                      const active = form.coProjectTopics.includes(topic);
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => toggleArrayValue('coProjectTopics', topic)}
                          className={`join-chip-btn ${active ? 'is-active' : ''}`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="join-serviceOfferPitch" className="block text-xs font-medium mb-1.5 text-white/80">
                    Core Service, Capability, or Member Discount You Contribute *
                  </label>
                  <textarea
                    id="join-serviceOfferPitch"
                    data-testid="service-offer-pitch"
                    value={form.serviceOfferPitch}
                    onChange={(e) => setForm((p) => ({ ...p, serviceOfferPitch: e.target.value }))}
                    placeholder="Describe the real service or capability you bring to members (e.g. 25% discount on bookkeeping/cloud audits, or leading a 12-week supply-chain pilot)..."
                    className="join-input min-h-[100px]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="join-coProjectGoal" className="block text-xs font-medium mb-1.5 text-white/80">
                      12-Week Co-Project Idea (Optional)
                    </label>
                    <textarea
                      id="join-coProjectGoal"
                      value={form.coProjectGoal}
                      onChange={(e) => setForm((p) => ({ ...p, coProjectGoal: e.target.value }))}
                      placeholder="What specific problem would you tackle with another member?"
                      className="join-input min-h-[84px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="join-motivation" className="block text-xs font-medium mb-1.5 text-white/80">
                      Why Sainpse? (Optional)
                    </label>
                    <textarea
                      id="join-motivation"
                      value={form.motivation}
                      onChange={(e) => setForm((p) => ({ ...p, motivation: e.target.value }))}
                      placeholder="What makes this alliance strategic for your business?"
                      className="join-input min-h-[84px]"
                    />
                  </div>
                </div>
              </motion.section>
            )}

            {step === 4 && isSteward && (
              <motion.section
                key="step-4-steward"
                data-testid="steward-negotiation-branch"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="join-subcard !border-[#13d9d1]/35">
                  <div className="flex items-start gap-3">
                    <Scale className="w-5 h-5 text-[#13d9d1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xl font-semibold text-white">04 · Steward Mandate &amp; Terms Negotiation</h3>
                      <p className="text-sm text-white/70 mt-1">
                        Steward carries <strong className="text-white">R0 upfront membership fee</strong> because it is structured for investors and strategic partners. Configure your preferred deal structure below to initiate term-sheet negotiation.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2.5">
                    Investor / Capital Profile *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {INVESTOR_PROFILES.map((profile) => {
                      const active = form.investorProfile === profile.id;
                      return (
                        <button
                          key={profile.id}
                          type="button"
                          data-testid={`investor-profile-${profile.id}`}
                          onClick={() => setForm((p) => ({ ...p, investorProfile: profile.id }))}
                          className={`join-select-card flex-col !items-start ${active ? 'is-active' : ''}`}
                        >
                          <strong className="text-sm text-white">{profile.label}</strong>
                          <span className="text-xs text-white/60 mt-0.5 text-left">{profile.note}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                    Contribution Mix * (Select all that apply)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {STEWARD_CONTRIBUTION_MIX.map((item) => {
                      const active = form.contributionMix.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleArrayValue('contributionMix', item)}
                          className={`join-chip-btn ${active ? 'is-active' : ''}`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2.5">
                    Preferred Term Structures to Negotiate * (Select 1+)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {STEWARD_TERM_PILLARS.map((pillar) => {
                      const active = form.termPillars.includes(pillar.id);
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          data-testid={`term-pillar-${pillar.id}`}
                          onClick={() => toggleArrayValue('termPillars', pillar.id)}
                          className={`join-select-card flex-col !items-start ${active ? 'is-active' : ''}`}
                        >
                          <div className="flex items-center justify-between w-full gap-2">
                            <strong className="text-sm text-white">{pillar.label}</strong>
                            {active ? <Check className="w-3.5 h-3.5 text-[#13d9d1]" /> : null}
                          </div>
                          <span className="text-xs text-white/60 mt-0.5 text-left">{pillar.note}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                    Indicative Commitment / Resource Band *
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {COMMITMENT_BANDS.map((band) => (
                      <button
                        key={band}
                        type="button"
                        data-testid={`commitment-band-${band}`}
                        onClick={() => setForm((p) => ({ ...p, commitmentBand: band }))}
                        className={`join-chip-btn ${form.commitmentBand === band ? 'is-active' : ''}`}
                      >
                        {band}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                    Preferred Negotiation Next Step
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {NEGOTIATION_MODES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, negotiationMode: item.id }))}
                        className={`join-chip-btn justify-center ${form.negotiationMode === item.id ? 'is-active' : ''}`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="join-proposedTerms" className="block text-xs font-medium mb-1.5 text-white/80">
                    Proposed Terms, Mandate &amp; Conditions *
                  </label>
                  <textarea
                    id="join-proposedTerms"
                    data-testid="steward-proposed-terms"
                    value={form.proposedTerms}
                    onChange={(e) => setForm((p) => ({ ...p, proposedTerms: e.target.value }))}
                    placeholder="Outline your investment horizon, target IP/equity/revenue-share expectations, milestone conditions, or specific terms for our founding call..."
                    className="join-input min-h-[110px]"
                    required
                  />
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between gap-3 mt-8 pt-5 border-t border-white/10">
            {step > 1 ? (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  setFormError(null);
                  setStep((s) => s - 1);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/15 text-white/85 text-xs font-bold uppercase tracking-wider hover:bg-white/5 transition-colors disabled:opacity-50"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous
              </button>
            ) : (
              <span className="text-xs font-mono text-white/45">Step {step} of 4</span>
            )}

            {step < 4 ? (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  if (validateStep(step)) {
                    setStep((s) => s + 1);
                  }
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#13d9d1] text-[#03110f] text-xs font-bold uppercase tracking-wider hover:bg-[#5cece6] transition-colors ml-auto disabled:opacity-50"
              >
                Continue <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                data-testid="submit-dossier-btn"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#13d9d1] text-[#03110f] text-xs font-bold uppercase tracking-wider hover:bg-[#5cece6] transition-colors ml-auto disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Transmitting dossier...
                  </>
                ) : isSteward ? (
                  <>
                    Submit Negotiation Brief <ArrowRight className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    Send Dossier <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>

        {/* Live Membership Dossier Sidebar */}
        <aside className="join-dossier-rail" aria-label="Live membership dossier summary">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#13d9d1]">
              Live Dossier
            </span>
            <Compass className="w-4 h-4 text-[#13d9d1]" />
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <span className="text-white/45 uppercase tracking-wider text-[10px] block">Selected Tier</span>
              <div className="flex items-baseline justify-between gap-2 mt-1">
                <strong className="text-base text-white">
                  {selectedTier ? `${selectedTier.label} Member` : 'Not selected yet'}
                </strong>
                <span className="font-mono text-[#13d9d1] font-bold">
                  {selectedTier ? selectedTier.priceHeadline : '—'}
                </span>
              </div>
              {selectedTier && (
                <p className="text-white/60 mt-1 text-[11px]">{selectedTier.priceSubline}</p>
              )}
            </div>

            <div className="border-t border-white/10 pt-3">
              <span className="text-white/45 uppercase tracking-wider text-[10px] block">Billing &amp; Gate Rule</span>
              <p className="text-white/80 mt-1 leading-relaxed">
                {selectedTier
                  ? selectedTier.id === 'associate-member'
                    ? 'Free upon approval. Member ID unlocked after verification.'
                    : selectedTier.id === 'partner-member'
                      ? 'R4,800/yr invoiced only after dossier & Proof Vault approval.'
                      : 'R0 upfront. Term sheet & negotiation call scheduled directly.'
                  : 'Select a tier card to preview fee rules and unlocked benefits.'}
              </p>
            </div>

            <div className="border-t border-white/10 pt-3">
              <span className="text-white/45 uppercase tracking-wider text-[10px] block">SMME / Entity Presence</span>
              <p className="text-white/85 mt-1 break-all">
                {form.presenceValue.trim()
                  ? formatPresenceSummary()
                  : `${PRESENCE_OPTIONS.find((o) => o.id === form.presenceType)?.label ?? 'Website'} (awaiting input)`}
              </p>
            </div>

            <div className="border-t border-white/10 pt-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-white/45 uppercase tracking-wider text-[10px]">Proof Vault</span>
                <span className="font-mono text-[11px] text-[#13d9d1]">
                  {form.proofItems.length} / {requiredProofCount}
                </span>
              </div>
              <div className="h-1.5 bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#13d9d1] transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (form.proofItems.length / Math.max(1, requiredProofCount)) * 100)}%`,
                  }}
                />
              </div>
              {form.proofItems.length > 0 && (
                <ul className="mt-2 space-y-1 text-[11px] text-white/70">
                  {form.proofItems.slice(0, 3).map((item) => (
                    <li key={item.id} className="truncate">
                      • {item.label}: {item.value}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {isSteward ? (
              <div className="border-t border-white/10 pt-3">
                <span className="text-white/45 uppercase tracking-wider text-[10px] block">
                  Negotiation Posture
                </span>
                <p className="text-white/80 mt-1">
                  {form.commitmentBand || 'Commitment band pending'}
                </p>
                {form.termPillars.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {form.termPillars.map((p) => (
                      <span key={p} className="px-1.5 py-0.5 bg-[#13d9d1]/15 text-[#13d9d1] text-[10px] font-mono">
                        {p}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ) : form.engagementType ? (
              <div className="border-t border-white/10 pt-3">
                <span className="text-white/45 uppercase tracking-wider text-[10px] block">Exchange Track</span>
                <p className="text-white/85 mt-1">
                  {EXCHANGE_CHANNELS.find((c) => c.id === form.engagementType)?.label}
                </p>
                {form.aiReadiness && (
                  <p className="text-white/60 mt-0.5">AI Readiness: {form.aiReadiness}</p>
                )}
              </div>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default JoinInstituteFlow;
