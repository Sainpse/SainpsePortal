import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface EmergenceCommercialEngine3DProps {
  theme?: 'dark' | 'light';
  className?: string;
  intensity?: 'quiet' | 'cinematic' | 'spectacle';
}

/**
 * EmergenceCommercialEngine3D
 * Monumental cybernetic 3D commercialization engine representing
 * capital velocity, applied machine intelligence, and systems engineering.
 * Pure Three.js imperative rendering inside a React lifecycle wrapper.
 */
export default function EmergenceCommercialEngine3D({
  theme = 'dark',
  className = '',
  intensity = 'spectacle',
}: EmergenceCommercialEngine3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const themeUpdaterRef = useRef<((t: 'dark' | 'light') => void) | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let isVisible = true;
    let isContextLost = false;
    let animationId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;

    // 1. Scene, Camera, WebGLRenderer Setup
    const scene = new THREE.Scene();
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const aspect = width / height;
    camera.position.z = aspect < 1 ? 16.5 / aspect : 16.5;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Graceful fallback if WebGL is unavailable (e.g. test environment / headless)
      return;
    }

    if (!renderer || !renderer.domElement) return;

    const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // 2. Scene Graph Structure
    const engineGroup = new THREE.Group();
    scene.add(engineGroup);

    // Color Palette Generator
    const getThemeColors = (isLight: boolean) => ({
      primaryTeal: new THREE.Color(isLight ? '#087a75' : '#13d9d1'),
      secondaryAmber: new THREE.Color(isLight ? '#b45309' : '#f7d760'),
      accentRose: new THREE.Color(isLight ? '#9f1239' : '#f3bcc4'),
      structureTitanium: new THREE.Color(isLight ? '#0f1716' : '#2dd4bf'),
      coreEmissive: new THREE.Color(isLight ? '#087a75' : '#13d9d1'),
      particleOpacity: isLight ? 0.6 : 0.75,
      ringOpacity1: isLight ? 0.85 : 0.65,
      ringOpacity2: isLight ? 0.75 : 0.45,
      ringOpacity3: isLight ? 0.5 : 0.3,
      knotOpacity: isLight ? 0.4 : 0.22,
      coreCageOpacity: isLight ? 0.5 : 0.35,
      nucleusOpacity: isLight ? 0.75 : 0.6,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const initialColors = getThemeColors(themeRef.current === 'light');

    // Gimbal Ring 1: Primary Cyan/Teal Accelerator
    const ring1Geo = new THREE.TorusGeometry(4.8, 0.035, 16, 140);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: initialColors.primaryTeal,
      transparent: true,
      opacity: initialColors.ringOpacity1,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    engineGroup.add(ring1);

    // Gimbal Ring 2: Secondary Amber Counter-Rotor
    const ring2Geo = new THREE.TorusGeometry(5.4, 0.028, 16, 140);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: initialColors.secondaryAmber,
      transparent: true,
      opacity: initialColors.ringOpacity2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.25;
    engineGroup.add(ring2);

    // Gimbal Ring 3: Equatorial Boundary Rail
    const ring3Geo = new THREE.TorusGeometry(6.0, 0.018, 16, 120);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: initialColors.structureTitanium,
      transparent: true,
      opacity: initialColors.ringOpacity3,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.y = Math.PI * 0.5;
    engineGroup.add(ring3);

    // Kinetic Accelerator Coil (Torus Knot Rotor)
    const knotGeo = new THREE.TorusKnotGeometry(2.8, 0.06, 160, 20, 2, 5);
    const knotMat = new THREE.MeshBasicMaterial({
      color: initialColors.primaryTeal,
      wireframe: true,
      transparent: true,
      opacity: initialColors.knotOpacity,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    engineGroup.add(knotMesh);

    // Polyhedral Neural Quantum Core: Outer Icosahedron Wireframe Cage
    const coreGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: initialColors.coreEmissive,
      wireframe: true,
      transparent: true,
      opacity: initialColors.coreCageOpacity,
    });
    const coreCage = new THREE.Mesh(coreGeo, coreMat);
    engineGroup.add(coreCage);

    // Polyhedral Neural Quantum Core: Inner Glowing Octahedron Nucleus
    const nucleusGeo = new THREE.OctahedronGeometry(0.7, 0);
    const nucleusMat = new THREE.MeshBasicMaterial({
      color: initialColors.secondaryAmber,
      wireframe: true,
      transparent: true,
      opacity: initialColors.nucleusOpacity,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    engineGroup.add(nucleus);

    // 8 Orbiting Commercial Relay Satellites
    const nodeCount = 8;
    const nodeGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: initialColors.secondaryAmber,
      transparent: true,
      opacity: 0.95,
    });
    const nodes: THREE.Mesh[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      engineGroup.add(node);
      nodes.push(node);
    }

    // Volumetric Holographic Particle Mesh (260 procedural data coordinates)
    const particleCount = prefersReducedMotion
      ? 60
      : intensity === 'quiet'
        ? 100
        : intensity === 'cinematic'
          ? 180
          : 260;

    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleColorSeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 2.2 + Math.random() * 5.3;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      particlePositions[i3] = radius * Math.cos(theta) * Math.cos(phi);
      particlePositions[i3 + 1] = radius * Math.sin(phi);
      particlePositions[i3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const seed = Math.random();
      particleColorSeeds[i] = seed;
      const col = seed > 0.6
        ? initialColors.primaryTeal
        : seed > 0.35
          ? initialColors.secondaryAmber
          : initialColors.accentRose;

      particleColors[i3] = col.r;
      particleColors[i3 + 1] = col.g;
      particleColors[i3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: initialColors.particleOpacity,
      blending: initialColors.blending,
      depthWrite: false,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    engineGroup.add(particleCloud);

    // In-Place Dynamic Theme Update Subroutine
    const updateThemeMaterials = (activeTheme: 'dark' | 'light') => {
      const isLight = activeTheme === 'light';
      const colors = getThemeColors(isLight);

      ring1Mat.color.copy(colors.primaryTeal);
      ring1Mat.opacity = colors.ringOpacity1;
      ring1Mat.needsUpdate = true;

      ring2Mat.color.copy(colors.secondaryAmber);
      ring2Mat.opacity = colors.ringOpacity2;
      ring2Mat.needsUpdate = true;

      ring3Mat.color.copy(colors.structureTitanium);
      ring3Mat.opacity = colors.ringOpacity3;
      ring3Mat.needsUpdate = true;

      knotMat.color.copy(colors.primaryTeal);
      knotMat.opacity = colors.knotOpacity;
      knotMat.needsUpdate = true;

      coreMat.color.copy(colors.coreEmissive);
      coreMat.opacity = colors.coreCageOpacity;
      coreMat.needsUpdate = true;

      nucleusMat.color.copy(colors.secondaryAmber);
      nucleusMat.opacity = colors.nucleusOpacity;
      nucleusMat.needsUpdate = true;

      nodeMat.color.copy(colors.secondaryAmber);
      nodeMat.opacity = isLight ? 0.95 : 0.9;
      nodeMat.needsUpdate = true;

      particleMat.blending = colors.blending;
      particleMat.opacity = colors.particleOpacity;
      particleMat.needsUpdate = true;

      // Update particle vertex colors buffer
      const colAttr = particleGeo.getAttribute('color') as THREE.BufferAttribute | undefined;
      if (colAttr) {
        const arr = colAttr.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          const seed = particleColorSeeds[i];
          const col = seed > 0.6
            ? colors.primaryTeal
            : seed > 0.35
              ? colors.secondaryAmber
              : colors.accentRose;
          arr[i3] = col.r;
          arr[i3 + 1] = col.g;
          arr[i3 + 2] = col.b;
        }
        colAttr.needsUpdate = true;
      }
    };

    themeUpdaterRef.current = updateThemeMaterials;
    updateThemeMaterials(themeRef.current);

    // 3. Decoupled Pointer Parallax & Impulse Acceleration
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0, impulse: 1.0 };
    let hasPointerMoved = false;
    let lastPointerX = 0;
    let lastPointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const normX = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
      const normY = -(e.clientY / (window.innerHeight || 1)) * 2 + 1;
      mouse.targetX = normX * 0.45;
      mouse.targetY = normY * 0.35;

      if (!hasPointerMoved) {
        hasPointerMoved = true;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        return;
      }

      const deltaX = Math.abs(e.clientX - lastPointerX);
      const deltaY = Math.abs(e.clientY - lastPointerY);
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      mouse.impulse = Math.min(mouse.impulse + (deltaX + deltaY) * 0.0025, 2.2);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    // 4. Responsive Framing with Clamped DPR & ResizeObserver
    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 600;
      const currentAspect = w / h;
      camera.aspect = currentAspect;
      camera.position.z = currentAspect < 1 ? 16.5 / currentAspect : 16.5;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);
    }

    // 5. Viewport Occlusion Detection (IntersectionObserver)
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          const wasVisible = isVisible;
          isVisible = entry.isIntersecting;
          if (isVisible && !wasVisible && !prefersReducedMotion && !isContextLost) {
            lastTime = performance.now();
            animationId = requestAnimationFrame(animate);
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(container);
    }

    // 6. WebGL Context Loss & Restoration Handling
    const canvas = renderer.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = 0;
      }
    };

    const handleContextRestored = () => {
      isContextLost = false;
      if (isVisible && !prefersReducedMotion) {
        lastTime = performance.now();
        animationId = requestAnimationFrame(animate);
      }
    };

    canvas.addEventListener('webglcontextlost', handleContextLost, false);
    canvas.addEventListener('webglcontextrestored', handleContextRestored, false);

    // 7. Kinetic Animation Loop
    const clock = new THREE.Clock();
    let lastTime = performance.now();
    let baseRotationY = 0;
    let orbitPhase1 = 0;
    let orbitPhase2 = 0;

    const scratchVector = new THREE.Vector3();

    const animate = () => {
      if (!isVisible || isContextLost) return;
      animationId = requestAnimationFrame(animate);

      const now = performance.now();
      const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = clock.getElapsedTime();

      // Exponential dampening lerp
      const factor = 1 - Math.exp(-6.0 * dt);
      mouse.x += (mouse.targetX - mouse.x) * factor;
      mouse.y += (mouse.targetY - mouse.y) * factor;

      // Exponential decay of cursor velocity impulse back to baseline 1.0
      mouse.impulse += (1.0 - mouse.impulse) * (1 - Math.exp(-3.0 * dt));

      // Compound engine perspective tilt
      baseRotationY += dt * 0.07 * mouse.impulse;
      engineGroup.rotation.y = mouse.x + baseRotationY;
      engineGroup.rotation.x = -mouse.y + Math.sin(elapsed * 0.25) * 0.06;

      // Gimbal sub-assembly kinetics
      knotMesh.rotation.z += 0.005 * mouse.impulse;
      knotMesh.rotation.y -= 0.003 * mouse.impulse;
      ring1.rotation.z += 0.006 * mouse.impulse;
      ring2.rotation.z -= 0.005 * mouse.impulse;
      ring3.rotation.x += 0.002;
      coreCage.rotation.x += 0.004;
      coreCage.rotation.y += 0.006;
      nucleus.rotation.y -= 0.01;
      nucleus.rotation.z += 0.008;
      particleCloud.rotation.y -= 0.0015;

      // 8 Orbiting commercial relay satellites along gimbal ring coordinate planes
      orbitPhase1 += dt * 0.75 * mouse.impulse;
      orbitPhase2 -= dt * 0.65 * mouse.impulse;

      for (let i = 0; i < nodeCount; i++) {
        const isRing1 = i < 4;
        const ring = isRing1 ? ring1 : ring2;
        const radius = isRing1 ? 4.8 : 5.4;
        const phaseOffset = ((isRing1 ? i : i - 4) / 4) * Math.PI * 2;
        const angle = (isRing1 ? orbitPhase1 : orbitPhase2) + phaseOffset;

        scratchVector.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
        scratchVector.applyEuler(ring.rotation);
        nodes[i].position.copy(scratchVector);
      }

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      // Static isometric hero perspective
      engineGroup.rotation.set(0.28, 0.42, 0);
      renderer.render(scene, camera);
    } else {
      animationId = requestAnimationFrame(animate);
    }

    // 8. Deep Recursive Garbage Collection and Explicit Disposal on Unmount
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      if (typeof window !== 'undefined') {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();

      // Deep recursive scene traversal disposal
      scene.traverse((object) => {
        if ((object as THREE.Mesh).isMesh || (object as THREE.Points).isPoints) {
          const mesh = object as THREE.Mesh | THREE.Points;
          if (mesh.geometry) {
            mesh.geometry.dispose();
          }
          if (mesh.material) {
            if (Array.isArray(mesh.material)) {
              mesh.material.forEach((m) => m.dispose());
            } else {
              mesh.material.dispose();
            }
          }
        }
      });

      renderer.dispose();
      renderer.forceContextLoss();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [intensity]);

  // Reactive theme prop listener triggering dynamic in-place material update
  useEffect(() => {
    if (themeUpdaterRef.current) {
      themeUpdaterRef.current(theme);
    }
  }, [theme]);

  return (
    <div
      ref={mountRef}
      data-testid="emergence-commercial-engine-3d"
      className={`absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}
