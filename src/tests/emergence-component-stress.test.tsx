import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import * as THREE from 'three';

vi.mock('three', async (importOriginal) => {
  const actual = await importOriginal<typeof import('three')>();
  class MockWebGLRenderer {
    domElement = document.createElement('canvas');
    setPixelRatio = vi.fn();
    setSize = vi.fn();
    outputColorSpace = actual.SRGBColorSpace;
    render = vi.fn();
    dispose = vi.fn();
    forceContextLoss = vi.fn();
  }
  return {
    ...actual,
    WebGLRenderer: MockWebGLRenderer,
  };
});

// Import component after mock
import EmergenceCommercialEngine3D from '../components/EmergenceCommercialEngine3D';

describe('EmergenceCommercialEngine3D — Component Lifecycle & WebGL Mock Stress Harness', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders canvas domElement and performs initial render with full scene graph', () => {
    const { container, unmount } = render(
      <EmergenceCommercialEngine3D theme="dark" intensity="spectacle" />
    );

    const host = screen.getByTestId('emergence-commercial-engine-3d');
    expect(host).toBeInTheDocument();
    expect(host.querySelector('canvas')).toBeInTheDocument();

    unmount();
    // Canvas should be removed on unmount
    expect(host.querySelector('canvas')).toBeNull();
  });

  it('verifies that prefers-reduced-motion halts continuous animation loop and renders once', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const mockRAF = vi.fn();
    const originalRAF = window.requestAnimationFrame;
    window.requestAnimationFrame = mockRAF;

    const { unmount } = render(
      <EmergenceCommercialEngine3D theme="dark" intensity="spectacle" />
    );

    // Continuous RAF loop must NOT be initiated when reduced motion is preferred
    expect(mockRAF).not.toHaveBeenCalled();

    unmount();
    window.matchMedia = originalMatchMedia;
    window.requestAnimationFrame = originalRAF;
  });

  it('handles rapid theme changes without unmounting or throwing', () => {
    const { rerender, unmount } = render(
      <EmergenceCommercialEngine3D theme="dark" intensity="cinematic" />
    );

    const canvas1 = screen.getByTestId('emergence-commercial-engine-3d').querySelector('canvas');
    expect(canvas1).not.toBeNull();

    // Toggle back and forth rapidly
    act(() => {
      rerender(<EmergenceCommercialEngine3D theme="light" intensity="cinematic" />);
      rerender(<EmergenceCommercialEngine3D theme="dark" intensity="cinematic" />);
      rerender(<EmergenceCommercialEngine3D theme="light" intensity="cinematic" />);
    });

    const canvas2 = screen.getByTestId('emergence-commercial-engine-3d').querySelector('canvas');
    // Canvas element identity must remain identical (in-place material update, no context recreation)
    expect(canvas2).toBe(canvas1);

    unmount();
  });

  it('simulates pointer fling events and unmount cleanup', () => {
    const { unmount } = render(
      <EmergenceCommercialEngine3D theme="dark" intensity="spectacle" />
    );

    act(() => {
      window.dispatchEvent(new PointerEvent('pointermove', { clientX: 100, clientY: 100 }));
      window.dispatchEvent(new PointerEvent('pointermove', { clientX: 5000, clientY: 5000 }));
    });

    expect(() => unmount()).not.toThrow();
  });
});
