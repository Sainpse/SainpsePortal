import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import EmergenceCommercialEngine3D from '../components/EmergenceCommercialEngine3D';
import Emergence from '../pages/Emergence';

describe('EmergenceCommercialEngine3D Component', () => {
  it('renders the WebGL container with data-testid and aria-hidden', () => {
    const { unmount } = render(<EmergenceCommercialEngine3D />);
    const container = screen.getByTestId('emergence-commercial-engine-3d');
    expect(container).toBeInTheDocument();
    expect(container).toHaveAttribute('aria-hidden', 'true');
    unmount();
  });

  it('accepts custom className, theme and intensity props', () => {
    const { rerender, unmount } = render(
      <EmergenceCommercialEngine3D
        className="test-custom-class"
        theme="light"
        intensity="cinematic"
      />
    );
    const container = screen.getByTestId('emergence-commercial-engine-3d');
    expect(container).toHaveClass('test-custom-class');

    // Dynamically update theme in place
    rerender(
      <EmergenceCommercialEngine3D
        className="test-custom-class"
        theme="dark"
        intensity="cinematic"
      />
    );
    expect(container).toBeInTheDocument();

    // Dynamically update intensity
    rerender(
      <EmergenceCommercialEngine3D
        className="test-custom-class"
        theme="dark"
        intensity="spectacle"
      />
    );
    expect(container).toBeInTheDocument();

    unmount();
  });
});

describe('Emergence Hero Visual Elevation & Telemetry HUD', () => {
  it('renders executive commercial partner header, trust markers and 4-metric overview bar', () => {
    render(
      <MemoryRouter>
        <Emergence />
      </MemoryRouter>
    );

    // 1. Commercial Partner Header
    expect(screen.getByText(/SAINPSE EMERGENCE · COMMERCIAL PARTNER/i)).toBeInTheDocument();
    expect(screen.getByText(/JOHANNESBURG, SOUTH AFRICA/i)).toBeInTheDocument();

    // 2. Trust markers
    expect(screen.getByText(/Built Around Your Business/i)).toBeInTheDocument();
    expect(screen.getByText(/100% Client-Owned IP/i)).toBeInTheDocument();

    // 3. 4-metric business guarantee bar
    const hud = screen.getByRole('region', { name: /commercial engine telemetry/i });
    expect(hud).toBeInTheDocument();
    expect(screen.getByText(/DELIVERY PACE/i)).toBeInTheDocument();
    expect(screen.getByText('Weeks, Not Years')).toBeInTheDocument();
    expect(screen.getByText(/CODE & IP OWNERSHIP/i)).toBeInTheDocument();
    expect(screen.getByText('100% Yours')).toBeInTheDocument();
    expect(screen.getByText(/PRICING MODEL/i)).toBeInTheDocument();
    expect(screen.getByText('Transparent ZAR')).toBeInTheDocument();
    expect(screen.getByText(/^PROJECT TEAM$/i)).toBeInTheDocument();
    expect(screen.getByText('Senior Specialists')).toBeInTheDocument();

    // 4. 3D WebGL engine is mounted inside hero stage
    expect(screen.getByTestId('emergence-commercial-engine-3d')).toBeInTheDocument();
  });
});
