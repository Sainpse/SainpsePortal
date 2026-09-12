import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import JoinModal from '../components/JoinModal';
import { PublicShell } from '../components/PublicExperience';
import Education from '../pages/Education';
import Tools from '../pages/Tools';

vi.mock('../hooks/useTools', () => ({
  useTools: () => ({
    tools: [],
    categories: [],
    isLoading: false,
    updateRating: { mutate: vi.fn() },
  }),
}));

const renderRoute = (ui: React.ReactNode, route = '/') => render(<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>);

describe('Living Intelligence public experience', () => {
  it('exposes all public destinations in the mobile navigation', async () => {
    const user = userEvent.setup();
    renderRoute(<PublicShell onApply={vi.fn()}><main id="main-content"><h1>Test route</h1></main></PublicShell>);

    await user.click(screen.getByRole('button', { name: /toggle navigation/i }));
    const mobileNav = screen.getByRole('navigation', { name: /mobile navigation/i });
    expect(within(mobileNav).getByRole('link', { name: /institute/i })).toHaveAttribute('href', '/');
    expect(within(mobileNav).getByRole('link', { name: /emergence/i })).toHaveAttribute('href', '/emergence');
    expect(within(mobileNav).getByRole('link', { name: /exchange/i })).toHaveAttribute('href', '/tools');
    expect(within(mobileNav).getByRole('link', { name: /field lab/i })).toHaveAttribute('href', '/education');
  });

  it('filters education dossiers and restores the full field set', async () => {
    const user = userEvent.setup();
    renderRoute(<Education />, '/education');

    expect(screen.getByRole('heading', { level: 1, name: /learn in public/i })).toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: /research/i }).at(-1)!);
    expect(screen.getByRole('heading', { name: /collective intelligence research sprint/i })).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole('heading', { name: /augmentation operator primer/i })).not.toBeInTheDocument());
    await user.click(screen.getByRole('button', { name: /all fields/i }));
    expect(screen.getByRole('heading', { name: /augmentation operator primer/i })).toBeInTheDocument();
  });

  it('filters exchange resources and presents a useful empty state', async () => {
    const user = userEvent.setup();
    renderRoute(<Tools />, '/tools');

    expect(screen.getByRole('heading', { level: 1, name: /capability/i })).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText(/query tools/i), 'nonexistent signal');
    expect(screen.getByText(/no signal found/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /reset terminal/i }));
    expect(screen.getByRole('heading', { name: /reputation ledger prototype/i })).toBeInTheDocument();
  });

  it('keeps the application on step one until required signal is provided', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<JoinModal isOpen onClose={onClose} />);

    expect(screen.getByRole('dialog', { name: /apply to the sainpse network/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByText(/complete the highlighted fields/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /close application/i }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
