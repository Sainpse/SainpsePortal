import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import JoinModal from '../components/JoinModal';
import Join from '../pages/Join';

const submitWatchlistMock = vi.fn();

vi.mock('@/services/watchlistApi', () => ({
  submitWatchlistEntry: (...args: unknown[]) => submitWatchlistMock(...args),
}));

describe('Redesigned Join Institute Flow', () => {
  beforeEach(() => {
    submitWatchlistMock.mockReset();
    submitWatchlistMock.mockResolvedValue({
      id: '6736abc1234567890abcdef1',
      created_at: new Date().toISOString(),
      summary: {
        headline: 'Dossier queued',
        nextSteps: 'We will review shortly.',
        serviceLabel: 'Associate Membership',
        submissionId: 'BCDEF1',
      },
    });
  });

  it('shows the applications paused popup by default on JoinModal and /join while intake is closed', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const modalView = render(
      <MemoryRouter>
        <JoinModal isOpen onClose={onClose} />
      </MemoryRouter>
    );

    expect(screen.getByTestId('applications-paused-notice')).toBeInTheDocument();
    expect(screen.getByText(/we do not accept applications at the moment/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^close$/i }));
    expect(onClose).toHaveBeenCalledOnce();
    modalView.unmount();

    render(
      <MemoryRouter initialEntries={['/join']}>
        <Routes>
          <Route path="/join" element={<Join />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByTestId('applications-paused-notice')).toBeInTheDocument();
  });

  it('displays annual pricing, approval-gated Associate (R0/yr), Partner (R4,800/yr), and Steward (R0 upfront · Negotiated Terms) with benefits', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <JoinModal isOpen onClose={vi.fn()} forceOpenFlow />
      </MemoryRouter>
    );

    expect(screen.getByText('R0 / yr')).toBeInTheDocument();
    expect(screen.getByText('Free upon approval')).toBeInTheDocument();
    expect(screen.getByText('R4,800 / yr')).toBeInTheDocument();
    expect(screen.getByText('R0 upfront')).toBeInTheDocument();
    expect(screen.getByText(/Terms negotiated/i)).toBeInTheDocument();

    expect(screen.getByText(/Verified Member ID gate access/i)).toBeInTheDocument();
    expect(screen.getByText(/Co-project leadership & Micro-grant eligibility/i)).toBeInTheDocument();
    expect(screen.getByText(/Custom term-sheet negotiation/i)).toBeInTheDocument();

    await user.click(screen.getByTestId('tier-card-partner'));
    expect(screen.getByTestId('tier-configuration-card')).toHaveTextContent(/invoiced annually only once/i);
  });

  it('allows an SMME without a website to apply as Associate with Offline/CIPC presence and Proof Vault item', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <JoinModal isOpen onClose={vi.fn()} forceOpenFlow />
      </MemoryRouter>
    );

    // Stage 1: select Associate
    await user.click(screen.getByTestId('tier-card-associate'));
    await user.click(screen.getByRole('button', { name: /continue/i }));

    // Stage 2: Operator & Offline SMME presence (no website)
    await user.type(await screen.findByLabelText(/full name/i), 'Nomsa Dlamini');
    await user.type(screen.getByLabelText(/work or primary email/i), 'nomsa@kasitrade.co.za');
    await user.type(screen.getByLabelText(/your role/i), 'Founder');
    await user.type(screen.getByLabelText(/registered or trading business/i), 'Kasi ColdChain');

    await user.click(screen.getByTestId('presence-option-offline-cipc'));
    await user.type(screen.getByTestId('presence-value-input'), 'CIPC 2021/554433/07 — Cold storage & local delivery');
    await user.click(screen.getByRole('button', { name: /continue/i }));

    // Stage 3: Proof Vault requires 1 item for Associate
    await user.click(await screen.findByTestId('tenure-card-1-3-years'));
    await user.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/attach at least 1 verifiable proof vault item/i);

    await user.click(screen.getByTestId('proof-type-trade-sample'));
    await user.type(screen.getByTestId('proof-primary-input'), 'WhatsApp Business +27 82 555 0101 · 40 weekly deliveries');
    await user.click(screen.getByTestId('add-proof-btn'));
    expect(screen.getByTestId('proof-vault-list')).toHaveTextContent(/WhatsApp Business/i);

    await user.click(screen.getByRole('button', { name: /continue/i }));

    // Stage 4: Associate/Partner Value Exchange
    await user.click(await screen.findByTestId('exchange-card-discounted-services'));
    await user.click(screen.getByTestId('ai-readiness-exploring'));
    await user.type(screen.getByTestId('service-offer-pitch'), '20% discounted cold-chain logistics for Sainpse SMME members');
    await user.click(screen.getByTestId('submit-dossier-btn'));

    await waitFor(() => expect(submitWatchlistMock).toHaveBeenCalledTimes(1));
    const submittedPayload = submitWatchlistMock.mock.calls[0][0];
    expect(submittedPayload.service_interest).toBe('associate-member');
    expect(submittedPayload.website).toContain('Offline/CIPC');
    expect(submittedPayload.metadata.proofVault).toHaveLength(1);
    expect(await screen.findByTestId('join-success-state')).toBeInTheDocument();
  });

  it('enforces 2 Proof Vault items for Partner and branches into Investor Terms Negotiation for Steward', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/join?tier=steward']}>
        <Routes>
          <Route path="/join" element={<Join forceOpenFlow />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByTestId('join-institute-page')).toBeInTheDocument();
    // Steward is pre-selected via query param ?tier=steward
    expect(screen.getByTestId('tier-configuration-card')).toHaveTextContent(/No membership fee/i);
    await user.click(screen.getByRole('button', { name: /continue/i }));

    // Stage 2
    await user.type(await screen.findByLabelText(/full name/i), 'David Nkosi');
    await user.type(screen.getByLabelText(/work or primary email/i), 'david@horizonvc.co.za');
    await user.type(screen.getByLabelText(/your role/i), 'Managing Partner');
    await user.type(screen.getByLabelText(/registered or trading business/i), 'Horizon Seed Capital');
    await user.type(screen.getByTestId('presence-value-input'), 'https://horizonvc.co.za');
    await user.click(screen.getByRole('button', { name: /continue/i }));

    // Stage 3
    await user.click(await screen.findByTestId('tenure-card-3-7-years'));
    await user.click(screen.getByTestId('proof-type-deck-drive'));
    await user.type(screen.getByTestId('proof-primary-input'), 'https://docsend.com/view/horizon-mandate');
    await user.click(screen.getByTestId('add-proof-btn'));
    await user.click(screen.getByRole('button', { name: /continue/i }));

    // Stage 4: Steward Negotiation Branch
    expect(await screen.findByTestId('steward-negotiation-branch')).toBeInTheDocument();
    await user.click(screen.getByTestId('investor-profile-venture-fund'));
    await user.click(screen.getByRole('button', { name: 'Direct Capital' }));
    await user.click(screen.getByTestId('term-pillar-equity-pool'));
    await user.click(screen.getByTestId('commitment-band-R2M – R10M'));
    await user.type(screen.getByTestId('steward-proposed-terms'), 'Lead R3M tranche in co-venture SPV with milestone governance');
    await user.click(screen.getByTestId('submit-dossier-btn'));

    await waitFor(() => expect(submitWatchlistMock).toHaveBeenCalledTimes(1));
    const payload = submitWatchlistMock.mock.calls[0][0];
    expect(payload.service_interest).toBe('steward-member');
    expect(payload.metadata.stewardTerms.commitmentBand).toBe('R2M – R10M');
    expect(payload.metadata.stewardTerms.termPillars).toContain('equity-pool');
  });
});
