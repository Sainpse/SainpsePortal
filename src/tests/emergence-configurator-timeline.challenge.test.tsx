/**
 * ============================================================================
 * EMPIRICAL ADVERSARIAL CHALLENGER SUITE:
 * EmergenceConfigurator & EmergenceTimeline (Milestone 3)
 * ============================================================================
 *
 * Verifies all adversarial challenge specifications:
 * 1. Configurator Challenge:
 *    - Module selection: 5 commercial modules switch cleanly with full data sync
 *    - Deliverables checklist: toggling deliverables updates included list; edge case of unchecking all deliverables (does not crash, message reflects "Custom Scope", button labels reflect state)
 *    - Custom notes: special characters (&, <, >, ", ', newlines, emoji 🚀🧠) safely encoded, URI parsing verified, decoded text matches byte-for-byte
 *    - WhatsApp CTA: Section 5.2.2 format routed strictly to South African number 27749442626
 * 2. Timeline Challenge:
 *    - Phase navigation: 5 sequential roadmap phases (Discovery -> Synthesis -> Architecture -> Incubation -> Market Launch)
 *    - Progress track line: scales 0% -> 25% -> 50% -> 75% -> 100%
 *    - Keyboard accessibility: ArrowLeft clamp 0, ArrowRight clamp 4, Home sets 0, End sets 4
 *    - Governance gates: criteria text displayed for every phase
 *    - WhatsApp CTA: Section 5.2.3 format routed strictly to South African number 27749442626
 * ============================================================================
 */

import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import { EmergenceConfigurator } from '../components/EmergenceConfigurator';
import { EmergenceTimeline } from '../components/EmergenceTimeline';
import {
  COMMERCIAL_MODULES,
  ROADMAP_PHASES,
  buildConfiguratorWhatsAppMessage,
  buildConfiguratorWhatsAppUrl,
  buildTimelineWhatsAppMessage,
  buildTimelineWhatsAppUrl,
  normalizeWhatsAppNumber,
  isValidWhatsAppNumber,
  type ConfiguratorModuleId,
} from '../types/emergence';

const CANONICAL_PHONE = '27749442626';

describe('CHALLENGER SUITE: EmergenceConfigurator.tsx', () => {
  let openSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
  });

  afterEach(() => {
    openSpy.mockRestore();
  });

  describe('1. Module Selection State Transitions', () => {
    it('initializes with default module (rapid-prototyping) and renders all 5 module tabs', () => {
      render(<EmergenceConfigurator />);

      const tabs = screen.getAllByRole('tab');
      expect(tabs).toHaveLength(5);

      const activeTab = screen.getByRole('tab', { selected: true });
      expect(activeTab).toHaveTextContent(/New Product & App Launch/i);

      // Verify active panel content
      expect(screen.getByText('POPULAR · FAST TIME TO MARKET')).toBeInTheDocument();
      expect(screen.getByText(/Fast, Reliable First Version/i)).toBeInTheDocument();
      expect(screen.getByText('2–4 Weeks')).toBeInTheDocument();
    });

    it('accepts initialModuleId prop to start on a non-default module (e.g. regulatory-clearance)', () => {
      render(<EmergenceConfigurator initialModuleId="regulatory-clearance" />);

      const activeTab = screen.getByRole('tab', { selected: true });
      expect(activeTab).toHaveTextContent(/Security & POPIA Compliance/i);
      expect(screen.getByText('POPIA & ENTERPRISE SECURITY')).toBeInTheDocument();
      expect(screen.getByText(/Protect Your Business & Customers/i)).toBeInTheDocument();
    });

    it('switches cleanly through all 5 modules and updates telemetry, deliverables and squad makeup', () => {
      const onSelectModule = vi.fn();
      render(<EmergenceConfigurator onSelectModule={onSelectModule} />);

      COMMERCIAL_MODULES.forEach((mod) => {
        const tab = screen.getByRole('tab', { name: new RegExp(mod.label, 'i') });
        fireEvent.click(tab);

        // Verify callback
        expect(onSelectModule).toHaveBeenCalledWith(mod);

        // Verify tab is selected
        expect(tab).toHaveAttribute('aria-selected', 'true');

        // Verify eyebrow and telemetry badge
        expect(screen.getByText(mod.telemetryBadge)).toBeInTheDocument();
        expect(screen.getByText(mod.eyebrow)).toBeInTheDocument();
        expect(screen.getByText(mod.squad)).toBeInTheDocument();
        expect(screen.getByText(mod.timeline)).toBeInTheDocument();

        // Verify all deliverables for this module are rendered
        mod.deliverables.forEach((deliv) => {
          expect(screen.getByText(deliv)).toBeInTheDocument();
        });
      });

      expect(onSelectModule).toHaveBeenCalledTimes(5);
    });
  });

  describe('2. Deliverables Checklist & Empty State Edge Case', () => {
    it('allows toggling deliverables and updates button status labels between [INCLUDED] and [OPTIONAL]', () => {
      render(<EmergenceConfigurator initialModuleId="ip-incubation" />);

      const ipModule = COMMERCIAL_MODULES.find((m) => m.id === 'ip-incubation')!;
      const firstDeliverable = ipModule.deliverables[0];

      // Initial state: all deliverables are included
      const deliverableBtn = screen.getByRole('button', { name: new RegExp(firstDeliverable, 'i') });
      expect(deliverableBtn).toHaveTextContent('[INCLUDED]');

      // Toggle off
      fireEvent.click(deliverableBtn);
      expect(deliverableBtn).toHaveTextContent('[OPTIONAL]');

      // Toggle back on
      fireEvent.click(deliverableBtn);
      expect(deliverableBtn).toHaveTextContent('[INCLUDED]');
    });

    it('adversarial edge case: uncheck ALL deliverables without crashing, reflecting "Custom Scope"', () => {
      render(<EmergenceConfigurator initialModuleId="rapid-prototyping" />);

      const activeMod = COMMERCIAL_MODULES.find((m) => m.id === 'rapid-prototyping')!;
      
      // Uncheck every single deliverable
      activeMod.deliverables.forEach((item) => {
        const btn = screen.getByRole('button', { name: new RegExp(item, 'i') });
        fireEvent.click(btn);
        expect(btn).toHaveTextContent('[OPTIONAL]');
      });

      // WhatsApp CTA link should reflect empty deliverables as "Custom Scope"
      const ctaLink = screen.getByTestId('whatsapp-configurator-cta') as HTMLAnchorElement;
      const url = new URL(ctaLink.href);
      const textParam = url.searchParams.get('text') ?? '';

      expect(textParam).toContain('• Key Deliverables: Custom Scope');

      // Click the CTA to ensure no crash occurs
      fireEvent.click(ctaLink);
      expect(openSpy).toHaveBeenCalledTimes(1);
      const openedUrl = openSpy.mock.calls[0][0] as string;
      expect(openedUrl).toContain(encodeURIComponent('• Key Deliverables: Custom Scope'));
    });

    it('switching module resets deliverable selections back to default all-checked', () => {
      render(<EmergenceConfigurator initialModuleId="rapid-prototyping" />);

      const activeMod = COMMERCIAL_MODULES.find((m) => m.id === 'rapid-prototyping')!;
      const firstBtn = screen.getByRole('button', { name: new RegExp(activeMod.deliverables[0], 'i') });
      fireEvent.click(firstBtn);
      expect(firstBtn).toHaveTextContent('[OPTIONAL]');

      // Switch module to venture-scaling
      const ventureTab = screen.getByRole('tab', { name: /System Modernization & Scale/i });
      fireEvent.click(ventureTab);

      // Switch back to rapid-prototyping
      const rapidTab = screen.getByRole('tab', { name: /New Product & App Launch/i });
      fireEvent.click(rapidTab);

      // Verify deliverable is reset to [INCLUDED]
      const resetBtn = screen.getByRole('button', { name: new RegExp(activeMod.deliverables[0], 'i') });
      expect(resetBtn).toHaveTextContent('[INCLUDED]');
    });
  });

  describe('3. Custom Notes Special Characters & URI Safety', () => {
    it('safely encodes adversarial strings with &, <, >, ", \', newlines and emoji in WhatsApp URL', async () => {
      render(<EmergenceConfigurator initialModuleId="go-to-market" />);

      const textarea = screen.getByPlaceholderText(/Existing AWS environment/i);
      const adversarialText = 'Constraint: Budget & SLA < 99.99% > "Urgent" \'Q1 launch\'\nNew Line 2\nEmoji: 🚀🧠🔥';

      fireEvent.change(textarea, { target: { value: adversarialText } });

      const ctaLink = screen.getByTestId('whatsapp-configurator-cta') as HTMLAnchorElement;
      
      // Ensure the generated href is a valid, parseable URL
      expect(() => new URL(ctaLink.href)).not.toThrow();

      const parsedUrl = new URL(ctaLink.href);
      expect(parsedUrl.protocol).toBe('https:');
      expect(parsedUrl.hostname).toBe('wa.me');
      expect(parsedUrl.pathname).toBe(`/${CANONICAL_PHONE}`);

      const rawText = parsedUrl.searchParams.get('text');
      expect(rawText).not.toBeNull();

      // Verify that decoding the URI parameter returns exact adversarial text
      expect(rawText).toContain(`• Operational Notes: ${adversarialText}`);
      expect(rawText).toContain('🚀🧠🔥');
      expect(rawText).toContain('Budget & SLA < 99.99% > "Urgent" \'Q1 launch\'');
    });

    it('pure function test: buildConfiguratorWhatsAppMessage handles empty notes vs filled notes', () => {
      const mod = COMMERCIAL_MODULES[0];
      const withoutNotes = buildConfiguratorWhatsAppMessage({
        module: mod,
        checkedDeliverables: mod.deliverables,
      });
      expect(withoutNotes).not.toContain('• Operational Notes:');

      const withNotes = buildConfiguratorWhatsAppMessage({
        module: mod,
        checkedDeliverables: mod.deliverables,
        customNotes: '   SOC2 clearance needed   ',
      });
      expect(withNotes).toContain('• Operational Notes: SOC2 clearance needed');
    });
  });

  describe('4. WhatsApp CTA Compliance (Section 5.2.2)', () => {
    it('routes CTA strictly to canonical South African number 27749442626 and matches Section 5.2.2 schema', () => {
      render(<EmergenceConfigurator initialModuleId="ip-incubation" />);

      const ctaLink = screen.getByTestId('whatsapp-configurator-cta') as HTMLAnchorElement;
      expect(ctaLink.href).toMatch(new RegExp(`^https://wa\\.me/${CANONICAL_PHONE}\\?text=`));

      const parsedUrl = new URL(ctaLink.href);
      const text = parsedUrl.searchParams.get('text') ?? '';

      // Verify Section 5.2.2 exact schema elements:
      expect(text).toContain('Hello Sainpse Emergence — I would like to inquire about the Custom AI & Smart Automation module:');
      expect(text).toContain('• Selected Module: Custom AI & Smart Automation');
      expect(text).toContain('• Key Deliverables: Custom AI Workflow or Assistant, Secure Connection to Company Data, Accuracy & ROI Review Report');
      expect(text).toContain('• Squad Allocation: 1 Lead AI Specialist, 1 Senior Software Architect');
      expect(text).toContain('• Target Horizon: 3–6 Weeks');
      expect(text).toContain('Please share squad availability and the next briefing steps.');
      expect(text).toContain('Source: sainpse.co.za/emergence#configurator');

      // Click trigger opens with correct window target and features
      fireEvent.click(ctaLink);
      expect(openSpy).toHaveBeenCalledWith(ctaLink.href, '_blank', 'noopener,noreferrer');
    });

    it('triggers calculator jump callback when "Simulate Budget in Calculator" is clicked', () => {
      const onOpenCalculator = vi.fn();
      render(<EmergenceConfigurator onOpenCalculator={onOpenCalculator} />);

      const jumpBtn = screen.getByTestId('jump-to-calculator-cta');
      fireEvent.click(jumpBtn);

      expect(onOpenCalculator).toHaveBeenCalledTimes(1);
    });
  });
});

describe('CHALLENGER SUITE: EmergenceTimeline.tsx', () => {
  let openSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
  });

  afterEach(() => {
    openSpy.mockRestore();
  });

  describe('1. Phase Navigation & Step Boundaries', () => {
    it('initializes on Phase 01 by default with correct metadata', () => {
      render(<EmergenceTimeline />);

      expect(screen.getByText('STEP 01 OF 05')).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent(/Understand Your Business & Goals/i);
      expect(screen.getByText('Weeks 1–2')).toBeInTheDocument();
      expect(screen.getByText('STEP 01 · ALIGNMENT')).toBeInTheDocument();
      expect(screen.getByText('STEP 1')).toBeInTheDocument();
    });

    it('safely clamps out-of-range initialPhaseIndex (-5 -> 0, 10 -> 4)', () => {
      const { unmount } = render(<EmergenceTimeline initialPhaseIndex={-5} />);
      expect(screen.getByText('STEP 01 OF 05')).toBeInTheDocument();
      unmount();

      render(<EmergenceTimeline initialPhaseIndex={10} />);
      expect(screen.getByText('STEP 05 OF 05')).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent(/Smooth Launch, Handover & Support/i);
    });

    it('allows sequential and arbitrary navigation through all 5 phases with onPhaseChange callback', () => {
      const onPhaseChange = vi.fn();
      render(<EmergenceTimeline onPhaseChange={onPhaseChange} />);

      ROADMAP_PHASES.forEach((phase, idx) => {
        const stepBtn = screen.getByTestId(`phase-step-btn-${idx}`);
        fireEvent.click(stepBtn);

        expect(onPhaseChange).toHaveBeenCalledWith(phase, idx);
        expect(screen.getByText(`STEP 0${idx + 1} OF 05`)).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent(phase.title);
        expect(screen.getByText(phase.telemetryBadge)).toBeInTheDocument();
        expect(screen.getByText(phase.governanceGate)).toBeInTheDocument();
        expect(screen.getByText(phase.squadRole)).toBeInTheDocument();

        // Deliverables
        phase.deliverables.forEach((item) => {
          expect(screen.getByText(item)).toBeInTheDocument();
        });
      });

      expect(onPhaseChange).toHaveBeenCalledTimes(5);
    });

    it('handles previous and next buttons and disables them at boundaries', () => {
      render(<EmergenceTimeline />);

      const prevBtn = screen.getByTestId('timeline-prev-btn');
      const nextBtn = screen.getByTestId('timeline-next-btn');

      // Phase 01: prev should be disabled
      expect(prevBtn).toBeDisabled();
      expect(nextBtn).toBeEnabled();

      // Click next -> Phase 02
      fireEvent.click(nextBtn);
      expect(screen.getByText('STEP 02 OF 05')).toBeInTheDocument();
      expect(prevBtn).toBeEnabled();

      // Advance to Phase 05
      fireEvent.click(nextBtn);
      fireEvent.click(nextBtn);
      fireEvent.click(nextBtn);
      expect(screen.getByText('STEP 05 OF 05')).toBeInTheDocument();

      // Phase 05: next should be disabled
      expect(nextBtn).toBeDisabled();
      expect(prevBtn).toBeEnabled();

      // Click prev -> Phase 04
      fireEvent.click(prevBtn);
      expect(screen.getByText('STEP 04 OF 05')).toBeInTheDocument();
    });
  });

  describe('2. Progress Track Line Scaling (0% to 100%)', () => {
    it('computes exact progress line width for each phase (0%, 25%, 50%, 75%, 100%)', () => {
      const { container } = render(<EmergenceTimeline />);

      const expectedPercentages = [0, 25, 50, 75, 100];

      expectedPercentages.forEach((pct, idx) => {
        const stepBtn = screen.getByTestId(`phase-step-btn-${idx}`);
        fireEvent.click(stepBtn);

        // Find the progress line element inside the desktop stepper rail
        const railTrack = container.querySelector('.hidden.md\\:block .absolute .h-full');
        expect(railTrack).not.toBeNull();
        expect(railTrack).toHaveStyle(`width: ${pct}%`);
      });
    });
  });

  describe('3. Keyboard Accessibility Stress-Testing', () => {
    it('handles ArrowRight, ArrowLeft, Home, and End with boundary clamping', () => {
      render(<EmergenceTimeline />);

      const container = screen.getByTestId('emergence-timeline');
      expect(container).toHaveAttribute('tabIndex', '0');

      // Initial: Phase 01 (index 0)
      // Test ArrowLeft clamping on index 0 (should remain 0)
      fireEvent.keyDown(container, { key: 'ArrowLeft' });
      expect(screen.getByText('STEP 01 OF 05')).toBeInTheDocument();

      // Test ArrowRight -> Phase 02
      fireEvent.keyDown(container, { key: 'ArrowRight' });
      expect(screen.getByText('STEP 02 OF 05')).toBeInTheDocument();

      // Test End -> jumps to Phase 05 (index 4)
      fireEvent.keyDown(container, { key: 'End' });
      expect(screen.getByText('STEP 05 OF 05')).toBeInTheDocument();

      // Test ArrowRight clamping on index 4 (should remain 4)
      fireEvent.keyDown(container, { key: 'ArrowRight' });
      expect(screen.getByText('STEP 05 OF 05')).toBeInTheDocument();

      // Test ArrowLeft from Phase 05 -> Phase 04
      fireEvent.keyDown(container, { key: 'ArrowLeft' });
      expect(screen.getByText('STEP 04 OF 05')).toBeInTheDocument();

      // Test Home -> jumps back to Phase 01 (index 0)
      fireEvent.keyDown(container, { key: 'Home' });
      expect(screen.getByText('STEP 01 OF 05')).toBeInTheDocument();
    });
  });

  describe('4. Governance Gate Verification', () => {
    it('verifies all 5 governance gate criteria text strings display correctly', () => {
      render(<EmergenceTimeline />);

      const expectedGates = [
        'Alignment Sign-Off: We agree on the exact problem worth solving and the business value it will create.',
        'Blueprint Sign-Off: You approve the screen designs, scope, and timeline before development begins.',
        'Quality Sign-Off: Your team tests the working software and confirms it fits your daily workflow.',
        'Launch Readiness Sign-Off: All quality, speed, and security checks pass with zero open issues.',
        'Partnership Promise: Your system is live, your team is confident, and your business owns 100% of the asset.',
      ];

      expectedGates.forEach((gateText, idx) => {
        const stepBtn = screen.getByTestId(`phase-step-btn-${idx}`);
        fireEvent.click(stepBtn);
        expect(screen.getByText(gateText)).toBeInTheDocument();
      });
    });
  });

  describe('5. WhatsApp CTA Compliance (Section 5.2.3)', () => {
    it('routes CTA strictly to canonical South African number 27749442626 and matches Section 5.2.3 schema', () => {
      render(<EmergenceTimeline initialPhaseIndex={2} />); // Phase 03: Build in Weekly Visible Steps

      const ctaLink = screen.getByTestId('whatsapp-timeline-cta') as HTMLAnchorElement;
      expect(ctaLink.href).toMatch(new RegExp(`^https://wa\\.me/${CANONICAL_PHONE}\\?text=`));

      const parsedUrl = new URL(ctaLink.href);
      const text = parsedUrl.searchParams.get('text') ?? '';

      // Verify Section 5.2.3 exact schema elements:
      expect(text).toContain('Hello Sainpse Emergence — I am interested in Phase 03: Build in Weekly Visible Steps (Weeks 5–8):');
      expect(text).toContain('• Milestone: Build in Weekly Visible Steps');
      expect(text).toContain('• Key Outputs: Live Test Environment You Can Click Through, Core Business Features & Integrations, Weekly Progress Demos & Updates, Performance & Reporting Dashboard');
      expect(text).toContain('• Governance Gate: Quality Sign-Off: Your team tests the working software and confirms it fits your daily workflow.');
      expect(text).toContain('I would like to schedule a session to review our systems for this phase.');
      expect(text).toContain('Source: sainpse.co.za/emergence#timeline');

      // Click trigger opens with correct window target and features
      fireEvent.click(ctaLink);
      expect(openSpy).toHaveBeenCalledWith(ctaLink.href, '_blank', 'noopener,noreferrer');
    });

    it('verifies dynamic CTA button text reflects active phase name', () => {
      render(<EmergenceTimeline initialPhaseIndex={0} />);

      expect(screen.getByTestId('whatsapp-timeline-cta')).toHaveTextContent('Inquire about Phase 01 via WhatsApp');

      const nextBtn = screen.getByTestId('timeline-next-btn');
      fireEvent.click(nextBtn);
      expect(screen.getByTestId('whatsapp-timeline-cta')).toHaveTextContent('Inquire about Phase 02 via WhatsApp');
    });

    it('pure function test: buildTimelineWhatsAppUrl handles all 5 phases correctly', () => {
      ROADMAP_PHASES.forEach((phase) => {
        const url = buildTimelineWhatsAppUrl(CANONICAL_PHONE, phase);
        expect(url).not.toBeNull();
        expect(url).toMatch(new RegExp(`^https://wa\\.me/${CANONICAL_PHONE}\\?text=`));

        const parsed = new URL(url!);
        const text = parsed.searchParams.get('text')!;
        expect(text).toContain(phase.phase);
        expect(text).toContain(phase.title);
        expect(text).toContain(phase.governanceGate);
      });
    });
  });
});
