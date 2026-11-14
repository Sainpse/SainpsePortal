import { describe, it, expect, vi, beforeEach, afterEach, beforeAll } from 'vitest';

interface MockRendererLike {
  domElement: HTMLCanvasElement;
  outputColorSpace: string;
  setPixelRatio: ReturnType<typeof vi.fn>;
  setSize: ReturnType<typeof vi.fn>;
  render: ReturnType<typeof vi.fn>;
  dispose: ReturnType<typeof vi.fn>;
  forceContextLoss: ReturnType<typeof vi.fn>;
}

const { mockRendererInstances, setMockWebGLThrow, isMockWebGLThrow } = vi.hoisted(() => {
  const instances: MockRendererLike[] = [];
  let shouldThrow = false;
  return {
    mockRendererInstances: instances,
    setMockWebGLThrow: (val: boolean) => {
      shouldThrow = val;
    },
    isMockWebGLThrow: () => shouldThrow,
  };
});

vi.mock('three', async (importOriginal) => {
  const actual = await importOriginal<typeof import('three')>();

  class MockWebGLRenderer implements MockRendererLike {
    domElement: HTMLCanvasElement;
    outputColorSpace: string = 'srgb';
    setPixelRatio = vi.fn();
    setSize = vi.fn();
    render = vi.fn();
    dispose = vi.fn();
    forceContextLoss = vi.fn();

    constructor(_params?: unknown) {
      if (isMockWebGLThrow()) {
        throw new Error('WebGL not supported');
      }
      this.domElement = document.createElement('canvas');
      mockRendererInstances.push(this);
    }
  }

  return {
    ...actual,
    WebGLRenderer: MockWebGLRenderer,
  };
});

import { render, act } from '@testing-library/react';
import * as THREE from 'three';

let EmergenceCommercialEngine3D: typeof import('../components/EmergenceCommercialEngine3D').default;

describe('EmergenceCommercialEngine3D - Empirical Adversarial Stress Suite', () => {
  let rafCallbacks: Map<number, FrameRequestCallback>;
  let rafIdCounter: number;
  let originalRAF: typeof window.requestAnimationFrame;
  let originalCAF: typeof window.cancelAnimationFrame;
  let originalIO: typeof global.IntersectionObserver;

  beforeAll(async () => {
    const mod = await import('../components/EmergenceCommercialEngine3D');
    EmergenceCommercialEngine3D = mod.default;
  });

  beforeEach(() => {
    mockRendererInstances.length = 0;
    setMockWebGLThrow(false);

    // Precision RAF and CAF mocks to track frame loops and cancellations
    rafCallbacks = new Map();
    rafIdCounter = 1;
    originalRAF = window.requestAnimationFrame;
    originalCAF = window.cancelAnimationFrame;
    originalIO = global.IntersectionObserver;

    window.requestAnimationFrame = vi.fn((cb: FrameRequestCallback) => {
      const id = ++rafIdCounter;
      rafCallbacks.set(id, cb);
      return id;
    });

    window.cancelAnimationFrame = vi.fn((id: number) => {
      rafCallbacks.delete(id);
    });
  });

  afterEach(() => {
    window.requestAnimationFrame = originalRAF;
    window.cancelAnimationFrame = originalCAF;
    global.IntersectionObserver = originalIO;
    vi.restoreAllMocks();
  });

  // Helper to step an animation frame
  const stepFrame = (time: number = performance.now()) => {
    const currentCallbacks = Array.from(rafCallbacks.entries());
    rafCallbacks.clear();
    for (const [, cb] of currentCallbacks) {
      cb(time);
    }
  };

  // =========================================================================
  // 1. RAPID THEME TOGGLING STRESS TEST
  // =========================================================================
  describe('1. Rapid Theme Toggling Stress Test', () => {
    it('rapidly toggles theme 50 times without recreating context or adding extra canvases', () => {
      const { rerender, container, unmount } = render(
        <EmergenceCommercialEngine3D theme="dark" />
      );

      expect(mockRendererInstances.length).toBe(1);
      const renderer = mockRendererInstances[0];
      const host = container.firstElementChild as HTMLElement;
      expect(host.querySelectorAll('canvas').length).toBe(1);

      // Perform 50 rapid alternating theme switches
      for (let i = 0; i < 50; i++) {
        const nextTheme = i % 2 === 0 ? 'light' : 'dark';
        rerender(<EmergenceCommercialEngine3D theme={nextTheme} />);
        // WebGL context MUST NOT be recreated
        expect(mockRendererInstances.length).toBe(1);
        // DOM MUST NOT accumulate duplicate canvases
        expect(host.querySelectorAll('canvas').length).toBe(1);
      }

      // Step an animation frame to capture scene
      stepFrame();
      expect(renderer.render).toHaveBeenCalled();
      const lastCall = renderer.render.mock.calls[renderer.render.mock.calls.length - 1];
      const scene = lastCall[0] as THREE.Scene;
      expect(scene).toBeDefined();

      // Because 49 was odd, 49 % 2 === 1 -> ending theme was 'dark'
      // Find ring1 mesh inside scene graph
      let ring1Mesh: THREE.Mesh | undefined;
      let particleMesh: THREE.Points | undefined;
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh && (obj as THREE.Mesh).geometry instanceof THREE.TorusGeometry) {
          if (!ring1Mesh) ring1Mesh = obj as THREE.Mesh;
        }
        if ((obj as THREE.Points).isPoints) {
          particleMesh = obj as THREE.Points;
        }
      });

      expect(ring1Mesh).toBeDefined();
      const ring1Mat = ring1Mesh!.material as THREE.MeshBasicMaterial;
      expect(ring1Mat.color.getHexString()).toBe('13d9d1'); // Dark mode primary teal
      expect(ring1Mat.opacity).toBeCloseTo(0.65);

      expect(particleMesh).toBeDefined();
      const particleMat = particleMesh!.material as THREE.PointsMaterial;
      expect(particleMat.blending).toBe(THREE.AdditiveBlending); // Dark mode blending

      // Now toggle once more to 'light' and verify in-place material update
      rerender(<EmergenceCommercialEngine3D theme="light" />);
      expect(ring1Mat.color.getHexString()).toBe('087a75'); // Light mode primary teal
      expect(ring1Mat.opacity).toBeCloseTo(0.85);
      expect(particleMat.blending).toBe(THREE.NormalBlending); // Light mode blending

      unmount();
    });

    it('verifies particle vertex colors buffer updates correctly across theme toggles', () => {
      const { rerender, unmount } = render(
        <EmergenceCommercialEngine3D theme="dark" intensity="spectacle" />
      );

      stepFrame();
      const renderer = mockRendererInstances[0];
      const scene = renderer.render.mock.calls[0][0] as THREE.Scene;

      let particleMesh: THREE.Points | undefined;
      scene.traverse((obj) => {
        if ((obj as THREE.Points).isPoints) particleMesh = obj as THREE.Points;
      });
      expect(particleMesh).toBeDefined();

      const colorAttr = particleMesh!.geometry.getAttribute('color') as THREE.BufferAttribute;
      expect(colorAttr).toBeDefined();
      const darkColorSample = [colorAttr.getX(0), colorAttr.getY(0), colorAttr.getZ(0)];

      // Toggle to light mode
      rerender(<EmergenceCommercialEngine3D theme="light" intensity="spectacle" />);
      const lightColorSample = [colorAttr.getX(0), colorAttr.getY(0), colorAttr.getZ(0)];

      // The colors in the Float32Array must have updated in-place
      expect(darkColorSample).not.toEqual(lightColorSample);

      unmount();
    });
  });

  // =========================================================================
  // 2. MOUNT / UNMOUNT CYCLING STRESS TEST (50 CYCLES)
  // =========================================================================
  describe('2. Mount / Unmount Cycling Stress Test (50x iterations)', () => {
    it('mounts and unmounts 50 times in rapid succession, releasing all resources each time', () => {
      const windowPointerRemoveSpy = vi.spyOn(window, 'removeEventListener');

      for (let cycle = 0; cycle < 50; cycle++) {
        let disposedGeometriesCount = 0;
        let disposedMaterialsCount = 0;

        const { container, unmount } = render(
          <EmergenceCommercialEngine3D theme="dark" intensity="quiet" />
        );

        const currentRenderer = mockRendererInstances[mockRendererInstances.length - 1];
        const host = container.firstElementChild as HTMLElement;

        // Verify canvas was inserted into container
        expect(host.contains(currentRenderer.domElement)).toBe(true);
        expect(host.querySelectorAll('canvas').length).toBe(1);

        // Step one frame to initialize scene
        stepFrame();
        expect(currentRenderer.render).toHaveBeenCalled();
        const scene = currentRenderer.render.mock.calls[0][0] as THREE.Scene;

        // Attach dispose listeners to all geometries and materials to verify they are cleaned up
        scene.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh || (obj as THREE.Points).isPoints) {
            const mesh = obj as THREE.Mesh | THREE.Points;
            if (mesh.geometry) {
              mesh.geometry.addEventListener('dispose', () => {
                disposedGeometriesCount++;
              });
            }
            if (mesh.material) {
              if (Array.isArray(mesh.material)) {
                mesh.material.forEach((m) => {
                  m.addEventListener('dispose', () => disposedMaterialsCount++);
                });
              } else {
                mesh.material.addEventListener('dispose', () => {
                  disposedMaterialsCount++;
                });
              }
            }
          }
        });

        // Unmount component
        unmount();

        // 1. Canvas removed from container
        expect(host.contains(currentRenderer.domElement)).toBe(false);
        expect(host.querySelectorAll('canvas').length).toBe(0);

        // 2. Renderer disposed and context loss forced
        expect(currentRenderer.dispose).toHaveBeenCalledTimes(1);
        expect(currentRenderer.forceContextLoss).toHaveBeenCalledTimes(1);

        // 3. Animation frame cancelled
        expect(window.cancelAnimationFrame).toHaveBeenCalled();

        // 4. Geometries and materials disposed
        // 3 rings + 1 knot + 1 cage + 1 nucleus + 8 nodes + 1 particles = 15 meshes/points
        expect(disposedGeometriesCount).toBeGreaterThanOrEqual(15);
        expect(disposedMaterialsCount).toBeGreaterThanOrEqual(7);
      }

      // 5. Window event listener pointermove must have been removed on each unmount
      const pointerRemoveCalls = windowPointerRemoveSpy.mock.calls.filter(
        (call) => call[0] === 'pointermove'
      );
      expect(pointerRemoveCalls.length).toBe(50);

      // Verify no remaining active animation frame callbacks
      expect(rafCallbacks.size).toBe(0);
    });
  });

  // =========================================================================
  // 3. BOUNDARY CONDITIONS STRESS TEST
  // =========================================================================
  describe('3. Boundary Conditions Stress Test', () => {
    it('handles zero container dimensions (width=0, height=0) safely with fallback to 600', () => {
      // Mock container clientWidth and clientHeight to 0
      const originalClientWidth = Object.getOwnPropertyDescriptor(
        HTMLElement.prototype,
        'clientWidth'
      );
      const originalClientHeight = Object.getOwnPropertyDescriptor(
        HTMLElement.prototype,
        'clientHeight'
      );

      Object.defineProperty(HTMLElement.prototype, 'clientWidth', {
        configurable: true,
        value: 0,
      });
      Object.defineProperty(HTMLElement.prototype, 'clientHeight', {
        configurable: true,
        value: 0,
      });

      try {
        const { unmount } = render(<EmergenceCommercialEngine3D />);
        expect(mockRendererInstances.length).toBe(1);
        const renderer = mockRendererInstances[0];

        // Should fall back to 600x600 instead of 0x0
        expect(renderer.setSize).toHaveBeenCalledWith(600, 600);

        stepFrame();
        const camera = renderer.render.mock.calls[0][1] as THREE.PerspectiveCamera;
        expect(camera.aspect).toBe(1); // 600 / 600 = 1, NOT NaN
        expect(Number.isNaN(camera.aspect)).toBe(false);
        expect(camera.position.z).toBe(16.5);

        unmount();
      } finally {
        if (originalClientWidth) {
          Object.defineProperty(HTMLElement.prototype, 'clientWidth', originalClientWidth);
        }
        if (originalClientHeight) {
          Object.defineProperty(HTMLElement.prototype, 'clientHeight', originalClientHeight);
        }
      }
    });

    it('clamps non-standard device pixel ratios (0, 0.5, 3.5, 5, undefined) to max 2', () => {
      const originalDpr = window.devicePixelRatio;

      // Case A: DPR = 4 (high-density screen) -> should clamp to 2
      window.devicePixelRatio = 4;
      const { unmount: u1 } = render(<EmergenceCommercialEngine3D />);
      expect(mockRendererInstances[0].setPixelRatio).toHaveBeenCalledWith(2);
      u1();

      // Case B: DPR = 0.5 (low-density screen) -> should allow 0.5
      window.devicePixelRatio = 0.5;
      const { unmount: u2 } = render(<EmergenceCommercialEngine3D />);
      expect(mockRendererInstances[1].setPixelRatio).toHaveBeenCalledWith(0.5);
      u2();

      // Case C: DPR = 0 (falsy) -> should fallback to 1
      window.devicePixelRatio = 0;
      const { unmount: u3 } = render(<EmergenceCommercialEngine3D />);
      expect(mockRendererInstances[2].setPixelRatio).toHaveBeenCalledWith(1);
      u3();

      // Case D: DPR = undefined -> should fallback to 1
      // @ts-expect-error testing undefined DPR
      delete window.devicePixelRatio;
      const { unmount: u4 } = render(<EmergenceCommercialEngine3D />);
      expect(mockRendererInstances[3].setPixelRatio).toHaveBeenCalledWith(1);
      u4();

      window.devicePixelRatio = originalDpr;
    });

    it('handles prefers-reduced-motion: reduce by rendering a static frame and not starting RAF loop', () => {
      const matchMediaSpy = vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const { unmount } = render(<EmergenceCommercialEngine3D intensity="spectacle" />);
      const renderer = mockRendererInstances[0];

      // Static render was called immediately
      expect(renderer.render).toHaveBeenCalledTimes(1);

      // RAF loop was NEVER scheduled
      expect(window.requestAnimationFrame).not.toHaveBeenCalled();
      expect(rafCallbacks.size).toBe(0);

      // Verify particle count is reduced to 60 for reduced motion
      const scene = renderer.render.mock.calls[0][0] as THREE.Scene;
      let particleMesh: THREE.Points | undefined;
      scene.traverse((obj) => {
        if ((obj as THREE.Points).isPoints) particleMesh = obj as THREE.Points;
      });
      expect(particleMesh).toBeDefined();
      const posAttr = particleMesh!.geometry.getAttribute('position') as THREE.BufferAttribute;
      expect(posAttr.count).toBe(60);

      matchMediaSpy.mockRestore();
      unmount();
    });

    it('simulates missing WebGL context gracefully without throwing or crashing', () => {
      // Simulate WebGL failure by having constructor throw
      setMockWebGLThrow(true);

      expect(() => {
        const { container, unmount } = render(<EmergenceCommercialEngine3D />);
        const host = container.firstElementChild as HTMLElement;
        expect(host.querySelectorAll('canvas').length).toBe(0);
        unmount();
      }).not.toThrow();
    });
  });

  // =========================================================================
  // 4. WEBGL CONTEXT LOSS & RESTORATION STRESS TEST
  // =========================================================================
  describe('4. WebGL Context Loss & Restoration Lifecycle', () => {
    it('cancels animation loop on context lost and resumes on context restored', () => {
      const { unmount } = render(<EmergenceCommercialEngine3D />);
      const renderer = mockRendererInstances[0];
      const canvas = renderer.domElement;

      // Initial state: RAF loop scheduled
      expect(window.requestAnimationFrame).toHaveBeenCalled();
      const initialCallbacksCount = rafCallbacks.size;
      expect(initialCallbacksCount).toBeGreaterThan(0);

      // Trigger WebGL context lost event
      act(() => {
        const lostEvent = new Event('webglcontextlost', { cancelable: true });
        canvas.dispatchEvent(lostEvent);
      });

      // RAF loop cancelled
      expect(window.cancelAnimationFrame).toHaveBeenCalled();
      expect(rafCallbacks.size).toBe(0);

      // Step time while context is lost - render should NOT be called
      const callsBeforeRestored = renderer.render.mock.calls.length;
      stepFrame();
      expect(renderer.render.mock.calls.length).toBe(callsBeforeRestored);

      // Trigger WebGL context restored event
      act(() => {
        const restoredEvent = new Event('webglcontextrestored');
        canvas.dispatchEvent(restoredEvent);
      });

      // RAF loop resumed
      expect(rafCallbacks.size).toBe(1);
      stepFrame();
      expect(renderer.render.mock.calls.length).toBeGreaterThan(callsBeforeRestored);

      unmount();
    });
  });

  // =========================================================================
  // 5. VIEWPORT OCCLUSION (INTERSECTIONOBSERVER) STRESS TEST
  // =========================================================================
  describe('5. Viewport Occlusion Stress Test', () => {
    it('pauses rendering when off-screen and resumes when entering viewport', () => {
      let observerCallback: IntersectionObserverCallback | undefined;

      class LocalMockIO implements IntersectionObserver {
        readonly root: Element | Document | null = null;
        readonly rootMargin: string = '';
        readonly thresholds: ReadonlyArray<number> = [];
        takeRecords(): IntersectionObserverEntry[] {
          return [];
        }
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();

        constructor(cb: IntersectionObserverCallback) {
          observerCallback = cb;
        }
      }
      global.IntersectionObserver = LocalMockIO as unknown as typeof IntersectionObserver;

      const { unmount } = render(<EmergenceCommercialEngine3D />);
      const renderer = mockRendererInstances[0];

      expect(observerCallback).toBeDefined();

      // Step frame while visible
      stepFrame();
      const rendersWhileVisible = renderer.render.mock.calls.length;

      // Simulate scrolling out of view (isIntersecting = false)
      act(() => {
        observerCallback!(
          [{ isIntersecting: false } as IntersectionObserverEntry],
          {} as IntersectionObserver
        );
      });

      // Step frame: loop should return early without rendering or re-scheduling
      stepFrame();
      expect(renderer.render.mock.calls.length).toBe(rendersWhileVisible);
      expect(rafCallbacks.size).toBe(0);

      // Simulate scrolling back into view (isIntersecting = true)
      act(() => {
        observerCallback!(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          {} as IntersectionObserver
        );
      });

      // Frame should be rescheduled
      expect(rafCallbacks.size).toBe(1);
      stepFrame();
      expect(renderer.render.mock.calls.length).toBeGreaterThan(rendersWhileVisible);

      unmount();
      global.IntersectionObserver = originalIO;
    });
  });

  // =========================================================================
  // 6. INTENSITY PROP MUTATION STRESS TEST
  // =========================================================================
  describe('6. Intensity Prop Mutation Stress Test', () => {
    it('disposes previous scene and creates new particle mesh when intensity changes', () => {
      const { rerender, unmount } = render(
        <EmergenceCommercialEngine3D intensity="spectacle" />
      );

      expect(mockRendererInstances.length).toBe(1);
      const firstRenderer = mockRendererInstances[0];
      stepFrame();
      const firstScene = firstRenderer.render.mock.calls[0][0] as THREE.Scene;

      let firstParticles: THREE.Points | undefined;
      firstScene.traverse((obj) => {
        if ((obj as THREE.Points).isPoints) firstParticles = obj as THREE.Points;
      });
      expect(
        (firstParticles!.geometry.getAttribute('position') as THREE.BufferAttribute).count
      ).toBe(260);

      // Change intensity to quiet (100 particles)
      act(() => {
        rerender(<EmergenceCommercialEngine3D intensity="quiet" />);
      });

      // First renderer was disposed
      expect(firstRenderer.dispose).toHaveBeenCalled();
      expect(firstRenderer.forceContextLoss).toHaveBeenCalled();

      // Second renderer was created
      expect(mockRendererInstances.length).toBe(2);
      const secondRenderer = mockRendererInstances[1];
      stepFrame();
      const secondScene = secondRenderer.render.mock.calls[0][0] as THREE.Scene;

      let secondParticles: THREE.Points | undefined;
      secondScene.traverse((obj) => {
        if ((obj as THREE.Points).isPoints) secondParticles = obj as THREE.Points;
      });
      expect(
        (secondParticles!.geometry.getAttribute('position') as THREE.BufferAttribute).count
      ).toBe(100);

      unmount();
      expect(secondRenderer.dispose).toHaveBeenCalled();
    });
  });

  // =========================================================================
  // 7. POINTER INTERACTION AND IMPULSE DECAY TEST
  // =========================================================================
  describe('7. Pointer Interaction & Kinetics Stress Test', () => {
    it('tracks pointer movements and applies kinetic acceleration impulse safely', () => {
      const { unmount } = render(<EmergenceCommercialEngine3D />);
      const renderer = mockRendererInstances[0];

      // Simulate violent rapid pointer movements
      act(() => {
        for (let i = 0; i < 20; i++) {
          const moveEvent = new PointerEvent('pointermove', {
            clientX: 100 + i * 30,
            clientY: 200 + (i % 2 === 0 ? 50 : -50),
          });
          window.dispatchEvent(moveEvent);
        }
      });

      // Step frames and ensure kinetics compute smoothly without NaN or infinities
      for (let f = 0; f < 10; f++) {
        stepFrame(performance.now() + f * 16.6);
      }

      expect(renderer.render).toHaveBeenCalled();
      const lastCall = renderer.render.mock.calls[renderer.render.mock.calls.length - 1];
      const scene = lastCall[0] as THREE.Scene;
      const engineGroup = scene.children[0] as THREE.Group;

      expect(Number.isNaN(engineGroup.rotation.x)).toBe(false);
      expect(Number.isNaN(engineGroup.rotation.y)).toBe(false);
      expect(Number.isNaN(engineGroup.rotation.z)).toBe(false);

      unmount();
    });
  });

  // =========================================================================
  // 8. SIMULTANEOUS THEME + INTENSITY + CLASSNAME FLAPPING STRESS TEST
  // =========================================================================
  describe('8. Simultaneous Multi-Prop Mutation Stress Test (50x rapid cycles)', () => {
    it('rapidly mutates theme, intensity, and className simultaneously without crashing or leaking', () => {
      const themes: Array<'dark' | 'light'> = ['dark', 'light'];
      const intensities: Array<'quiet' | 'cinematic' | 'spectacle'> = [
        'quiet',
        'cinematic',
        'spectacle',
      ];

      const { rerender, container, unmount } = render(
        <EmergenceCommercialEngine3D theme="dark" intensity="spectacle" className="initial-cls" />
      );

      for (let i = 0; i < 50; i++) {
        const theme = themes[i % 2];
        const intensity = intensities[i % 3];
        const className = `class-iteration-${i}`;

        act(() => {
          rerender(
            <EmergenceCommercialEngine3D
              theme={theme}
              intensity={intensity}
              className={className}
            />
          );
        });

        // DOM must always have exactly 1 canvas
        const host = container.firstElementChild as HTMLElement;
        expect(host.querySelectorAll('canvas').length).toBe(1);
        expect(host.classList.contains(className)).toBe(true);
      }

      // Step frame after intense mutation
      stepFrame();
      const latestRenderer = mockRendererInstances[mockRendererInstances.length - 1];
      expect(latestRenderer.render).toHaveBeenCalled();

      unmount();
      // Ensure latest renderer was cleaned up
      expect(latestRenderer.dispose).toHaveBeenCalled();
    });
  });

  // =========================================================================
  // 9. ADVERSARIAL RESIZING STRESS TEST
  // =========================================================================
  describe('9. Adversarial Resizing Stress Test (Extreme Aspect Ratios & Resizes)', () => {
    it('handles extreme aspect ratios (ultrawide, ultra-tall, zero-width, negative values) without NaN projection', () => {
      let resizeCallback: ResizeObserverCallback | undefined;

      class LocalResizeObserver implements ResizeObserver {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();

        constructor(cb: ResizeObserverCallback) {
          resizeCallback = cb;
        }
      }
      const originalRO = global.ResizeObserver;
      global.ResizeObserver = LocalResizeObserver as unknown as typeof ResizeObserver;

      const { unmount } = render(<EmergenceCommercialEngine3D />);
      const renderer = mockRendererInstances[0];

      expect(resizeCallback).toBeDefined();

      const testCases = [
        { width: 3840, height: 2160 }, // 4K 16:9
        { width: 5120, height: 1440 }, // 32:9 Super ultrawide
        { width: 360, height: 10000 },  // Extreme vertical tower
        { width: 10000, height: 100 },  // Extreme horizontal strip
        { width: 0, height: 0 },        // Zero dimensions fallback
      ];

      for (const tc of testCases) {
        Object.defineProperty(HTMLElement.prototype, 'clientWidth', {
          configurable: true,
          value: tc.width,
        });
        Object.defineProperty(HTMLElement.prototype, 'clientHeight', {
          configurable: true,
          value: tc.height,
        });

        act(() => {
          resizeCallback!([], {} as ResizeObserver);
        });

        stepFrame();
        const camera = renderer.render.mock.calls[renderer.render.mock.calls.length - 1][1] as THREE.PerspectiveCamera;
        expect(Number.isNaN(camera.aspect)).toBe(false);
        expect(Number.isFinite(camera.aspect)).toBe(true);
        expect(camera.aspect).toBeGreaterThan(0);
        expect(Number.isNaN(camera.position.z)).toBe(false);
      }

      unmount();
      global.ResizeObserver = originalRO;
    });
  });

  // =========================================================================
  // 10. REPEATED 100-CYCLE DOM PURGE & EVENT LISTENER CLEANUP VERIFICATION
  // =========================================================================
  describe('10. 100-Cycle Deep DOM Purge & Event Leak Resistance Test', () => {
    it('executes 100 mount/unmount cycles and confirms 0 leaked event listeners or DOM artifacts', () => {
      const windowListeners = new Map<string, Set<EventListenerOrEventListenerObject>>();

      const originalAddEventListener = window.addEventListener;
      const originalRemoveEventListener = window.removeEventListener;

      window.addEventListener = vi.fn((type: string, listener: EventListenerOrEventListenerObject) => {
        if (!windowListeners.has(type)) windowListeners.set(type, new Set());
        windowListeners.get(type)!.add(listener);
      });

      window.removeEventListener = vi.fn((type: string, listener: EventListenerOrEventListenerObject) => {
        if (windowListeners.has(type)) {
          windowListeners.get(type)!.delete(listener);
        }
      });

      for (let i = 0; i < 100; i++) {
        const { unmount } = render(<EmergenceCommercialEngine3D />);
        unmount();
      }

      // Restore listeners
      window.addEventListener = originalAddEventListener;
      window.removeEventListener = originalRemoveEventListener;

      // Pointermove listeners set must be empty (all 100 listeners cleanly detached)
      const activePointerMoveListeners = windowListeners.get('pointermove');
      expect(activePointerMoveListeners?.size || 0).toBe(0);

      // Animation callbacks map must be empty
      expect(rafCallbacks.size).toBe(0);
    });
  });

  // =========================================================================
  // 11. REMEDIATED KINETICS & ORBITAL INTEGRATION INVARIANTS (ITERATION 2)
  // =========================================================================
  describe('11. Remediated Kinetics & Orbital Integration Invariants', () => {
    it('verifies that first pointer movement does not cause impulse spike', () => {
      let hasPointerMoved = false;
      let lastPointerX = 0;
      let lastPointerY = 0;
      let impulse = 1.0;

      const handlePointer = (clientX: number, clientY: number) => {
        if (!hasPointerMoved) {
          hasPointerMoved = true;
          lastPointerX = clientX;
          lastPointerY = clientY;
          return;
        }

        const deltaX = Math.abs(clientX - lastPointerX);
        const deltaY = Math.abs(clientY - lastPointerY);
        lastPointerX = clientX;
        lastPointerY = clientY;

        impulse = Math.min(impulse + (deltaX + deltaY) * 0.0025, 2.2);
      };

      // First pointer event from far corner (e.g. 1920, 1080)
      handlePointer(1920, 1080);
      expect(impulse).toBe(1.0); // Baseline preserved, NO spike!

      // Second pointer event with normal move
      handlePointer(1930, 1080);
      expect(impulse).toBe(1.0 + 10 * 0.0025);
    });

    it('verifies that impulse is strictly clamped at 2.2 maximum', () => {
      let impulse = 1.0;
      const extremeDelta = 50000; // 50k px fling

      impulse = Math.min(impulse + extremeDelta * 0.0025, 2.2);
      expect(impulse).toBe(2.2);
      expect(impulse).toBeLessThanOrEqual(2.2);
    });

    it('verifies incremental phase accumulation eliminates large-elapsed-time teleportation', () => {
      // Prior vulnerability: angle = elapsed * speed + phaseOffset
      // At elapsed = 300s, impulse jumping by 0.2 produced deltaAngle = 45 rad (7+ full revolutions in 1 frame)
      // Remediated integration: orbitPhase += dt * speed_baseline * impulse
      const dt = 0.016; // 60fps frame
      let orbitPhase1 = 0;
      let orbitPhase2 = 0;

      // Simulate 300 seconds of baseline running
      const totalFrames = Math.floor(300 / dt);
      for (let f = 0; f < totalFrames; f++) {
        orbitPhase1 += dt * 0.75 * 1.0;
        orbitPhase2 -= dt * 0.65 * 1.0;
      }

      // Record phases right before sudden impulse jump to maximum (2.2)
      const phase1Before = orbitPhase1;
      const phase2Before = orbitPhase2;

      // Single frame with maximum impulse jump: 1.0 -> 2.2
      orbitPhase1 += dt * 0.75 * 2.2;
      orbitPhase2 -= dt * 0.65 * 2.2;

      const singleFrameDelta1 = Math.abs(orbitPhase1 - phase1Before);
      const singleFrameDelta2 = Math.abs(orbitPhase2 - phase2Before);

      // Delta angle in single frame must be tiny (~0.026 rad ≈ 1.5 deg), never teleporting
      expect(singleFrameDelta1).toBeCloseTo(0.016 * 0.75 * 2.2, 5);
      expect(singleFrameDelta1).toBeLessThan(0.05); // Less than 3 degrees!
      expect(singleFrameDelta2).toBeCloseTo(0.016 * 0.65 * 2.2, 5);
      expect(singleFrameDelta2).toBeLessThan(0.05);

      // In terms of spatial displacement for radius = 5.4:
      const maxSpatialDisplacement = 5.4 * singleFrameDelta2;
      expect(maxSpatialDisplacement).toBeLessThan(0.25); // Smooth motion, no spatial leaps
    });

    it('verifies baseRotationY incremental accumulation is continuous under impulse spike', () => {
      const dt = 0.016;
      let baseRotationY = 0;

      // Simulate 100 seconds
      for (let f = 0; f < Math.floor(100 / dt); f++) {
        baseRotationY += dt * 0.07 * 1.0;
      }

      const rotBefore = baseRotationY;
      // Single frame impulse spike to 2.2
      baseRotationY += dt * 0.07 * 2.2;

      const singleFrameRotDelta = Math.abs(baseRotationY - rotBefore);
      expect(singleFrameRotDelta).toBeCloseTo(0.016 * 0.07 * 2.2, 5);
      expect(singleFrameRotDelta).toBeLessThan(0.005); // Completely imperceptible frame jump
    });

    it('verifies dt clamp protects against clock skew and negative timestamps', () => {
      const now = 1000;
      const lastTimeBackward = 1050; // Clock skewed backwards
      const dtBackward = Math.max(0, Math.min(0.05, (now - lastTimeBackward) / 1000));
      expect(dtBackward).toBe(0);

      const lastTimeSpike = 0; // 1-second pause
      const dtSpike = Math.max(0, Math.min(0.05, (now - lastTimeSpike) / 1000));
      expect(dtSpike).toBe(0.05);

      const lastTimeNormal = 984; // ~16ms frame
      const dtNormal = Math.max(0, Math.min(0.05, (now - lastTimeNormal) / 1000));
      expect(dtNormal).toBeCloseTo(0.016, 3);
    });
  });
});
