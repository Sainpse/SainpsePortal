export const INSTITUTE_APPLICATIONS_OPEN = false;

export type MembershipTierId = 'associate-member' | 'partner-member' | 'steward-member';

export interface MembershipTierSpec {
  id: MembershipTierId;
  shortId: 'associate' | 'partner' | 'steward';
  number: string;
  label: string;
  signal: string;
  badge: string;
  annualFeeZar: number | null;
  priceHeadline: string;
  priceSubline: string;
  billingNote: string;
  intent: string;
  benefits: string[];
  contribution: string;
  proofRequirementLabel: string;
  minProofItems: number;
}

export const MEMBERSHIP_TIERS: MembershipTierSpec[] = [
  {
    id: 'associate-member',
    shortId: 'associate',
    number: '01',
    label: 'Associate',
    signal: 'Enter the network',
    badge: 'Free · Subject to approval',
    annualFeeZar: 0,
    priceHeadline: 'R0 / yr',
    priceSubline: 'Free upon approval',
    billingNote: 'No upfront fee. Approval-gated for active SMMEs & solo operators.',
    intent: 'Contribute a real operating service and immediately participate in reciprocal value.',
    benefits: [
      'Verified Member ID gate access (Institute, Exchange & Field Lab)',
      'General-release Exchange tools & workflows',
      'Field Lab & Education library access',
      'Member-to-member service discounts',
    ],
    contribution: 'Offer a core operating service at member discount and join 1 co-project each year.',
    proofRequirementLabel: 'Minimum 1 practical SMME proof (storefront, social/WhatsApp, CIPC reg, reference, or work sample)',
    minProofItems: 1,
  },
  {
    id: 'partner-member',
    shortId: 'partner',
    number: '02',
    label: 'Partner',
    signal: 'Build the network',
    badge: 'Operating Firms · Founding Track',
    annualFeeZar: 4800,
    priceHeadline: 'R4,800 / yr',
    priceSubline: '≈ R400 / mo · invoiced after approval',
    billingNote: 'Invoiced annually only once your Proof Vault & dossier are approved.',
    intent: 'Lead working groups, mentor operators, and earn a formal strategic voice.',
    benefits: [
      'Everything in Associate membership',
      'Priority beta tools & early API drops',
      'Live Research Lab sprint previews',
      'Co-project leadership & Micro-grant eligibility',
      'Founding Council candidate consideration',
    ],
    contribution: 'Lead a co-project, contribute research insight, and verify operating history.',
    proofRequirementLabel: 'Minimum 2 verifiable proofs (case studies, GitHub/live work, CIPC reg, or client references)',
    minProofItems: 2,
  },
  {
    id: 'steward-member',
    shortId: 'steward',
    number: '03',
    label: 'Steward',
    signal: 'Shape the architecture',
    badge: 'Investors · Negotiated Terms',
    annualFeeZar: null,
    priceHeadline: 'R0 upfront',
    priceSubline: 'Terms negotiated · Investor & Capital track',
    billingNote: 'No membership fee. Designed for investors & strategic capital structuring custom terms.',
    intent: 'Commit strategic capital, IP, or infrastructure and co-own long-term upside.',
    benefits: [
      'Everything in Partner membership',
      'Custom term-sheet negotiation (equity, SAFE, or revenue share)',
      'IP & commercial revenue-share rights',
      'Equity-pool & co-venture formation access',
      'Leadership advisory & governance seat',
    ],
    contribution: 'Commit capital, proprietary data/IP, distribution, or strategic leverage.',
    proofRequirementLabel: 'Minimum 1 mandate or track-record signal (fund/portfolio link, CIPC entity, or investment memo)',
    minProofItems: 1,
  },
];

export const getMembershipTier = (id: string | undefined | null): MembershipTierSpec | undefined =>
  MEMBERSHIP_TIERS.find((tier) => tier.id === id || tier.shortId === id);
