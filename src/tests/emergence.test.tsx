import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import EmergenceConfigurator from '../components/EmergenceConfigurator';
import EmergenceCalculator from '../components/EmergenceCalculator';
import EmergenceRoiSimulator from '../components/EmergenceRoiSimulator';
import EmergenceFaqGuarantees from '../components/EmergenceFaqGuarantees';
import EmergenceTimeline from '../components/EmergenceTimeline';
import { EmergenceQuote } from '../components/EmergenceQuote';
import Emergence from '../pages/Emergence';
import AaddCampaign from '../pages/AaddCampaign';
import Education from '../pages/Education';
import Index from '../pages/Index';
import Tools from '../pages/Tools';
import {
  buildWhatsAppMessage, buildWhatsAppUrl, EMERGENCE_MEMBER_STORAGE_KEY, isValidWhatsAppNumber, type QuoteDraft,
} from '../types/emergence';

vi.mock('../components/CyberneticCore3D', () => ({
  default: () => <div data-testid="cybernetic-core-mock" />,
}));

vi.mock('../hooks/useTools', () => ({
  useTools: () => ({
    tools: [],
    categories: [],
    isLoading: false,
    updateRating: { mutate: vi.fn() },
  }),
}));

const completeDraft: QuoteDraft = {
  service: 'development',
  solution: 'legacy-modernization',
  outcomes: ['modernize-system', 'integrate-systems'],
  name: 'Marcus Madumo',
  company: 'Example Systems',
  website: 'https://example.co.za',
  timing: 'one-to-three-months',
  stage: 'existing',
  context: 'The legacy workflow has two lines.\nThe hand-off is manual & slow.',
};

describe('Sainpse Emergence quote journey', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_WHATSAPP_NUMBER', '27749442626');
  });

  it('switches to service-specific solutions and blocks incomplete steps', async () => {
    const user = userEvent.setup();
    render(<EmergenceQuote />);

    await user.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/choose the service/i);

    await user.click(screen.getByRole('button', { name: /development/i }));
    await user.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByRole('button', { name: /legacy modernization/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /technology strategy/i })).not.toBeInTheDocument();
  });

  it('validates project details, presents an editable review, and opens WhatsApp', async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<EmergenceQuote />);

    await user.click(screen.getByRole('button', { name: /development/i }));
    await user.click(screen.getByRole('button', { name: /continue/i }));
    await user.click(screen.getByRole('button', { name: /legacy modernization/i }));
    await user.click(screen.getByRole('button', { name: /continue/i }));
    await user.click(screen.getByRole('button', { name: /modernize a legacy system/i }));
    await user.click(screen.getByRole('button', { name: /continue/i }));

    await user.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/name and company/i);
    await user.type(screen.getByLabelText(/your name/i), 'Marcus Madumo');
    await user.type(screen.getByLabelText(/company/i), 'Example Systems');
    await user.selectOptions(screen.getByLabelText(/project stage/i), 'existing');
    await user.selectOptions(screen.getByLabelText(/preferred timing/i), 'one-to-three-months');
    await user.type(screen.getByLabelText(/useful context/i), 'A legacy hand-off is manual & slow.');
    await user.click(screen.getByRole('button', { name: /continue/i }));

    expect(screen.getByRole('heading', { name: /review your project signal/i })).toBeInTheDocument();
    expect(screen.getByText('Legacy modernization')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /edit solution/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /continue to whatsapp/i }));
    expect(open).toHaveBeenCalledOnce();
    const [url, target, features] = open.mock.calls[0];
    expect(url).toContain('https://wa.me/27749442626?text=');
    expect(decodeURIComponent(String(url))).toContain('Context: A legacy hand-off is manual & slow.');
    expect(target).toBe('_blank');
    expect(features).toBe('noopener,noreferrer');
  });

  it('builds the exact structured message and safely encodes multiline punctuation', () => {
    expect(isValidWhatsAppNumber('+27 74 944 2626')).toBe(true);
    const message = buildWhatsAppMessage(completeDraft);
    expect(message).toBe([
      'Hello Sainpse Emergence — I would like to discuss a project.',
      '',
      'Name: Marcus Madumo',
      'Company: Example Systems',
      'Website: https://example.co.za',
      'Service: Development',
      'Solution: Legacy modernization',
      'Goals: Modernize a legacy system, Integrate systems or APIs',
      'Project stage: Existing product or system',
      'Timing: Within 1–3 months',
      'Context: The legacy workflow has two lines.\nThe hand-off is manual & slow.',
      '',
      'Source: sainpse.co.za/emergence',
    ].join('\n'));

    const url = buildWhatsAppUrl('+27 74 944 2626', completeDraft);
    expect(url).toContain('wa.me/27749442626');
    expect(decodeURIComponent(url ?? '')).toContain('manual & slow.');
  });

  it('disables handoff and reports configuration errors for an invalid number', async () => {
    vi.stubEnv('VITE_WHATSAPP_NUMBER', '2774');
    const user = userEvent.setup();
    render(<EmergenceQuote />);
    await user.click(screen.getByRole('button', { name: /development/i }));
    await user.click(screen.getByRole('button', { name: /continue/i }));
    await user.click(screen.getByRole('button', { name: /website or web app/i }));
    await user.click(screen.getByRole('button', { name: /continue/i }));
    await user.click(screen.getByRole('button', { name: /launch a digital product/i }));
    await user.click(screen.getByRole('button', { name: /continue/i }));
    await user.type(screen.getByLabelText(/your name/i), 'Test Person');
    await user.type(screen.getByLabelText(/company/i), 'Test Company');
    await user.selectOptions(screen.getByLabelText(/project stage/i), 'idea');
    await user.selectOptions(screen.getByLabelText(/preferred timing/i), 'exploring');
    await user.click(screen.getByRole('button', { name: /continue/i }));
    const quote = screen.getByTestId('emergence-quote');
    expect(within(quote).getByRole('alert')).toHaveTextContent(/not configured/i);
    expect(within(quote).getByRole('button', { name: /continue to whatsapp/i })).toBeDisabled();
  });
});

describe('Sainpse Emergence commercial route', () => {
  beforeEach(() => {
    localStorage.removeItem(EMERGENCE_MEMBER_STORAGE_KEY);
  });

  it('renders the complete commercial story with layered scenes and verified proof', () => {
    const { container } = render(<MemoryRouter><Emergence /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 1, name: /accelerate your advantage/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Development' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Consulting' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Data Science' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Pazogen' })).toBeInTheDocument();
    expect(screen.getByTitle(/live preview of the pazogen website/i)).toHaveAttribute('loading', 'lazy');
    expect(screen.queryAllByRole('link', { name: /institute/i }).some((link) => link.getAttribute('href') === '/')).toBe(false);
    expect(screen.getByTestId('emergence-member-gate-trigger')).toBeInTheDocument();
    expect(screen.getByTestId('emergence-footer-member-trigger')).toBeInTheDocument();
    
    // Verify Milestone 3 interactive tooling suite scenes are mounted
    expect(container.querySelector('#configurator')).toBeInTheDocument();
    expect(container.querySelector('#calculator')).toBeInTheDocument();
    expect(container.querySelector('#timeline')).toBeInTheDocument();

    // Verify navigation links include the new sections
    expect(screen.getAllByRole('link', { name: /configurator/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /calculator/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /roadmap/i }).length).toBeGreaterThan(0);

    // CRITICAL: Ensure every emergence-scene contains at least 3 DepthLayers
    container.querySelectorAll('.emergence-scene').forEach((scene) => {
      expect(scene.querySelectorAll('[data-depth]').length).toBeGreaterThanOrEqual(3);
    });
  });

  it('cycles and updates the 3 interactive hero proposal values cleanly', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><Emergence /></MemoryRouter>);

    const expand = screen.getByTestId('emergence-proposal-value-expand');
    const automate = screen.getByTestId('emergence-proposal-value-automate');
    const augment = screen.getByTestId('emergence-proposal-value-augment');

    expect(expand).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/compound reach, revenue, and owned ip/i)).toBeInTheDocument();

    await user.click(automate);
    await waitFor(() => {
      expect(automate).toHaveAttribute('aria-pressed', 'true');
      expect(screen.getByText(/research-backed workflows and integrations/i)).toBeInTheDocument();
    });

    await user.click(augment);
    await waitFor(() => {
      expect(augment).toHaveAttribute('aria-pressed', 'true');
      expect(screen.getByText(/augmented intelligence turning live operational data/i)).toBeInTheDocument();
    });

    // Clicking an already-pinned pillar routes smoothly to the matching #configurator module
    await user.click(augment);
    await waitFor(() => {
      expect(screen.getByRole('tab', { name: /custom ai & smart automation/i })).toHaveAttribute('aria-selected', 'true');
    });
  });

  it('hides the Institute link until a valid Member ID is entered and persists unlock state', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter><Emergence /></MemoryRouter>);

    expect(screen.queryAllByRole('link', { name: /institute/i })).toHaveLength(0);

    await user.click(screen.getByTestId('emergence-member-gate-trigger'));
    const dialog = screen.getByTestId('emergence-member-modal');
    expect(dialog).toBeInTheDocument();

    const input = within(dialog).getByLabelText(/member id/i);
    expect(input).toHaveAttribute('placeholder', 'Enter your Member ID');
    await user.type(input, 'INVALID-ID');
    await user.click(within(dialog).getByRole('button', { name: /unlock institute/i }));

    expect(within(dialog).getByRole('alert')).toHaveTextContent(/invalid member id/i);
    expect(screen.queryAllByRole('link', { name: /institute/i })).toHaveLength(0);

    await user.clear(input);
    await user.type(input, 'snp-fd-0001');
    await user.click(within(dialog).getByRole('button', { name: /unlock institute/i }));

    await waitFor(() => {
      expect(screen.queryByTestId('emergence-member-modal')).not.toBeInTheDocument();
    });
    const instituteLinks = screen.getAllByRole('link', { name: /institute/i });
    expect(instituteLinks.filter((link) => link.getAttribute('href') === '/')).toHaveLength(2);
    expect(localStorage.getItem(EMERGENCE_MEMBER_STORAGE_KEY)).toBe('SNP-FD-0001');
  });
});

describe('EmergenceConfigurator Component', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_WHATSAPP_NUMBER', '27749442626');
  });

  it('renders all 5 commercialization modules and defaults to rapid-prototyping', () => {
    render(<EmergenceConfigurator />);
    expect(screen.getByRole('tab', { name: /new product & app launch/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /custom ai & smart automation/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /system modernization & scale/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /security & popia compliance/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /online sales & customer portal/i })).toBeInTheDocument();

    // Default active module details
    expect(screen.getByText(/turn your business idea or operational need into a working web or mobile application/i)).toBeInTheDocument();
    expect(screen.getByText('Working Web or Mobile Application')).toBeInTheDocument();
    expect(screen.getByText('1 Project Tech Lead, 1 Full-Stack Developer, 1 Product Designer')).toBeInTheDocument();
  });

  it('switches active module and updates deliverables and squad breakdown', async () => {
    const user = userEvent.setup();
    render(<EmergenceConfigurator />);

    await user.click(screen.getByRole('tab', { name: /custom ai & smart automation/i }));
    expect(screen.getByText(/automate repetitive admin work/i)).toBeInTheDocument();
    expect(screen.getByText('Custom AI Workflow or Assistant')).toBeInTheDocument();
    expect(screen.getByText('1 Lead AI Specialist, 1 Senior Software Architect')).toBeInTheDocument();
  });

  it('toggles deliverable inclusion in the capability checklist', async () => {
    const user = userEvent.setup();
    render(<EmergenceConfigurator />);

    const deliverableBtn = screen.getByRole('button', { name: /working web or mobile application/i });
    expect(deliverableBtn).toHaveTextContent(/\[included\]/i);
    await user.click(deliverableBtn);
    expect(deliverableBtn).toHaveTextContent(/\[optional\]/i);
  });

  it('opens WhatsApp with URI-encoded module configuration and custom notes', async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<EmergenceConfigurator />);

    const notesInput = screen.getByLabelText(/custom scoping notes/i);
    await user.type(notesInput, 'POPIA compliance required');

    const whatsappBtn = screen.getByTestId('whatsapp-configurator-cta');
    await user.click(whatsappBtn);

    expect(open).toHaveBeenCalledOnce();
    const [url, target, features] = open.mock.calls[0];
    expect(url).toContain('https://wa.me/27749442626?text=');
    const decoded = decodeURIComponent(String(url));
    expect(decoded).toContain('Selected Module: New Product & App Launch');
    expect(decoded).toContain('POPIA compliance required');
    expect(decoded).toContain('Source: sainpse.co.za/emergence#configurator');
    expect(target).toBe('_blank');
    expect(features).toBe('noopener,noreferrer');
  });
});

describe('EmergenceCalculator Component', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_WHATSAPP_NUMBER', '27749442626');
  });

  it('renders default calibration with 8 weeks, 4 specialists, advanced complexity, and 90% AADD discount vs Before AADD baseline', () => {
    render(<EmergenceCalculator />);
    // 8 weeks, 4 specialists, 1.35x, ci-cd (2.25k) + security (3k)
    // AADD 90%-off min: R 83,000, max: R 100,000; Before AADD: R 830,000 – R 1,004,000
    expect(screen.getAllByText(/R 83,000 – R 100,000/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/R 830,000 – R 1,004,000/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/90% AI efficiency discount/i)).toBeInTheDocument();
  });

  it('updates budget when changing timeline to 4 weeks under AADD', async () => {
    const user = userEvent.setup();
    render(<EmergenceCalculator />);

    // Click 4 weeks pill (exact match to avoid matching 24 weeks)
    await user.click(screen.getByRole('button', { name: /^4 weeks/i }));
    // 4 weeks, 4 specialists, 1.35x, addons: ci-cd (2.25k) + security (3k)
    // core cost = 4 * 4 * 1900 * 1.35 = 41,040 + 5,250 = 46,290
    // min = 46,290 * 0.95 = 43,975.5 -> 44,000
    // max = 46,290 * 1.15 = 53,233.5 -> 53,000
    expect(screen.getAllByText(/R 44,000 – R 53,000/i).length).toBeGreaterThan(0);
  });

  it('applies presets with 1-click update to all parameters under AADD', async () => {
    const user = userEvent.setup();
    render(<EmergenceCalculator />);

    // Apply Focused Prototype / MVP
    await user.click(screen.getByRole('button', { name: /focused prototype \/ mvp/i }));
    // 4 weeks, 2 specialists, 1.0x, no addons
    // core cost = 2 * 4 * 1900 * 1.0 = 15,200
    // min = 14,000, max = 17,000 (Before AADD: R 144,000 – R 175,000)
    expect(screen.getAllByText(/R 14,000 – R 17,000/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/R 144,000 – R 175,000/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/2.8x velocity/i)).toBeInTheDocument();
  });

  it('generates valid WhatsApp deep link with AADD budget, Before AADD comparison, and acceleration factor', async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<EmergenceCalculator />);

    const cta = screen.getByTestId('whatsapp-calculator-cta');
    await user.click(cta);

    expect(open).toHaveBeenCalledOnce();
    const [url] = open.mock.calls[0];
    expect(url).toContain('https://wa.me/27749442626?text=');
    const decoded = decodeURIComponent(String(url));
    expect(decoded).toContain('Hello Sainpse Emergence — I have calibrated a project configuration:');
    expect(decoded).toContain('Timeline: 8 Weeks');
    expect(decoded).toContain('Squad Size: 4 Specialists');
    expect(decoded).toContain('R 83,000 – R 100,000 ZAR');
    expect(decoded).toContain('R 830,000 – R 1,004,000 ZAR');
    expect(decoded).toContain('Source: sainpse.co.za/emergence#calculator');
  });
});

describe('EmergenceTimeline Component', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_WHATSAPP_NUMBER', '27749442626');
  });

  it('renders 5 roadmap milestones and defaults to Phase 01', () => {
    render(<EmergenceTimeline />);
    expect(screen.getByRole('tab', { name: /understand your business & goals/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /design the blueprint & fixed plan/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /build in weekly visible steps/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /test, secure & prepare for launch/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /smooth launch, handover & support/i })).toBeInTheDocument();

    expect(screen.getByText(/understand how your business works today/i)).toBeInTheDocument();
    expect(screen.getByText(/alignment sign-off: we agree on the exact problem/i)).toBeInTheDocument();
  });

  it('supports button navigation and arrow key keyboard navigation', async () => {
    const user = userEvent.setup();
    render(<EmergenceTimeline />);

    const timelineContainer = screen.getByTestId('emergence-timeline');
    timelineContainer.focus();

    // ArrowRight moves to Phase 02
    await user.keyboard('{ArrowRight}');
    expect(screen.getByText(/interactive screen designs, a clear technical plan/i)).toBeInTheDocument();
    expect(screen.getByText(/blueprint sign-off/i)).toBeInTheDocument();

    // Next button moves to Phase 03
    await user.click(screen.getByTestId('timeline-next-btn'));
    expect(screen.getByText(/builds your software in clear weekly steps/i)).toBeInTheDocument();
    expect(screen.getByText(/quality sign-off/i)).toBeInTheDocument();

    // Home jumps to Phase 01
    await user.keyboard('{Home}');
    expect(screen.getByText(/alignment sign-off/i)).toBeInTheDocument();

    // End jumps to Phase 05
    await user.keyboard('{End}');
    expect(screen.getByText(/owns 100% of the asset/i)).toBeInTheDocument();
  });

  it('generates valid WhatsApp deep link for the active roadmap phase', async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<EmergenceTimeline initialPhaseIndex={2} />);

    const cta = screen.getByTestId('whatsapp-timeline-cta');
    await user.click(cta);

    expect(open).toHaveBeenCalledOnce();
    const [url] = open.mock.calls[0];
    expect(url).toContain('https://wa.me/27749442626?text=');
    const decoded = decodeURIComponent(String(url));
    expect(decoded).toContain('Phase 03: Build in Weekly Visible Steps (Weeks 5–8)');
    expect(decoded).toContain('Quality Sign-Off: Your team tests the working software and confirms it fits your daily workflow.');
    expect(decoded).toContain('Source: sainpse.co.za/emergence#timeline');
  });
});

describe('EmergenceRoiSimulator component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.stubEnv('VITE_WHATSAPP_NUMBER', '27749442626');
  });

  it('renders default ROI impact metrics and delivery comparison table', () => {
    render(<EmergenceRoiSimulator />);
    expect(screen.getByTestId('emergence-roi-simulator')).toBeInTheDocument();
    expect(screen.getByTestId('roi-annual-hours')).toHaveTextContent('9,600 hrs / yr');
    expect(screen.getByTestId('roi-annual-value')).toHaveTextContent('R 5,568,000');
    expect(screen.getByTestId('roi-payback-window')).toHaveTextContent('Months');

    expect(screen.getByText('Sainpse Emergence')).toBeInTheDocument();
    expect(screen.getByText('Traditional Agency')).toBeInTheDocument();
    expect(screen.getByText('In-House Hiring')).toBeInTheDocument();
  });

  it('updates ROI metrics when changing team size and reclaimed hours and routes CTA to 27749442626', async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<EmergenceRoiSimulator />);

    await user.click(screen.getByRole('button', { name: /85 team members/i }));
    await user.click(screen.getByRole('button', { name: /8 hrs \/ week saved/i }));

    expect(screen.getByTestId('roi-annual-hours')).toHaveTextContent('32,640 hrs / yr');
    expect(screen.getByTestId('roi-annual-value')).toHaveTextContent('R 18,931,000');

    const cta = screen.getByTestId('whatsapp-roi-cta');
    expect(cta.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/27749442626\?text=/);
    await user.click(cta);

    expect(open).toHaveBeenCalledOnce();
    const [url] = open.mock.calls[0];
    const decoded = decodeURIComponent(String(url));
    expect(decoded).toContain('Team Size Impacted: 85 Team Members');
    expect(decoded).toContain('Time Reclaimed: 8 hrs / week per person');
    expect(decoded).toContain('Source: sainpse.co.za/emergence#roi');
  });
});

describe('EmergenceFaqGuarantees component', () => {
  it('renders guarantee cards, toggles FAQ accordion, and copies executive summary', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(<EmergenceFaqGuarantees />);

    expect(screen.getByText(/01 · Full Asset Ownership/i)).toBeInTheDocument();
    expect(screen.getByText(/02 · Milestone Sign-Off Control/i)).toBeInTheDocument();
    expect(screen.getByText(/03 · POPIA & Enterprise Confidentiality/i)).toBeInTheDocument();
    expect(screen.getByText(/04 · Clean Handover & Zero Lock-In/i)).toBeInTheDocument();

    const firstQuestion = screen.getByRole('button', { name: /why are service prices 90% lower/i });
    const secondQuestion = screen.getByRole('button', { name: /who owns the software, source code, and intellectual property/i });

    expect(firstQuestion).toHaveAttribute('aria-expanded', 'true');
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'false');

    await user.click(secondQuestion);
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'false');
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'true');

    await user.click(screen.getByTestId('copy-executive-summary-btn'));
    expect(writeText).toHaveBeenCalledOnce();
    expect(screen.getByText(/copied to clipboard/i)).toBeInTheDocument();
  });
});

describe('Emergence full route new sections & Pazogen showcase', () => {
  it('renders #roi, #faq, preserved Pazogen heading/iframe, and interactive showcase tabs', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/emergence']}>
        <Emergence />
      </MemoryRouter>
    );

    expect(screen.getByTestId('emergence-roi-simulator')).toBeInTheDocument();
    expect(screen.getByTestId('emergence-faq-guarantees')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Pazogen' })).toBeInTheDocument();
    expect(screen.getByTitle('Live preview of the Pazogen website')).toBeInTheDocument();

    const pazogenTabs = within(screen.getByRole('tablist', { name: /pazogen preview modes/i }));
    const experienceTab = pazogenTabs.getByRole('tab', { name: /modernized experience/i });
    const overviewTab = pazogenTabs.getByRole('tab', { name: /overview & impact/i });
    await user.click(experienceTab);
    expect(experienceTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Industrial Solution Finder/i)).toBeInTheDocument();

    await user.click(overviewTab);
    expect(overviewTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Clean engineering authority built to win industrial trust/i)).toBeInTheDocument();
  });
});

describe('Institute landing page Member ID gate & commercial CTA', () => {
  beforeEach(() => {
    localStorage.removeItem(EMERGENCE_MEMBER_STORAGE_KEY);
  });

  it('displays a non-dismissible Member ID gate with a prominent commercial link to /emergence', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Index />
      </MemoryRouter>
    );

    const dialog = screen.getByTestId('institute-member-gate-modal');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText(/OPEN FOR BUSINESS · SAINPSE EMERGENCE/i)).toBeInTheDocument();

    const commercialCta = within(dialog).getByTestId('institute-gate-commercial-cta');
    expect(commercialCta).toHaveAttribute('href', '/emergence');
    expect(commercialCta).toHaveTextContent(/explore sainpse emergence/i);
  });

  it('rejects invalid Member IDs and unlocks the Institute landing page for valid credentials', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <Index />
      </MemoryRouter>
    );

    const dialog = screen.getByTestId('institute-member-gate-modal');
    const input = within(dialog).getByTestId('institute-gate-member-input');

    await user.type(input, 'WRONG-ID');
    await user.click(within(dialog).getByTestId('institute-gate-submit'));
    expect(within(dialog).getByRole('alert')).toHaveTextContent(/invalid member id/i);
    expect(screen.getByTestId('institute-member-gate-modal')).toBeInTheDocument();

    await user.clear(input);
    await user.type(input, 'snp-fd-0001');
    await user.click(within(dialog).getByTestId('institute-gate-submit'));

    await waitFor(() => {
      expect(screen.queryByTestId('institute-member-gate-modal')).not.toBeInTheDocument();
    });
    expect(localStorage.getItem(EMERGENCE_MEMBER_STORAGE_KEY)).toBe('SNP-FD-0001');
  });

  it('gates Exchange (/tools) and Field Lab (/education) until a valid Member ID is stored', () => {
    const toolsView = render(
      <MemoryRouter initialEntries={['/tools']}>
        <Tools />
      </MemoryRouter>
    );
    expect(screen.getByTestId('institute-member-gate-modal')).toBeInTheDocument();
    expect(screen.getByTestId('institute-gate-commercial-cta')).toHaveAttribute('href', '/emergence');
    toolsView.unmount();

    const educationView = render(
      <MemoryRouter initialEntries={['/education']}>
        <Education />
      </MemoryRouter>
    );
    expect(screen.getByTestId('institute-member-gate-modal')).toBeInTheDocument();
    expect(screen.getByTestId('institute-gate-commercial-cta')).toHaveAttribute('href', '/emergence');
    educationView.unmount();

    localStorage.setItem(EMERGENCE_MEMBER_STORAGE_KEY, 'SNP-FD-0001');

    const unlockedToolsView = render(
      <MemoryRouter initialEntries={['/tools']}>
        <Tools />
      </MemoryRouter>
    );
    expect(screen.queryByTestId('institute-member-gate-modal')).not.toBeInTheDocument();
    unlockedToolsView.unmount();

    render(
      <MemoryRouter initialEntries={['/education']}>
        <Education />
      </MemoryRouter>
    );
    expect(screen.queryByTestId('institute-member-gate-modal')).not.toBeInTheDocument();
  });

  it('updates the capability readout when selecting interactive Emergence chips', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <Index />
      </MemoryRouter>
    );

    const dialog = screen.getByTestId('institute-member-gate-modal');
    expect(within(dialog).getByTestId('institute-gate-capability-detail')).toHaveTextContent(
      /production web & mobile platforms/i
    );

    await user.click(within(dialog).getByTestId('institute-gate-chip-roi'));
    await waitFor(() => {
      expect(within(dialog).getByTestId('institute-gate-capability-detail')).toHaveTextContent(
        /interactive cost, timeline, and roi estimator/i
      );
    });
  });

  it('switches between Member ID login and Join Institute application flow', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <Index />
      </MemoryRouter>
    );

    const dialog = screen.getByTestId('institute-member-gate-modal');
    const joinTab = within(dialog).getByTestId('institute-gate-tab-join');
    const loginTab = within(dialog).getByTestId('institute-gate-tab-login');

    expect(loginTab).toHaveAttribute('aria-selected', 'true');
    await user.click(joinTab);
    expect(joinTab).toHaveAttribute('aria-selected', 'true');

    const joinCta = await within(dialog).findByTestId('institute-gate-join-cta');
    await user.click(joinCta);

    expect(
      await screen.findByRole('dialog', { name: /we do not accept applications at the moment/i })
    ).toBeInTheDocument();
  });
});

describe('AaddCampaign Page (/aadd)', () => {
  it('renders the 6-month AADD campaign story, 90% price comparison, and no ungated Institute link', () => {
    render(
      <MemoryRouter initialEntries={['/aadd']}>
        <AaddCampaign />
      </MemoryRouter>
    );

    const page = screen.getByTestId('aadd-campaign-page');
    expect(page).toBeInTheDocument();
    expect(screen.getAllByText(/ai-assisted development discount/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: /90% off engineering/i })).toBeInTheDocument();
    expect(screen.getAllByText(/15 Nov 2026 – 15 May 2027/i).length).toBeGreaterThan(0);

    // Default preset / calculator numbers shown with Before AADD vs Now comparison
    expect(screen.getAllByText(/R 83,000 – R 100,000/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/R 830,000 – R 1,004,000/i).length).toBeGreaterThan(0);

    // Ensure gated Institute route is not linked directly
    const links = Array.from(page.querySelectorAll('a'));
    const rootLink = links.find((a) => a.getAttribute('href') === '/');
    expect(rootLink).toBeUndefined();
  });

  it('switches tier comparison cards on interaction', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/aadd']}>
        <AaddCampaign />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /4 wks\s*mvp build/i }));
    await waitFor(() => {
      expect(screen.getAllByText(/R 14,000 – R 17,000/i).length).toBeGreaterThan(0);
      expect(screen.getAllByText(/R 144,000 – R 175,000/i).length).toBeGreaterThan(0);
    });
  });
});
