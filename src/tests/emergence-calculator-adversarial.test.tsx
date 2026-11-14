import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  calculateProjectEstimate,
  buildCalculatorWhatsAppMessage,
  buildCalculatorWhatsAppUrl,
  isValidWhatsAppNumber,
  normalizeWhatsAppNumber,
  BASE_ENGINEER_WEEK_RATE_ZAR,
  USD_BENCHMARK_RATE,
  TIMELINE_OPTIONS,
  SQUAD_OPTIONS,
  COMPLEXITY_OPTIONS,
  ADDON_OPTIONS,
  CALCULATOR_PRESETS,
  type CalculatorState,
} from '../types/emergence';
import EmergenceCalculator from '../components/EmergenceCalculator';

describe('EmergenceCalculator — Adversarial Mathematical & Boundary Suite', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_WHATSAPP_NUMBER', '27749442626');
  });

  describe('1. Mathematical Forecasting Constants & Precision', () => {
    it('verifies commercial benchmark constants strictly match contract', () => {
      expect(BASE_ENGINEER_WEEK_RATE_ZAR).toBe(38000);
      expect(USD_BENCHMARK_RATE).toBe(18.5);
    });

    it('verifies addon catalog costs and billing types match specifications', () => {
      const cicd = ADDON_OPTIONS.find((a) => a.id === 'ci-cd');
      const telemetry = ADDON_OPTIONS.find((a) => a.id === 'telemetry');
      const security = ADDON_OPTIONS.find((a) => a.id === 'security');
      const aiAgent = ADDON_OPTIONS.find((a) => a.id === 'ai-agent');

      expect(cicd?.baseCost).toBe(45000);
      expect(cicd?.isMonthly).toBeFalsy();

      expect(telemetry?.baseCost).toBe(35000);
      expect(telemetry?.isMonthly).toBe(true);

      expect(security?.baseCost).toBe(60000);
      expect(security?.isMonthly).toBeFalsy();

      expect(aiAgent?.baseCost).toBe(55000);
      expect(aiAgent?.isMonthly).toBeFalsy();
    });

    it('empirically verifies monthly telemetry scaling across varied timelines', () => {
      const testCases = [
        { weeks: 1, expectedMonths: 1, expectedCost: 35000 },
        { weeks: 2, expectedMonths: 1, expectedCost: 35000 },
        { weeks: 4, expectedMonths: 1, expectedCost: 35000 },
        { weeks: 6, expectedMonths: 2, expectedCost: 70000 },
        { weeks: 8, expectedMonths: 2, expectedCost: 70000 },
        { weeks: 10, expectedMonths: 3, expectedCost: 105000 },
        { weeks: 12, expectedMonths: 3, expectedCost: 105000 },
        { weeks: 16, expectedMonths: 4, expectedCost: 140000 },
        { weeks: 20, expectedMonths: 5, expectedCost: 175000 },
        { weeks: 24, expectedMonths: 6, expectedCost: 210000 },
      ];

      for (const { weeks, expectedCost } of testCases) {
        const result = calculateProjectEstimate({
          weeks,
          specialists: 2,
          complexity: 1.0,
          selectedAddons: ['telemetry'],
        });
        expect(result.addonTotalZAR).toBe(expectedCost);
      }
    });

    it('verifies contingency bands [-5%, +15%] are strictly rounded to nearest R1,000', () => {
      // Test 50 random variations of parameters
      for (let w = 4; w <= 24; w += 4) {
        for (const spec of [2, 4, 6]) {
          for (const comp of [1.0, 1.35, 1.75]) {
            const outputs = calculateProjectEstimate({
              weeks: w,
              specialists: spec,
              complexity: comp,
              selectedAddons: ['ci-cd', 'security'],
            });

            // Must be exact multiple of 1,000
            expect(outputs.minBudgetZAR % 1000).toBe(0);
            expect(outputs.maxBudgetZAR % 1000).toBe(0);

            // Min budget must be within 1,000 rand of calculatedEstimate * 0.95
            const rawMin = outputs.calculatedEstimateZAR * 0.95;
            expect(Math.abs(outputs.minBudgetZAR - rawMin)).toBeLessThanOrEqual(500);

            // Max budget must be within 1,000 rand of calculatedEstimate * 1.15
            const rawMax = outputs.calculatedEstimateZAR * 1.15;
            expect(Math.abs(outputs.maxBudgetZAR - rawMax)).toBeLessThanOrEqual(500);
          }
        }
      }
    });

    it('verifies USD benchmark rate conversion is rounded to nearest $100', () => {
      const outputs = calculateProjectEstimate({
        weeks: 8,
        specialists: 4,
        complexity: 1.35,
        selectedAddons: ['ci-cd', 'security'],
      });

      expect(outputs.minBudgetUSD % 100).toBe(0);
      expect(outputs.maxBudgetUSD % 100).toBe(0);

      const expectedMinUSD = Math.round((outputs.minBudgetZAR / 18.5) / 100) * 100;
      const expectedMaxUSD = Math.round((outputs.maxBudgetZAR / 18.5) / 100) * 100;

      expect(outputs.minBudgetUSD).toBe(expectedMinUSD);
      expect(outputs.maxBudgetUSD).toBe(expectedMaxUSD);
    });

    it('verifies velocity acceleration factor clamp between 2.8x and 4.2x', () => {
      // Lower bound clamp test (adversarially low values)
      const lowState: CalculatorState = {
        weeks: 4,
        specialists: 1, // abnormally low
        complexity: 0.5, // abnormally low
        selectedAddons: [],
      };
      const lowOutputs = calculateProjectEstimate(lowState);
      expect(lowOutputs.accelerationFactor).toBe(2.8);

      // Baseline standard (2 specialists, 1.0x complexity)
      const baseOutputs = calculateProjectEstimate({
        weeks: 4,
        specialists: 2,
        complexity: 1.0,
        selectedAddons: [],
      });
      expect(baseOutputs.accelerationFactor).toBe(2.8);

      // Mid-tier standard (4 specialists, 1.35x complexity)
      const midOutputs = calculateProjectEstimate({
        weeks: 8,
        specialists: 4,
        complexity: 1.35,
        selectedAddons: ['ci-cd', 'security'],
      });
      // 2.8 + (4-2)*0.20 + (1.35-1.0)*0.40 = 2.8 + 0.40 + 0.14 = 3.34 -> 3.3
      expect(midOutputs.accelerationFactor).toBe(3.3);

      // Upper tier standard (6 specialists, 1.75x complexity)
      const highOutputs = calculateProjectEstimate({
        weeks: 16,
        specialists: 6,
        complexity: 1.75,
        selectedAddons: ['ci-cd', 'telemetry', 'security', 'ai-agent'],
      });
      // 2.8 + 4*0.20 + 0.75*0.40 = 2.8 + 0.8 + 0.3 = 3.9
      expect(highOutputs.accelerationFactor).toBe(3.9);

      // Upper bound clamp test (adversarially extreme values)
      const extremeOutputs = calculateProjectEstimate({
        weeks: 24,
        specialists: 10,
        complexity: 2.5,
        selectedAddons: [],
      });
      // raw = 2.8 + 8*0.2 + 1.5*0.4 = 2.8 + 1.6 + 0.6 = 5.0 -> clamped to 4.2
      expect(extremeOutputs.accelerationFactor).toBe(4.2);
    });

    it('verifies 42.6% capital savings calculation mechanics', () => {
      const outputs = calculateProjectEstimate({
        weeks: 8,
        specialists: 4,
        complexity: 1.35,
        selectedAddons: ['ci-cd', 'security'],
      });

      expect(outputs.capitalSavingsPercent).toBe(42.6);
      expect(outputs.capitalSavingsZAR % 1000).toBe(0);

      // traditionalBaseline = calculatedEstimate / (1 - 0.426)
      // capitalSavings = traditionalBaseline - calculatedEstimate
      // savings / traditionalBaseline should equal exactly 0.426
      const calculatedEst = outputs.calculatedEstimateZAR;
      const traditionalBaseline = calculatedEst / (1 - 0.426);
      const exactSavings = traditionalBaseline - calculatedEst;
      const roundedSavings = Math.round(exactSavings / 1000) * 1000;
      expect(outputs.capitalSavingsZAR).toBe(roundedSavings);
    });
  });

  describe('2. Boundary Testing: Extreme Calibration Extremes', () => {
    it('verifies absolute minimum boundary: 4 weeks, 2 specialists, 1.0x, 0 addons', () => {
      const minOutputs = calculateProjectEstimate({
        weeks: 4,
        specialists: 2,
        complexity: 1.0,
        selectedAddons: [],
      });

      // 2 * 4 * 38,000 * 1.0 = 304,000
      expect(minOutputs.squadCoreCostZAR).toBe(304000);
      expect(minOutputs.addonTotalZAR).toBe(0);
      expect(minOutputs.calculatedEstimateZAR).toBe(304000);

      // Contingency [-5%, +15%]
      // 304,000 * 0.95 = 288,800 -> 289,000
      // 304,000 * 1.15 = 349,600 -> 350,000
      expect(minOutputs.minBudgetZAR).toBe(289000);
      expect(minOutputs.maxBudgetZAR).toBe(350000);

      // USD:
      // 289,000 / 18.5 = 15,621.62 -> 15,600
      // 350,000 / 18.5 = 18,918.91 -> 18,900
      expect(minOutputs.minBudgetUSD).toBe(15600);
      expect(minOutputs.maxBudgetUSD).toBe(18900);

      expect(minOutputs.accelerationFactor).toBe(2.8);
      // Traditional baseline: 304,000 / 0.574 = 529,616.72 -> savings = 225,616.72 -> 226,000
      expect(minOutputs.capitalSavingsZAR).toBe(226000);
    });

    it('verifies absolute maximum boundary: 24 weeks, 6 specialists, 1.75x, all 4 addons', () => {
      const maxOutputs = calculateProjectEstimate({
        weeks: 24,
        specialists: 6,
        complexity: 1.75,
        selectedAddons: ['ci-cd', 'telemetry', 'security', 'ai-agent'],
      });

      // 6 * 24 * 38,000 * 1.75 = 144 * 38,000 * 1.75 = 5,472,000 * 1.75 = 9,576,000
      expect(maxOutputs.squadCoreCostZAR).toBe(9576000);

      // Addons:
      // ci-cd: 45,000
      // telemetry (24 wks = 6 months): 35,000 * 6 = 210,000
      // security: 60,000
      // ai-agent: 55,000
      // total = 370,000
      expect(maxOutputs.addonTotalZAR).toBe(370000);
      expect(maxOutputs.calculatedEstimateZAR).toBe(9576000 + 370000); // 9,946,000

      // Contingency [-5%, +15%]
      // 9,946,000 * 0.95 = 9,448,700 -> 9,449,000
      // 9,946,000 * 1.15 = 11,437,900 -> 11,438,000
      expect(maxOutputs.minBudgetZAR).toBe(9449000);
      expect(maxOutputs.maxBudgetZAR).toBe(11438000);

      // USD:
      // 9,449,000 / 18.5 = 510,756.75 -> 510,800
      // 11,438,000 / 18.5 = 618,270.27 -> 618,300
      expect(maxOutputs.minBudgetUSD).toBe(510800);
      expect(maxOutputs.maxBudgetUSD).toBe(618300);

      expect(maxOutputs.accelerationFactor).toBe(3.9);

      // Capital savings: 9,946,000 / 0.574 = 17,327,526.13 -> savings = 7,381,526.13 -> 7,382,000
      expect(maxOutputs.capitalSavingsZAR).toBe(7382000);
    });

    it('verifies boundary clamping on timeline input changes in EmergenceCalculator', () => {
      render(<EmergenceCalculator />);

      const slider = screen.getByRole('slider', { name: /sprint timeline weeks/i });

      // Simulate out-of-range lower bound (< 4 weeks)
      fireEvent.change(slider, { target: { value: '-8' } });
      expect(screen.getByText('4 WEEKS')).toBeInTheDocument();

      // Simulate out-of-range upper bound (> 24 weeks)
      fireEvent.change(slider, { target: { value: '99' } });
      expect(screen.getByText('24 WEEKS')).toBeInTheDocument();

      // Simulate non-numeric input (HTML5 range input sanitizes to midpoint/step without NaN)
      fireEvent.change(slider, { target: { value: 'not-a-number' } });
      expect(screen.queryByText(/NaN/i)).not.toBeInTheDocument();
      expect(screen.getByText(/^(8|12|14|16) WEEKS$/)).toBeInTheDocument();
    });

    it('verifies resilient handling of unrecognized addon IDs in calculateProjectEstimate', () => {
      const outputs = calculateProjectEstimate({
        weeks: 8,
        specialists: 4,
        complexity: 1.0,
        selectedAddons: ['invalid-addon-id', 'unknown-service'],
      });

      expect(outputs.addonTotalZAR).toBe(0);
      expect(outputs.calculatedEstimateZAR).toBe(outputs.squadCoreCostZAR);
    });
  });

  describe('3. Presets & UI State Synchronization', () => {
    it('applies all 3 presets with exact parameters and reactive UI update', async () => {
      const user = userEvent.setup();
      render(<EmergenceCalculator />);

      // 1. Focused Prototype / MVP
      await user.click(screen.getByRole('button', { name: /focused prototype \/ mvp/i }));
      expect(screen.getByText('4 WEEKS')).toBeInTheDocument();
      expect(screen.getByText('2 SPECIALISTS')).toBeInTheDocument();
      expect(screen.getByText('1X MULTIPLIER')).toBeInTheDocument();
      expect(screen.getByText('0 SELECTED')).toBeInTheDocument();
      expect(screen.getByText(/2.8x velocity/i)).toBeInTheDocument();
      expect(screen.getAllByText(/R 289,000 – R 350,000/i).length).toBeGreaterThan(0);

      // 2. Full Business Solution
      await user.click(screen.getByRole('button', { name: /full business solution/i }));
      expect(screen.getByText('8 WEEKS')).toBeInTheDocument();
      expect(screen.getByText('4 SPECIALISTS')).toBeInTheDocument();
      expect(screen.getByText('1.35X MULTIPLIER')).toBeInTheDocument();
      expect(screen.getByText('2 SELECTED')).toBeInTheDocument();
      expect(screen.getByText(/3.3x velocity/i)).toBeInTheDocument();
      expect(screen.getAllByText(/R 1,659,000 – R 2,009,000/i).length).toBeGreaterThan(0);

      // 3. Enterprise Platform & AI
      await user.click(screen.getByRole('button', { name: /enterprise platform & ai/i }));
      expect(screen.getByText('16 WEEKS')).toBeInTheDocument();
      expect(screen.getByText('6 SPECIALISTS')).toBeInTheDocument();
      expect(screen.getByText('1.75X MULTIPLIER')).toBeInTheDocument();
      expect(screen.getByText('4 SELECTED')).toBeInTheDocument();
      expect(screen.getByText(/3.9x velocity/i)).toBeInTheDocument();
      expect(screen.getAllByText(/R 6,350,000 – R 7,687,000/i).length).toBeGreaterThan(0);
    });

    it('clears active preset indicator when any manual parameter is modified', async () => {
      const user = userEvent.setup();
      render(<EmergenceCalculator />);

      // Initially active preset is Full Business Solution
      const augmentedPresetBtn = screen.getByRole('button', { name: /full business solution/i });
      expect(augmentedPresetBtn.className).toContain('border-[#f7d760]');

      // Switch weeks to 16 weeks manually
      await user.click(screen.getByRole('button', { name: /^16 weeks/i }));

      // Preset button must no longer have active border
      expect(augmentedPresetBtn.className).not.toContain('border-[#f7d760]');
    });

    it('toggles add-ons dynamically and reflects cost changes in live estimate and WhatsApp message', async () => {
      const user = userEvent.setup();
      render(<EmergenceCalculator />);

      // Default has 2 addons (ci-cd + security): R 1,659,000 – R 2,009,000
      expect(screen.getAllByText(/R 1,659,000 – R 2,009,000/i).length).toBeGreaterThan(0);

      // Toggle off Security (+R60,000 once-off)
      const securityBtn = screen.getByRole('button', { name: /popia & enterprise security review/i });
      await user.click(securityBtn);

      // Now only ci-cd (45k). Core: 1,641,600 + 45,000 = 1,686,600
      // min = 1,686,600 * 0.95 = 1,602,270 -> 1,602,000
      // max = 1,686,600 * 1.15 = 1,939,590 -> 1,940,000
      expect(screen.getAllByText(/R 1,602,000 – R 1,940,000/i).length).toBeGreaterThan(0);

      // Toggle Security back on
      await user.click(securityBtn);
      expect(screen.getAllByText(/R 1,659,000 – R 2,009,000/i).length).toBeGreaterThan(0);
    });

    it('fires onSimulationChange telemetry callback upon mount and parameter adjustments', async () => {
      const user = userEvent.setup();
      const onSimulationChange = vi.fn();

      render(<EmergenceCalculator onSimulationChange={onSimulationChange} />);

      // Initial mount trigger
      expect(onSimulationChange).toHaveBeenCalled();
      const [initialState, initialOutputs] = onSimulationChange.mock.calls[0];
      expect(initialState.weeks).toBe(8);
      expect(initialState.specialists).toBe(4);
      expect(initialOutputs.minBudgetZAR).toBe(1659000);

      // Adjust specialists to 2
      await user.click(screen.getByRole('button', { name: /^2 specialists/i }));
      const lastCall = onSimulationChange.mock.calls[onSimulationChange.mock.calls.length - 1];
      expect(lastCall[0].specialists).toBe(2);
    });
  });

  describe('4. WhatsApp Link Routing & Sanitization', () => {
    it('strictly routes to the canonical South African number 27749442626', () => {
      const state: CalculatorState = {
        weeks: 8,
        specialists: 4,
        complexity: 1.35,
        selectedAddons: ['ci-cd', 'security'],
      };
      const outputs = calculateProjectEstimate(state);

      // Test with international format variations
      const rawVariations = [
        '+27 74 944 2626',
        '27749442626',
        '+27 (74) 944-2626',
        '27 74 944 2626',
      ];

      for (const phone of rawVariations) {
        const url = buildCalculatorWhatsAppUrl(phone, { state, outputs });
        expect(url).not.toBeNull();
        expect(url).toMatch(/^https:\/\/wa\.me\/27749442626\?text=/);
      }
    });

    it('rejects invalid or non-South-African phone numbers', () => {
      const state: CalculatorState = {
        weeks: 8,
        specialists: 4,
        complexity: 1.35,
        selectedAddons: [],
      };
      const outputs = calculateProjectEstimate(state);

      // Invalid lengths or country codes
      expect(buildCalculatorWhatsAppUrl('12345', { state, outputs })).toBeNull();
      expect(buildCalculatorWhatsAppUrl('+1 555 123 4567', { state, outputs })).toBeNull();
      expect(buildCalculatorWhatsAppUrl('0749442626', { state, outputs })).toBeNull(); // local format missing 27
    });

    it('empirically verifies URI encoding of spaces, bullets, newlines, en-dashes, and currency symbols', () => {
      const state: CalculatorState = {
        weeks: 16,
        specialists: 6,
        complexity: 1.75,
        selectedAddons: ['ci-cd', 'telemetry', 'security', 'ai-agent'],
      };
      const outputs = calculateProjectEstimate(state);
      const message = buildCalculatorWhatsAppMessage({ state, outputs });
      const url = buildCalculatorWhatsAppUrl('27749442626', { state, outputs });

      expect(url).not.toBeNull();
      const queryString = url!.split('?text=')[1];

      // Punctuation & symbols must be properly encoded
      expect(queryString).not.toContain('\n'); // newlines must be encoded
      expect(queryString).toContain('%0A'); // %0A represents newline
      expect(queryString).toContain('%E2%80%A2'); // %E2%80%A2 represents bullet •
      expect(queryString).toContain('%E2%80%93'); // %E2%80%93 represents en-dash –
      expect(queryString).toContain('%24'); // %24 represents $

      // Round-trip decoded text must exactly match raw message
      const decoded = decodeURIComponent(queryString);
      expect(decoded).toBe(message);

      // Verify specific message lines
      expect(decoded).toContain('Timeline: 16 Weeks (Multi-System Platform)');
      expect(decoded).toContain('Squad Size: 6 Specialists (Full Dedicated Department)');
      expect(decoded).toContain('Complexity: Enterprise & AI (Custom AI & High-Security Systems)');
      expect(decoded).toContain('Automated Cloud Hosting & Updates Setup');
      expect(decoded).toContain('24/7 System Monitoring & Priority Support');
      expect(decoded).toContain('POPIA & Enterprise Security Review');
      expect(decoded).toContain('Custom AI Assistant & Document Search');
      expect(decoded).toContain('R 6,350,000 – R 7,687,000 ZAR (~$343,200 – $415,500 USD)');
      expect(decoded).toContain('Projected Acceleration: 3.9x Faster to Production');
      expect(decoded).toContain('Source: sainpse.co.za/emergence#calculator');
    });

    it('handles empty addons gracefully in WhatsApp message ("None")', () => {
      const state: CalculatorState = {
        weeks: 4,
        specialists: 2,
        complexity: 1.0,
        selectedAddons: [],
      };
      const outputs = calculateProjectEstimate(state);
      const message = buildCalculatorWhatsAppMessage({ state, outputs });

      expect(message).toContain('• Included Add-ons: None');
    });

    it('handles custom / non-preset timeline and squad gracefully in WhatsApp message', () => {
      const state: CalculatorState = {
        weeks: 10,
        specialists: 5,
        complexity: 1.5,
        selectedAddons: [],
      };
      const outputs = calculateProjectEstimate(state);
      const message = buildCalculatorWhatsAppMessage({ state, outputs });

      expect(message).toContain('• Timeline: 10 Weeks (Custom)');
      expect(message).toContain('• Squad Size: 5 Specialists (Custom)');
      expect(message).toContain('• Complexity: Custom ()');
    });
  });
});
