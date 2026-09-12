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
    eyebrow: 'Build what moves the business',
    description: 'Digital products and systems engineered around real operating constraints, from focused web platforms to legacy renewal.',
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
    eyebrow: 'Turn uncertainty into direction',
    description: 'Senior technology guidance that connects strategy, process, people, and the practical next move.',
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
    eyebrow: 'Make the signal actionable',
    description: 'Analytics and applied machine intelligence that turn business data into clearer, faster decisions.',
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
