export type ServiceId = 'development' | 'consulting' | 'data-science';

export interface EmergenceOption {
  id: string;
  label: string;
  description?: string;
}

export interface ServicePillar {
  id: ServiceId;
  label: string;
  eyebrow: string;
  description: string;
  solutions: EmergenceOption[];
  outcomes: EmergenceOption[];
}

export interface QuoteDraft {
  service: ServiceId | '';
  solution: string;
  outcomes: string[];
  name: string;
  company: string;
  website: string;
  timing: string;
  stage: string;
  context: string;
}

export const EMPTY_QUOTE_DRAFT: QuoteDraft = {
  service: '',
  solution: '',
  outcomes: [],
  name: '',
  company: '',
  website: '',
  timing: '',
  stage: '',
  context: '',
};

export const servicePillars: ServicePillar[] = [
  {
    id: 'development',
    label: 'Development',
    eyebrow: 'Build reliable software',
    description: 'Custom web platforms, mobile apps, and system upgrades built around how your people and customers actually work.',
    solutions: [
      { id: 'website-web-app', label: 'Website or web app', description: 'High-converting sites and operational web platforms' },
      { id: 'mobile-app', label: 'Mobile app', description: 'Purpose-built iOS and Android experiences' },
      { id: 'desktop-app', label: 'Desktop app', description: 'Reliable software for Windows, macOS, or Linux' },
      { id: 'legacy-modernization', label: 'Legacy modernization', description: 'Renew ageing systems without losing business continuity' },
    ],
    outcomes: [
      { id: 'launch-product', label: 'Launch a digital product' },
      { id: 'modernize-system', label: 'Modernize a legacy system' },
      { id: 'automate-workflow', label: 'Automate a workflow' },
      { id: 'integrate-systems', label: 'Integrate systems or APIs' },
      { id: 'customer-experience', label: 'Improve customer experience' },
      { id: 'reliability-security', label: 'Improve reliability or security' },
    ],
  },
  {
    id: 'consulting',
    label: 'Consulting',
    eyebrow: 'Clear technology direction',
    description: 'Practical, senior guidance to help you choose the right technology, streamline workflows, and avoid costly mistakes.',
    solutions: [
      { id: 'technology-strategy', label: 'Technology strategy', description: 'Define a useful, investable technology roadmap' },
      { id: 'digital-transformation', label: 'Digital transformation', description: 'Modernize how the business creates and delivers value' },
      { id: 'process-optimization', label: 'Process optimization', description: 'Remove friction from critical operating workflows' },
      { id: 'innovation-workshop', label: 'Innovation workshop', description: 'Align a team around opportunities worth testing' },
    ],
    outcomes: [
      { id: 'technical-debt', label: 'Technical debt' },
      { id: 'scalability', label: 'Scalability issues' },
      { id: 'system-integration', label: 'System integration' },
      { id: 'process-automation', label: 'Process automation' },
      { id: 'security', label: 'Security concerns' },
      { id: 'talent-gap', label: 'Technology talent gap' },
      { id: 'data-management', label: 'Data management' },
      { id: 'cloud-migration', label: 'Cloud migration' },
    ],
  },
  {
    id: 'data-science',
    label: 'Data Science',
    eyebrow: 'Turn data into decisions',
    description: 'Clear dashboards, forecasting, and practical AI tools that help your team spot opportunities and save time.',
    solutions: [
      { id: 'predictive-analytics', label: 'Predictive analytics', description: 'Forecast trends, demand, risk, and likely outcomes' },
      { id: 'machine-learning', label: 'Machine learning', description: 'Build intelligent automation and decision models' },
      { id: 'data-visualization', label: 'Data visualization', description: 'Create dashboards people can understand and use' },
      { id: 'business-intelligence', label: 'Business intelligence', description: 'Connect operating metrics to strategic decisions' },
    ],
    outcomes: [
      { id: 'increase-revenue', label: 'Increase revenue' },
      { id: 'reduce-costs', label: 'Reduce costs' },
      { id: 'improve-efficiency', label: 'Improve efficiency' },
      { id: 'reduce-churn', label: 'Reduce churn' },
      { id: 'personalization', label: 'Personalization' },
      { id: 'fraud-detection', label: 'Fraud detection' },
      { id: 'inventory-optimization', label: 'Inventory optimization' },
      { id: 'better-insights', label: 'Better insights' },
    ],
  },
];

export const timingOptions: EmergenceOption[] = [
  { id: 'as-soon-as-possible', label: 'As soon as possible' },
  { id: 'one-to-three-months', label: 'Within 1–3 months' },
  { id: 'three-to-six-months', label: 'Within 3–6 months' },
  { id: 'exploring', label: 'Exploring the opportunity' },
];

export const stageOptions: EmergenceOption[] = [
  { id: 'idea', label: 'Idea or early concept' },
  { id: 'defined', label: 'Requirements are partly defined' },
  { id: 'existing', label: 'Existing product or system' },
  { id: 'recovery', label: 'A stalled project needs recovery' },
];

export function getService(serviceId: QuoteDraft['service']) {
  return servicePillars.find((service) => service.id === serviceId);
}

export function getOptionLabel(options: EmergenceOption[], optionId: string) {
  return options.find((option) => option.id === optionId)?.label ?? optionId;
}

export function normalizeWhatsAppNumber(value: string) {
  return value.replace(/\D/g, '');
}

export function isValidWhatsAppNumber(value: string) {
  const normalized = normalizeWhatsAppNumber(value);
  return /^27\d{9}$/.test(normalized);
}

export function buildWhatsAppMessage(draft: QuoteDraft) {
  const service = getService(draft.service);
  const solution = getOptionLabel(service?.solutions ?? [], draft.solution);
  const outcomes = draft.outcomes.map((id) => getOptionLabel(service?.outcomes ?? [], id));
  const timing = getOptionLabel(timingOptions, draft.timing);
  const stage = getOptionLabel(stageOptions, draft.stage);

  return [
    'Hello Sainpse Emergence — I would like to discuss a project.',
    '',
    `Name: ${draft.name}`,
    `Company: ${draft.company}`,
    draft.website ? `Website: ${draft.website}` : null,
    `Service: ${service?.label ?? draft.service}`,
    `Solution: ${solution}`,
    `${service?.id === 'consulting' ? 'Challenges' : 'Goals'}: ${outcomes.join(', ')}`,
    `Project stage: ${stage}`,
    `Timing: ${timing}`,
    draft.context ? `Context: ${draft.context}` : null,
    '',
    'Source: sainpse.co.za/emergence',
  ].filter((line): line is string => line !== null).join('\n');
}

export function buildWhatsAppUrl(number: string, draft: QuoteDraft) {
  const normalized = normalizeWhatsAppNumber(number);
  if (!isValidWhatsAppNumber(normalized)) return null;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(buildWhatsAppMessage(draft))}`;
}

// ============================================================================
// Milestone 3: Interactive Commercialization Tooling Suite Types & Constants
// ============================================================================

// --- Feature 1: Service Configurator ---
export type ConfiguratorModuleId =
  | 'ip-incubation'
  | 'rapid-prototyping'
  | 'venture-scaling'
  | 'regulatory-clearance'
  | 'go-to-market';

export interface CommercialModule {
  id: ConfiguratorModuleId;
  label: string;
  eyebrow: string;
  telemetryBadge: string;
  description: string;
  deliverables: string[];
  squad: string;
  timeline: string;
  categoryPill: string;
  iconName: 'BrainCircuit' | 'Zap' | 'TrendingUp' | 'ShieldCheck' | 'Target';
}

export const COMMERCIAL_MODULES: CommercialModule[] = [
  {
    id: 'ip-incubation',
    label: 'Custom AI & Smart Automation',
    eyebrow: 'Practical AI for Your Business',
    telemetryBadge: 'SAVE TIME & UNLOCK INSIGHTS',
    description: 'Automate repetitive admin work, build smart assistants trained on your company knowledge, and use data to make faster decisions.',
    deliverables: [
      'Custom AI Workflow or Assistant',
      'Secure Connection to Company Data',
      'Accuracy & ROI Review Report',
    ],
    squad: '1 Lead AI Specialist, 1 Senior Software Architect',
    timeline: '3–6 Weeks',
    categoryPill: 'AI & AUTOMATION',
    iconName: 'BrainCircuit',
  },
  {
    id: 'rapid-prototyping',
    label: 'New Product & App Launch',
    eyebrow: 'Fast, Reliable First Version',
    telemetryBadge: 'POPULAR · FAST TIME TO MARKET',
    description: 'Turn your business idea or operational need into a working web or mobile application that your customers and team can use right away.',
    deliverables: [
      'Working Web or Mobile Application',
      'Clean User Interface & Experience',
      'Automated Cloud Setup & Analytics',
    ],
    squad: '1 Project Tech Lead, 1 Full-Stack Developer, 1 Product Designer',
    timeline: '2–4 Weeks',
    categoryPill: 'NEW PRODUCT',
    iconName: 'Zap',
  },
  {
    id: 'venture-scaling',
    label: 'System Modernization & Scale',
    eyebrow: 'Upgrade & Connect Your Systems',
    telemetryBadge: 'BUILT FOR RELIABILITY & GROWTH',
    description: 'Modernize slow or outdated software, connect disconnected tools, and ensure your platform runs smoothly as your business grows.',
    deliverables: [
      'Modernized Cloud Platform',
      'System & Software Integrations',
      'Automated Backups & High-Reliability Setup',
      'Smooth Data Migration',
    ],
    squad: '1 Lead Systems Architect, 2 Senior Developers, 1 Cloud & Reliability Lead',
    timeline: '8–16 Weeks',
    categoryPill: 'MODERNIZATION',
    iconName: 'TrendingUp',
  },
  {
    id: 'regulatory-clearance',
    label: 'Security & POPIA Compliance',
    eyebrow: 'Protect Your Business & Customers',
    telemetryBadge: 'POPIA & ENTERPRISE SECURITY',
    description: 'Strengthen your software security, protect customer data for South African POPIA compliance, and pass enterprise client audits with confidence.',
    deliverables: [
      'POPIA & Security Assessment Report',
      'Data Protection & Encryption Upgrade',
      'Vulnerability & Safety Testing',
      'Staff Access & Permission Controls',
    ],
    squad: '1 Security Lead, 1 Compliance & Systems Specialist',
    timeline: '2–4 Weeks',
    categoryPill: 'SECURITY & POPIA',
    iconName: 'ShieldCheck',
  },
  {
    id: 'go-to-market',
    label: 'Online Sales & Customer Portal',
    eyebrow: 'Grow Revenue & Customer Trust',
    telemetryBadge: 'PAYMENTS & CUSTOMER EXPERIENCE',
    description: 'Launch a polished customer portal, booking system, or online checkout with local South African payment gateways and clear sales tracking.',
    deliverables: [
      'PayFast / Card Payment Integration',
      'Customer Portal & Booking Flow',
      'Sales & Conversion Dashboard',
      'Launch & Handover Guide',
    ],
    squad: '1 Senior Product Developer, 1 Customer Experience Specialist',
    timeline: '3–5 Weeks',
    categoryPill: 'SALES & PORTALS',
    iconName: 'Target',
  },
];

export function buildConfiguratorWhatsAppMessage(params: {
  module: CommercialModule;
  checkedDeliverables: string[];
  customNotes?: string;
}): string {
  const { module, checkedDeliverables, customNotes } = params;
  const deliverablesText =
    checkedDeliverables.length > 0 ? checkedDeliverables.join(', ') : 'Custom Scope';
  const notesLine = customNotes?.trim() ? `• Operational Notes: ${customNotes.trim()}\n` : '';

  return [
    `Hello Sainpse Emergence — I would like to inquire about the ${module.label} module:`,
    '',
    `• Selected Module: ${module.label}`,
    `• Key Deliverables: ${deliverablesText}`,
    `• Squad Allocation: ${module.squad}`,
    `• Target Horizon: ${module.timeline}`,
    ...(notesLine ? [notesLine.trimEnd()] : []),
    'Please share squad availability and the next briefing steps.',
    '',
    'Source: sainpse.co.za/emergence#configurator',
  ].join('\n');
}

export function buildConfiguratorWhatsAppUrl(
  number: string,
  params: { module: CommercialModule; checkedDeliverables: string[]; customNotes?: string }
): string | null {
  const normalized = normalizeWhatsAppNumber(number);
  if (!isValidWhatsAppNumber(normalized)) return null;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(
    buildConfiguratorWhatsAppMessage(params)
  )}`;
}

// --- Feature 2: Quote Calculator & Math Engine ---
export interface TimelineOption {
  weeks: number;
  label: string;
  sublabel: string;
  archetype: string;
}

export const TIMELINE_OPTIONS: TimelineOption[] = [
  { weeks: 4, label: '4 Weeks', sublabel: 'Focused First Version', archetype: 'Working prototype' },
  { weeks: 8, label: '8 Weeks', sublabel: 'Complete Core Build', archetype: 'Production solution' },
  { weeks: 16, label: '16 Weeks', sublabel: 'Multi-System Platform', archetype: 'Connected business platform' },
  { weeks: 24, label: '24 Weeks', sublabel: 'Full Enterprise Rollout', archetype: 'Full organization rollout' },
];

export interface SquadOption {
  specialists: number;
  label: string;
  tierName: string;
  roles: string[];
  capacity: string;
}

export const SQUAD_OPTIONS: SquadOption[] = [
  {
    specialists: 2,
    label: '2 Specialists',
    tierName: 'Focused Core Team',
    roles: ['1 Senior Tech Lead & Architect', '1 Senior Full-Stack Developer'],
    capacity: 'Ideal for new prototypes, focused portals, and key integrations.',
  },
  {
    specialists: 4,
    label: '4 Specialists',
    tierName: 'Complete Delivery Team',
    roles: ['1 Lead Solutions Architect', '2 Senior Full-Stack Developers', '1 Quality & Cloud Specialist'],
    capacity: 'Balanced team for full product builds, system upgrades, and smooth launches.',
  },
  {
    specialists: 6,
    label: '6 Specialists',
    tierName: 'Full Dedicated Department',
    roles: [
      '1 Principal Architect',
      '3 Senior Specialized Developers',
      '1 Dedicated Cloud & Security Lead',
      '1 Product & UX Designer',
    ],
    capacity: 'Full-capacity team for large business platforms, complex integrations, and compliance.',
  },
];

export interface ComplexityOption {
  multiplier: number;
  label: string;
  sublabel: string;
  scope: string;
}

export const COMPLEXITY_OPTIONS: ComplexityOption[] = [
  {
    multiplier: 1.0,
    label: 'Standard',
    sublabel: 'Web App or Customer Portal',
    scope: 'Modern web or mobile application, secure database, and standard user sign-in.',
  },
  {
    multiplier: 1.35,
    label: 'Advanced',
    sublabel: 'System Integrations & Workflows',
    scope: 'Connecting with existing ERP/CRM software, custom business rules, and multi-team workflows.',
  },
  {
    multiplier: 1.75,
    label: 'Enterprise & AI',
    sublabel: 'Custom AI & High-Security Systems',
    scope: 'Custom AI automation, predictive analytics, banking-grade security, and high-availability setup.',
  },
];

export interface AddonOption {
  id: string;
  label: string;
  costDescription: string;
  standardCostDescription: string;
  baseCost: number;
  standardCost: number;
  isMonthly?: boolean;
  deliverables: string;
}

export const ADDON_OPTIONS: AddonOption[] = [
  {
    id: 'ci-cd',
    label: 'Automated Cloud Hosting & Updates Setup',
    costDescription: '+R2,250 once-off',
    standardCostDescription: 'R22,500',
    baseCost: 2250,
    standardCost: 22500,
    deliverables: 'Cloud server setup, automated backups, and smooth one-click updates.',
  },
  {
    id: 'telemetry',
    label: '24/7 System Monitoring & Priority Support',
    costDescription: '+R1,750 / mo',
    standardCostDescription: 'R17,500 / mo',
    baseCost: 1750,
    standardCost: 17500,
    isMonthly: true,
    deliverables: 'Round-the-clock health monitoring, instant issue alerts, and priority support SLA.',
  },
  {
    id: 'security',
    label: 'POPIA & Enterprise Security Review',
    costDescription: '+R3,000 once-off',
    standardCostDescription: 'R30,000',
    baseCost: 3000,
    standardCost: 30000,
    deliverables: 'Full data privacy review, security testing, encryption check, and compliance documentation.',
  },
  {
    id: 'ai-agent',
    label: 'Custom AI Assistant & Document Search',
    costDescription: '+R2,750 once-off',
    standardCostDescription: 'R27,500',
    baseCost: 2750,
    standardCost: 27500,
    deliverables: 'Smart AI assistant connected securely to your company documents and workflows.',
  },
];

export interface CalculatorPreset {
  id: string;
  name: string;
  badge: string;
  description: string;
  weeks: number;
  specialists: number;
  complexity: number;
  addons: string[];
}

export const CALCULATOR_PRESETS: CalculatorPreset[] = [
  {
    id: 'sprint-mvp',
    name: 'Focused Prototype / MVP',
    badge: 'FAST START',
    description: 'Launch a focused first version or working prototype in 4 weeks.',
    weeks: 4,
    specialists: 2,
    complexity: 1.0,
    addons: [],
  },
  {
    id: 'production-scale',
    name: 'Full Business Solution',
    badge: 'MOST POPULAR',
    description: 'Complete custom software or modernization with security and cloud setup.',
    weeks: 8,
    specialists: 4,
    complexity: 1.35,
    addons: ['ci-cd', 'security'],
  },
  {
    id: 'frontier-enterprise',
    name: 'Enterprise Platform & AI',
    badge: 'FULL SCALE',
    description: 'Large-scale business platform with custom AI, security, and ongoing support.',
    weeks: 16,
    specialists: 6,
    complexity: 1.75,
    addons: ['ci-cd', 'telemetry', 'security', 'ai-agent'],
  },
];

export interface CalculatorState {
  weeks: number;
  specialists: number;
  complexity: number;
  selectedAddons: string[];
}

export interface CalculationOutputs {
  squadCoreCostZAR: number;
  addonTotalZAR: number;
  calculatedEstimateZAR: number;
  minBudgetZAR: number;
  maxBudgetZAR: number;
  minBudgetUSD: number;
  maxBudgetUSD: number;
  standardSquadCoreCostZAR: number;
  standardAddonTotalZAR: number;
  standardEstimateZAR: number;
  standardMinBudgetZAR: number;
  standardMaxBudgetZAR: number;
  aaddSavingsZAR: number;
  aaddDiscountPercent: number;
  accelerationFactor: number;
  capitalSavingsZAR: number;
  capitalSavingsPercent: number;
}

export const AADD_DISCOUNT_RATE = 0.9;
export const AADD_PAYABLE_MULTIPLIER = 0.1;
export const AADD_CAMPAIGN_NAME = 'AI-Assisted Development Discount (AADD)';
export const AADD_CAMPAIGN_SHORT = 'AADD · 90% OFF';
export const AADD_CAMPAIGN_WINDOW = '6-Month Campaign · 15 Nov 2026 – 15 May 2027';
export const AADD_CAMPAIGN_END_ISO = '2027-05-15T23:59:59+02:00';

export const STANDARD_ENGINEER_WEEK_RATE_ZAR = 19000;
export const BASE_ENGINEER_WEEK_RATE_ZAR = 1900;
export const USD_BENCHMARK_RATE = 18.5;

export interface ServiceCampaignPrice {
  serviceId: 'development' | 'consulting' | 'data-science';
  beforeLabel: string;
  afterLabel: string;
  unit: string;
}

export const SERVICE_CAMPAIGN_PRICING: Record<
  'development' | 'consulting' | 'data-science',
  ServiceCampaignPrice
> = {
  development: {
    serviceId: 'development',
    beforeLabel: 'R144,500',
    afterLabel: 'R14,450',
    unit: 'from · 4-week sprint MVP',
  },
  consulting: {
    serviceId: 'consulting',
    beforeLabel: 'R76,000',
    afterLabel: 'R7,600',
    unit: 'from · 2-week architecture blueprint',
  },
  'data-science': {
    serviceId: 'data-science',
    beforeLabel: 'R42,500',
    afterLabel: 'R4,250',
    unit: 'from · BI & predictive pipeline',
  },
};

export function calculateProjectEstimate(state: CalculatorState): CalculationOutputs {
  const { weeks, specialists, complexity, selectedAddons } = state;

  // 1. Standard (Before AADD) vs. AADD (-90%) Core Engineering Cost
  const standardSquadCoreCostZAR =
    specialists * weeks * STANDARD_ENGINEER_WEEK_RATE_ZAR * complexity;
  const squadCoreCostZAR = specialists * weeks * BASE_ENGINEER_WEEK_RATE_ZAR * complexity;

  // 2. Addon Totals (Before AADD & After 90% AADD Discount)
  let standardAddonTotalZAR = 0;
  let addonTotalZAR = 0;
  selectedAddons.forEach((addonId) => {
    const addon = ADDON_OPTIONS.find((a) => a.id === addonId);
    if (!addon) return;
    if (addon.isMonthly) {
      const months = Math.max(1, Math.round(weeks / 4));
      standardAddonTotalZAR += addon.standardCost * months;
      addonTotalZAR += addon.baseCost * months;
    } else {
      standardAddonTotalZAR += addon.standardCost;
      addonTotalZAR += addon.baseCost;
    }
  });

  // 3. Subtotals
  const standardEstimateZAR = standardSquadCoreCostZAR + standardAddonTotalZAR;
  const calculatedEstimateZAR = squadCoreCostZAR + addonTotalZAR;

  // 4. Contingency ranges: [-5%, +15%] rounded to nearest R1,000
  const standardMinBudgetZAR = Math.round((standardEstimateZAR * 0.95) / 1000) * 1000;
  const standardMaxBudgetZAR = Math.round((standardEstimateZAR * 1.15) / 1000) * 1000;
  const minBudgetZAR = Math.round((calculatedEstimateZAR * 0.95) / 1000) * 1000;
  const maxBudgetZAR = Math.round((calculatedEstimateZAR * 1.15) / 1000) * 1000;

  // 5. USD benchmark: 18.5 ZAR/USD rounded to nearest $100
  const minBudgetUSD = Math.round(minBudgetZAR / USD_BENCHMARK_RATE / 100) * 100;
  const maxBudgetUSD = Math.round(maxBudgetZAR / USD_BENCHMARK_RATE / 100) * 100;

  // 6. Acceleration factor: clamp(2.8 + (specialists - 2)*0.20 + (complexity - 1.0)*0.40, 2.8, 4.2)
  const rawAcceleration = 2.8 + (specialists - 2) * 0.2 + (complexity - 1.0) * 0.4;
  const clampedAcceleration = Math.min(4.2, Math.max(2.8, rawAcceleration));
  const accelerationFactor = Math.round(clampedAcceleration * 10) / 10;

  // 7. AADD 90% Campaign Savings
  const aaddDiscountPercent = 90;
  const aaddSavingsZAR = Math.round((standardEstimateZAR - calculatedEstimateZAR) / 1000) * 1000;
  const capitalSavingsPercent = aaddDiscountPercent;
  const capitalSavingsZAR = aaddSavingsZAR;

  return {
    squadCoreCostZAR,
    addonTotalZAR,
    calculatedEstimateZAR,
    minBudgetZAR,
    maxBudgetZAR,
    minBudgetUSD,
    maxBudgetUSD,
    standardSquadCoreCostZAR,
    standardAddonTotalZAR,
    standardEstimateZAR,
    standardMinBudgetZAR,
    standardMaxBudgetZAR,
    aaddSavingsZAR,
    aaddDiscountPercent,
    accelerationFactor,
    capitalSavingsZAR,
    capitalSavingsPercent,
  };
}

export function buildCalculatorWhatsAppMessage(params: {
  state: CalculatorState;
  outputs: CalculationOutputs;
}): string {
  const { state, outputs } = params;
  const timelineOpt = TIMELINE_OPTIONS.find((t) => t.weeks === state.weeks);
  const squadOpt = SQUAD_OPTIONS.find((s) => s.specialists === state.specialists);
  const complexityOpt = COMPLEXITY_OPTIONS.find(
    (c) => Math.abs(c.multiplier - state.complexity) < 0.01
  );
  const addonNames = state.selectedAddons
    .map((id) => ADDON_OPTIONS.find((a) => a.id === id)?.label)
    .filter(Boolean);

  const formatZAR = (val: number) => `R ${val.toLocaleString('en-US')}`;
  const formatUSD = (val: number) => `$${val.toLocaleString('en-US')}`;

  const addonsText = addonNames.length > 0 ? addonNames.join(', ') : 'None';
  const timelineText = `${state.weeks} Weeks (${timelineOpt?.sublabel ?? 'Custom'})`;
  const squadText = `${state.specialists} Specialists (${squadOpt?.tierName ?? 'Custom'})`;
  const complexityText = `${complexityOpt?.label ?? 'Custom'} (${complexityOpt?.sublabel ?? ''})`;
  const standardBudgetText = `${formatZAR(outputs.standardMinBudgetZAR)} – ${formatZAR(
    outputs.standardMaxBudgetZAR
  )} ZAR`;
  const budgetText = `${formatZAR(outputs.minBudgetZAR)} – ${formatZAR(
    outputs.maxBudgetZAR
  )} ZAR (~${formatUSD(outputs.minBudgetUSD)} – ${formatUSD(outputs.maxBudgetUSD)} USD)`;

  return [
    'Hello Sainpse Emergence — I have calibrated a project configuration:',
    '',
    `• Campaign: ${AADD_CAMPAIGN_NAME} (-${outputs.aaddDiscountPercent}% · 6-Month Window)`,
    `• Timeline: ${timelineText}`,
    `• Squad Size: ${squadText}`,
    `• Complexity: ${complexityText}`,
    `• Included Add-ons: ${addonsText}`,
    `• Before AADD (Standard Rate): ${standardBudgetText}`,
    `• Estimated Budget Range (90% Off): ${budgetText}`,
    `• Projected Acceleration: ${outputs.accelerationFactor.toFixed(1)}x Faster to Production`,
    '',
    'I would like to discuss scoping and onboarding availability.',
    '',
    'Source: sainpse.co.za/emergence#calculator',
  ].join('\n');
}

export function buildCalculatorWhatsAppUrl(
  number: string,
  params: { state: CalculatorState; outputs: CalculationOutputs }
): string | null {
  const normalized = normalizeWhatsAppNumber(number);
  if (!isValidWhatsAppNumber(normalized)) return null;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(
    buildCalculatorWhatsAppMessage(params)
  )}`;
}

// --- Feature 3: Commercialization Timeline Roadmap ---
export interface RoadmapPhase {
  id: string;
  stepNumber: string; // '01' through '05'
  phase: string; // 'Phase 01' through 'Phase 05'
  title: string;
  timeframe: string; // 'Weeks 1–2', etc.
  eyebrow: string;
  telemetryBadge: string;
  coreObjectives: string;
  deliverables: string[];
  governanceGate: string;
  squadRole: string;
  statusBadge: string;
  iconName: 'Search' | 'FileCode2' | 'Terminal' | 'ShieldAlert' | 'Rocket';
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'phase-01',
    stepNumber: '01',
    phase: 'Phase 01',
    title: 'Understand Your Business & Goals',
    timeframe: 'Weeks 1–2',
    eyebrow: 'Listen & Align',
    telemetryBadge: 'STEP 01 · ALIGNMENT',
    coreObjectives: 'We sit down with your team to understand how your business works today, what is slowing you down, and what a successful outcome looks like.',
    deliverables: [
      'Clear Business Goals Summary',
      'Current Workflow & Bottleneck Review',
      'Project Risk & Opportunity Checklist',
    ],
    governanceGate: 'Alignment Sign-Off: We agree on the exact problem worth solving and the business value it will create.',
    squadRole: 'Lead Strategist & Senior Solutions Architect',
    statusBadge: 'STEP 1',
    iconName: 'Search',
  },
  {
    id: 'phase-02',
    stepNumber: '02',
    phase: 'Phase 02',
    title: 'Design the Blueprint & Fixed Plan',
    timeframe: 'Weeks 3–4',
    eyebrow: 'Screen Designs & Roadmap',
    telemetryBadge: 'STEP 02 · BLUEPRINT',
    coreObjectives: 'We turn your goals into interactive screen designs, a clear technical plan, and a fixed milestone schedule so everyone knows what is being built.',
    deliverables: [
      'Interactive Screen Designs & User Flow',
      'Clear Technical & Integration Plan',
      'Milestone Delivery Schedule',
    ],
    governanceGate: 'Blueprint Sign-Off: You approve the screen designs, scope, and timeline before development begins.',
    squadRole: 'Solutions Architect & Product Designer',
    statusBadge: 'STEP 2',
    iconName: 'FileCode2',
  },
  {
    id: 'phase-03',
    stepNumber: '03',
    phase: 'Phase 03',
    title: 'Build in Weekly Visible Steps',
    timeframe: 'Weeks 5–8',
    eyebrow: 'See Progress Every Week',
    telemetryBadge: 'STEP 03 · BUILDING',
    coreObjectives: 'Our senior team builds your software in clear weekly steps. You get a live private link to test real working features every single week.',
    deliverables: [
      'Live Test Environment You Can Click Through',
      'Core Business Features & Integrations',
      'Weekly Progress Demos & Updates',
      'Performance & Reporting Dashboard',
    ],
    governanceGate: 'Quality Sign-Off: Your team tests the working software and confirms it fits your daily workflow.',
    squadRole: 'Dedicated Senior Development Team',
    statusBadge: 'STEP 3',
    iconName: 'Terminal',
  },
  {
    id: 'phase-04',
    stepNumber: '04',
    phase: 'Phase 04',
    title: 'Test, Secure & Prepare for Launch',
    timeframe: 'Weeks 9–12',
    eyebrow: 'Quality & POPIA Safety',
    telemetryBadge: 'STEP 04 · QUALITY & SECURITY',
    coreObjectives: 'We thoroughly test every feature across devices, verify security and South African POPIA data protection, and prepare your team for a smooth launch.',
    deliverables: [
      'Full Quality & Device Testing',
      'Security & POPIA Privacy Check',
      'Automated Backup & Recovery Setup',
      'Final Pre-Launch Readiness Review',
    ],
    governanceGate: 'Launch Readiness Sign-Off: All quality, speed, and security checks pass with zero open issues.',
    squadRole: 'Quality Assurance & Security Lead',
    statusBadge: 'STEP 4',
    iconName: 'ShieldAlert',
  },
  {
    id: 'phase-05',
    stepNumber: '05',
    phase: 'Phase 05',
    title: 'Smooth Launch, Handover & Support',
    timeframe: 'Weeks 13+',
    eyebrow: 'Go-Live & Long-Term Partnership',
    telemetryBadge: 'STEP 05 · LAUNCH & GROW',
    coreObjectives: 'We handle the live launch smoothly, train your staff, hand over full ownership of your code and documentation, and stay on hand to support your growth.',
    deliverables: [
      'Smooth Live Launch',
      'Staff Training & Clear Documentation',
      '100% Code & IP Handover',
      'Ongoing Support & Improvement Options',
    ],
    governanceGate: 'Partnership Promise: Your system is live, your team is confident, and your business owns 100% of the asset.',
    squadRole: 'Delivery Lead & Client Success Partner',
    statusBadge: 'STEP 5',
    iconName: 'Rocket',
  },
];

export function buildTimelineWhatsAppMessage(phase: RoadmapPhase): string {
  return [
    `Hello Sainpse Emergence — I am interested in ${phase.phase}: ${phase.title} (${phase.timeframe}):`,
    '',
    `• Milestone: ${phase.title}`,
    `• Key Outputs: ${phase.deliverables.join(', ')}`,
    `• Governance Gate: ${phase.governanceGate}`,
    '',
    'I would like to schedule a session to review our systems for this phase.',
    '',
    'Source: sainpse.co.za/emergence#timeline',
  ].join('\n');
}

export function buildTimelineWhatsAppUrl(number: string, phase: RoadmapPhase): string | null {
  const normalized = normalizeWhatsAppNumber(number);
  if (!isValidWhatsAppNumber(normalized)) return null;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(
    buildTimelineWhatsAppMessage(phase)
  )}`;
}

// ============================================================================
// Institute Portal Member ID Gate
// ============================================================================
export const EMERGENCE_MEMBER_STORAGE_KEY = 'sainpse_institute_member_id';
export const DEFAULT_FOUNDING_MEMBER_ID = 'SNP-FD-0001';

export function normalizeInstituteMemberId(input: string): string {
  return input.trim().toUpperCase();
}

export function isValidInstituteMemberId(input: string): boolean {
  const normalized = normalizeInstituteMemberId(input);
  if (!normalized) return false;

  const envMemberId = String(import.meta.env.VITE_INSTITUTE_MEMBER_ID ?? '')
    .trim()
    .toUpperCase();

  const acceptedIds = new Set(['SNP-FD-0001', 'SAINPSE-0001', '@SAINPSE2222']);
  if (envMemberId) {
    acceptedIds.add(envMemberId);
  }

  return acceptedIds.has(normalized);
}


