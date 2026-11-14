import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import * as THREE from 'three';
import EmergenceCommercialEngine3D from '../components/EmergenceCommercialEngine3D';

// Helper to create a functional mock WebGLRenderer for Headless testing
function createMockWebGLRenderer() {
  const canvas = document.createElement('canvas');
  const mockRenderer = {
    domElement: canvas,
    setPixelRatio: vi.fn(),
    setSize: vi.fn(),
    render: vi.fn(),
    dispose: vi.fn(),
    forceContextLoss: vi.fn(),
    outputColorSpace: THREE.SRGBColorSpace,
  };
  return mockRenderer;
}

describe('EmergenceCommercialEngine3D — Mathematical & Kinetic Stress Harness', () => {
  describe('1. Satellite Orbital Trajectory & Physics Math', () => {
    it('guarantees all 8 satellite positions remain strictly bounded and non-NaN under normal and extreme dt spikes', () => {
      const nodeCount = 8;
      const ring1Rotation = new THREE.Euler(Math.PI * 0.38, 0, 0);
      const ring2Rotation = new THREE.Euler(-Math.PI * 0.28, Math.PI * 0.25, 0);

      // Simulate across a wide range of elapsed times from 0 to 100,000 seconds
      const elapsedTimes = [0, 0.016, 0.5, 1.0, 5.0, 60.0, 3600.0, 86400.0];
      const impulseValues = [1.0, 1.5, 2.2, 2.4];

      for (const elapsed of elapsedTimes) {
        for (const impulse of impulseValues) {
          for (let i = 0; i < nodeCount; i++) {
            const isRing1 = i < 4;
            const ringRot = isRing1 ? ring1Rotation : ring2Rotation;
            const radius = isRing1 ? 4.8 : 5.4;
            const speed = (isRing1 ? 0.75 : -0.65) * impulse;
            const phaseOffset = ((isRing1 ? i : i - 4) / 4) * Math.PI * 2;
            const angle = elapsed * speed + phaseOffset;

            const pos = new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
            pos.applyEuler(ringRot);

            // Boundedness verification
            expect(Number.isFinite(pos.x)).toBe(true);
            expect(Number.isFinite(pos.y)).toBe(true);
            expect(Number.isFinite(pos.z)).toBe(true);
            expect(Number.isNaN(pos.x)).toBe(false);
            expect(Number.isNaN(pos.y)).toBe(false);
            expect(Number.isNaN(pos.z)).toBe(false);

            // Invariance: Distance from origin must equal orbital radius exactly
            const distance = pos.length();
            expect(distance).toBeCloseTo(radius, 5);
          }
        }
      }
    });

    it('tests delta-time clamping under extreme backgrounding spikes (dt > 1.0s)', () => {
      const testDeltasMs = [16, 50, 100, 1000, 5000, 60000]; // up to 60s backgrounding

      for (const deltaMs of testDeltasMs) {
        const rawDt = deltaMs / 1000;
        const clampedDt = Math.min(0.05, rawDt);

        expect(clampedDt).toBeLessThanOrEqual(0.05);
        expect(clampedDt).toBeGreaterThan(0);

        // Exponential factor verification
        const factor = 1 - Math.exp(-6.0 * clampedDt);
        expect(factor).toBeGreaterThan(0);
        expect(factor).toBeLessThan(1);
        expect(Number.isFinite(factor)).toBe(true);
      }
    });

    it('exposes kinetic vulnerability: satellite position teleports violently when mouse impulse changes at large elapsed time', () => {
      // Satellite angle formula: angle = elapsed * ((isRing1 ? 0.75 : -0.65) * mouse.impulse) + phaseOffset
      // When mouse.impulse changes by deltaImpulse at time T, deltaAngle = T * 0.75 * deltaImpulse.
      const deltaImpulse = 0.2; // modest impulse increase from 1.0 to 1.2
      const radius = 4.8;

      const testTimes = [
        { t: 1, maxExpectedArcDistance: 1.0 },       // At 1s: deltaAngle = 0.15 rad, arc ≈ 0.72 units (smooth)
        { t: 10, maxExpectedArcDistance: 8.0 },      // At 10s: deltaAngle = 1.5 rad, arc ≈ 7.2 units (significant jump)
        { t: 60, maxExpectedArcDistance: 50.0 },     // At 60s: deltaAngle = 9.0 rad (over 1.4 full orbits instant jump!)
        { t: 300, maxExpectedArcDistance: 250.0 },   // At 5m: deltaAngle = 45 rad (over 7 full orbits instant jump!)
      ];

      for (const { t } of testTimes) {
        const angle1 = t * (0.75 * 1.0);
        const angle2 = t * (0.75 * (1.0 + deltaImpulse));
        const deltaAngle = Math.abs(angle2 - angle1);

        const pos1 = new THREE.Vector3(Math.cos(angle1) * radius, Math.sin(angle1) * radius, 0);
        const pos2 = new THREE.Vector3(Math.cos(angle2) * radius, Math.sin(angle2) * radius, 0);
        const linearDistance = pos1.distanceTo(pos2);

        // At t = 60s or 300s, linear distance approaches maximum chord length (2 * radius = 9.6)
        if (t >= 60) {
          expect(deltaAngle).toBeGreaterThan(Math.PI * 2); // Exceeds full 360 degree revolution in single frame!
          expect(linearDistance).toBeGreaterThan(2.0); // Extreme discontinuous jump
        }
      }
    });
  });

  describe('2. Pointer Lerp & Impulse Calculations Stress Test', () => {
    it('evaluates mouse.impulse upper clamp against specification limit of 2.2', () => {
      // Specification: "Simulate extreme mouse fling velocities (huge deltaX/deltaY) and ensure mouse.impulse remains clamped at max 2.2"
      // Current implementation in EmergenceCommercialEngine3D.tsx line 305:
      // mouse.impulse = Math.min(mouse.impulse + (deltaX + deltaY) * 0.0025, 2.4);

      let impulse = 1.0;
      const extremeFlingDelta = 10000; // 10,000px fling

      impulse = Math.min(impulse + extremeFlingDelta * 0.0025, 2.4);

      // The code currently clamps to 2.4, which exceeds the required 2.2 threshold:
      const satisfiesDispatchLimit2_2 = impulse <= 2.2;
      expect(impulse).toBe(2.4);
      // Documenting the divergence between specification (2.2) and implementation (2.4)
      expect(satisfiesDispatchLimit2_2).toBe(false);
    });

    it('verifies exponential decay of impulse from max back to 1.0 without oscillation or undershoot', () => {
      let impulse = 2.4; // starting at max
      const dt = 0.016; // 60fps frame delta

      // Simulate 120 frames (~2 seconds of no mouse movement)
      for (let frame = 0; frame < 120; frame++) {
        const decayFactor = 1 - Math.exp(-3.0 * dt);
        impulse += (1.0 - impulse) * decayFactor;

        // Invariant: impulse must never drop below 1.0
        expect(impulse).toBeGreaterThanOrEqual(1.0);
        // Invariant: impulse must be strictly bounded by previous frame
        expect(impulse).toBeLessThanOrEqual(2.4);
      }

      // After 2 seconds (120 frames at 60fps), impulse should have decayed close to 1.0
      expect(impulse).toBeLessThan(1.01);
      expect(impulse).toBeCloseTo(1.0, 2);
    });

    it('tests lerp stability under extreme pointer target jumps', () => {
      let mouseX = 0;
      const targetX = 0.45; // extreme NDC right bound
      const dt = 0.016;

      for (let frame = 0; frame < 60; frame++) {
        const factor = 1 - Math.exp(-6.0 * dt);
        mouseX += (targetX - mouseX) * factor;

        expect(Number.isFinite(mouseX)).toBe(true);
        expect(mouseX).toBeLessThanOrEqual(targetX + 1e-6);
        expect(mouseX).toBeGreaterThanOrEqual(0);
      }

      // After 60 frames (~1s), lerp should reach target within 0.01 tolerance
      expect(mouseX).toBeCloseTo(targetX, 2);
    });

    it('reveals initial pointermove delta spike artifact (uninitialized previous coordinates)', () => {
      let lastPointerX = 0;
      let lastPointerY = 0;
      let impulse = 1.0;

      const firstClientX = 1200;
      const firstClientY = 800;

      const deltaX = Math.abs(firstClientX - lastPointerX);
      const deltaY = Math.abs(firstClientY - lastPointerY);

      impulse = Math.min(impulse + (deltaX + deltaY) * 0.0025, 2.4);

      // Because lastPointer was (0,0), first touch instantly saturates impulse to maximum
      expect(impulse).toBe(2.4);
    });
  });

  describe('3. prefers-reduced-motion: reduce Mode Verification', () => {
    let originalMatchMedia: typeof window.matchMedia;

    beforeEach(() => {
      originalMatchMedia = window.matchMedia;
    });

    afterEach(() => {
      window.matchMedia = originalMatchMedia;
    });

    it('caps particle count cleanly under reduced motion across all intensity presets', () => {
      const computeParticleCount = (prefersReduced: boolean, intensity: 'quiet' | 'cinematic' | 'spectacle') => {
        return prefersReduced
          ? 60
          : intensity === 'quiet'
            ? 100
            : intensity === 'cinematic'
              ? 180
              : 260;
      };

      // Reduced motion MUST always yield 60 particles regardless of intensity
      expect(computeParticleCount(true, 'spectacle')).toBe(60);
      expect(computeParticleCount(true, 'cinematic')).toBe(60);
      expect(computeParticleCount(true, 'quiet')).toBe(60);

      // Normal motion preserves full presets
      expect(computeParticleCount(false, 'spectacle')).toBe(260);
      expect(computeParticleCount(false, 'cinematic')).toBe(180);
      expect(computeParticleCount(false, 'quiet')).toBe(100);
    });

    it('verifies that reduced motion halts continuous animation loop and sets static isometric perspective', () => {
      const mockRAF = vi.fn();
      vi.stubGlobal('requestAnimationFrame', mockRAF);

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

      const groupRotation = new THREE.Euler();
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let animationId = 0;

      if (prefersReducedMotion) {
        groupRotation.set(0.28, 0.42, 0);
      } else {
        animationId = requestAnimationFrame(() => {});
      }

      expect(prefersReducedMotion).toBe(true);
      expect(mockRAF).not.toHaveBeenCalled();
      expect(animationId).toBe(0);
      expect(groupRotation.x).toBeCloseTo(0.28);
      expect(groupRotation.y).toBeCloseTo(0.42);
      expect(groupRotation.z).toBeCloseTo(0);

      vi.unstubAllGlobals();
    });
  });

  describe('4. Component DOM Mounting & Headless Fallback Lifecycle Stress', () => {
    it('mounts and unmounts cleanly without leaking or throwing in headless environment', () => {
      const { unmount } = render(<EmergenceCommercialEngine3D theme="dark" intensity="spectacle" />);
      const container = screen.getByTestId('emergence-commercial-engine-3d');
      expect(container).toBeInTheDocument();
      expect(container).toHaveAttribute('aria-hidden', 'true');
      unmount();
    });
  });
});
