import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { EmergenceQuote } from '../components/EmergenceQuote';
import Emergence from '../pages/Emergence';
import {
  buildWhatsAppMessage, buildWhatsAppUrl, isValidWhatsAppNumber, type QuoteDraft,
} from '../types/emergence';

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
  it('renders the complete commercial story with layered scenes and verified proof', () => {
    const { container } = render(<MemoryRouter><Emergence /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 1, name: /accelerate your advantage/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Development' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Consulting' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Data Science' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Pazogen' })).toBeInTheDocument();
    expect(screen.getByTitle(/live preview of the pazogen website/i)).toHaveAttribute('loading', 'lazy');
    expect(screen.getAllByRole('link', { name: /institute/i }).some((link) => link.getAttribute('href') === '/')).toBe(true);
    container.querySelectorAll('.emergence-scene').forEach((scene) => {
      expect(scene.querySelectorAll('[data-depth]').length).toBeGreaterThanOrEqual(3);
    });
  });
});
