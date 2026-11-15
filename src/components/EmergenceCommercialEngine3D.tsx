import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface EmergenceCommercialEngine3DProps {
  theme?: 'dark' | 'light';
  className?: string;
  intensity?: 'quiet' | 'cinematic' | 'spectacle';
  activePillar?: number | null;
}

/**
 * Generates a soft feathered circular radial-gradient sprite texture for WebGL particles.
 * Falls back gracefully to null in headless environments without Canvas 2D support.
 */
function createGlowTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.28, 'rgba(255, 255, 255, 0.72)');
    gradient.addColorStop(0.65, 'rgba(255, 255, 255, 0.14)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  } catch {
    return null;
  }
}

/**
 * EmergenceCommercialEngine3D
 * Refined celestial astrolabe & harmonic Fibonacci constellation.
 * Responds softly to pointer proximity and active proposal pillars without obscuring the central mark.
 */
export default function EmergenceCommercialEngine3D({
  theme = 'dark',
  className = '',
  intensity = 'spectacle',
  activePillar = null,
}: EmergenceCommercialEngine3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const activePillarRef = useRef<number | null>(activePillar);
  activePillarRef.current = activePillar;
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

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    const aspect = width / height;
    camera.position.z = aspect < 1 ? 16.2 / aspect : 16.2;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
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

    const getThemeColors = (isLight: boolean) => ({
      primaryTeal: new THREE.Color(isLight ? '#0d7470' : '#2be4dc'),
      secondaryAmber: new THREE.Color(isLight ? '#b45309' : '#f2ca58'),
      accentRose: new THREE.Color(isLight ? '#9f1239' : '#f3bcc4'),
      structureSlate: new THREE.Color(isLight ? '#0369a1' : '#5eead4'),
      filamentColor: new THREE.Color(isLight ? '#0f766e' : '#38ada9'),
      particleOpacity: isLight ? 0.58 : 0.72,
      ringOpacity1: isLight ? 0.42 : 0.34,
      ringOpacity2: isLight ? 0.32 : 0.22,
      ringOpacity3: isLight ? 0.2 : 0.14,
      latticeOpacity: isLight ? 0.1 : 0.07,
      filamentOpacity: isLight ? 0.14 : 0.1,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const initialColors = getThemeColors(themeRef.current === 'light');
    const glowTexture = createGlowTexture();

    // Precision Hairline Meridian 1: Primary Equatorial Arc
    const ring1Geo = new THREE.TorusGeometry(4.55, 0.013, 12, 180);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: initialColors.primaryTeal,
      transparent: true,
      opacity: initialColors.ringOpacity1,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = -Math.PI * 0.08;
    engineGroup.add(ring1);

    // Precision Hairline Meridian 2: Inclined Amber Balance Arc
    const ring2Geo = new THREE.TorusGeometry(5.1, 0.01, 12, 180);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: initialColors.secondaryAmber,
      transparent: true,
      opacity: initialColors.ringOpacity2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.31;
    ring2.rotation.y = Math.PI * 0.24;
    engineGroup.add(ring2);

    // Precision Hairline Meridian 3: Outer Horizon Boundary
    const ring3Geo = new THREE.TorusGeometry(5.6, 0.008, 12, 160);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: initialColors.structureSlate,
      transparent: true,
      opacity: initialColors.ringOpacity3,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.y = Math.PI * 0.48;
    ring3.rotation.x = Math.PI * 0.12;
    engineGroup.add(ring3);

    // Whisper-Quiet Inner Architectural Geodesic Frame (leaves center emblem crisp)
    const latticeGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const latticeMat = new THREE.MeshBasicMaterial({
      color: initialColors.structureSlate,
      wireframe: true,
      transparent: true,
      opacity: initialColors.latticeOpacity,
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    engineGroup.add(latticeMesh);

    // 3 Symmetrical Proposal Value Beacons (Node Core + Soft Halo Ring)
    const pillarColors = [
      initialColors.primaryTeal,
      initialColors.secondaryAmber,
      initialColors.accentRose,
    ];
    const beaconGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const haloGeo = new THREE.RingGeometry(0.15, 0.185, 32);
    const beaconNodes: {
      group: THREE.Group;
      coreMat: THREE.MeshBasicMaterial;
      halo: THREE.Mesh;
      haloMat: THREE.MeshBasicMaterial;
      baseAngle: number;
    }[] = [];

    // Align triad phases near top-right (0), bottom-right (1), bottom-left (2)
    const triadAngles = [Math.PI * 0.22, -Math.PI * 0.28, Math.PI * 1.12];
    for (let i = 0; i < 3; i++) {
      const group = new THREE.Group();
      const coreMat = new THREE.MeshBasicMaterial({
        color: pillarColors[i],
        transparent: true,
        opacity: 0.72,
      });
      const core = new THREE.Mesh(beaconGeo, coreMat);
      const haloMat = new THREE.MeshBasicMaterial({
        color: pillarColors[i],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      group.add(core);
      group.add(halo);
      engineGroup.add(group);
      beaconNodes.push({
        group,
        coreMat,
        halo,
        haloMat,
        baseAngle: triadAngles[i],
      });
    }

    // Harmonic Fibonacci Particle Shell + Subtle Magnetic Dispersion
    const particleCount = prefersReducedMotion
      ? 60
      : intensity === 'quiet'
        ? 95
        : intensity === 'cinematic'
          ? 150
          : 210;

    const particlePositions = new Float32Array(particleCount * 3);
    const particleBase = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleColorSeeds = new Float32Array(particleCount);
    const particlePhases = new Float32Array(particleCount);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const t = particleCount > 1 ? i / (particleCount - 1) : 0.5;
      const y = 1 - t * 2;
      const radialSlice = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const shellJitter = 4.05 + ((i * 73) % 100) * 0.014;

      const x = Math.cos(theta) * radialSlice * shellJitter;
      const py = y * shellJitter;
      const z = Math.sin(theta) * radialSlice * shellJitter;

      particleBase[i3] = x;
      particleBase[i3 + 1] = py;
      particleBase[i3 + 2] = z;
      particlePositions[i3] = x;
      particlePositions[i3 + 1] = py;
      particlePositions[i3 + 2] = z;

      particlePhases[i] = (i * 0.37) % (Math.PI * 2);

      const seed = (i * 0.6180339887) % 1;
      particleColorSeeds[i] = seed;
      const col = seed > 0.55
        ? initialColors.primaryTeal
        : seed > 0.25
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
      size: glowTexture ? 0.22 : 0.09,
      map: glowTexture,
      alphaTest: 0.01,
      vertexColors: true,
      transparent: true,
      opacity: initialColors.particleOpacity,
      blending: initialColors.blending,
      depthWrite: false,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    engineGroup.add(particleCloud);

    // Subtle Constellation Filaments connecting proximate Fibonacci shell points
    const filamentCoords: number[] = [];
    const maxConnections = 42;
    for (let i = 0; i < particleCount && filamentCoords.length / 6 < maxConnections; i += 4) {
      const ix = particleBase[i * 3];
      const iy = particleBase[i * 3 + 1];
      const iz = particleBase[i * 3 + 2];
      let nearestIdx = -1;
      let nearestDistSq = Infinity;

      for (let j = i + 1; j < particleCount; j++) {
        const dx = particleBase[j * 3] - ix;
        const dy = particleBase[j * 3 + 1] - iy;
        const dz = particleBase[j * 3 + 2] - iz;
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq > 0.45 && distSq < 2.9 && distSq < nearestDistSq) {
          nearestDistSq = distSq;
          nearestIdx = j;
        }
      }

      if (nearestIdx !== -1) {
        filamentCoords.push(
          ix, iy, iz,
          particleBase[nearestIdx * 3],
          particleBase[nearestIdx * 3 + 1],
          particleBase[nearestIdx * 3 + 2]
        );
      }
    }

    const filamentGeo = new THREE.BufferGeometry();
    filamentGeo.setAttribute('position', new THREE.Float32BufferAttribute(filamentCoords, 3));
    const filamentMat = new THREE.LineBasicMaterial({
      color: initialColors.filamentColor,
      transparent: true,
      opacity: initialColors.filamentOpacity,
    });
    const filamentLines = new THREE.LineSegments(filamentGeo, filamentMat);
    particleCloud.add(filamentLines);

    // Dynamic In-Place Theme Recoloring
    const updateThemeMaterials = (activeTheme: 'dark' | 'light') => {
      const isLight = activeTheme === 'light';
      const colors = getThemeColors(isLight);

      ring1Mat.color.copy(colors.primaryTeal);
      ring1Mat.opacity = colors.ringOpacity1;
      ring1Mat.needsUpdate = true;

      ring2Mat.color.copy(colors.secondaryAmber);
      ring2Mat.opacity = colors.ringOpacity2;
      ring2Mat.needsUpdate = true;

      ring3Mat.color.copy(colors.structureSlate);
      ring3Mat.opacity = colors.ringOpacity3;
      ring3Mat.needsUpdate = true;

      latticeMat.color.copy(colors.structureSlate);
      latticeMat.opacity = colors.latticeOpacity;
      latticeMat.needsUpdate = true;

      filamentMat.color.copy(colors.filamentColor);
      filamentMat.opacity = colors.filamentOpacity;
      filamentMat.needsUpdate = true;

      const themeBeaconColors = [colors.primaryTeal, colors.secondaryAmber, colors.accentRose];
      beaconNodes.forEach((node, idx) => {
        node.coreMat.color.copy(themeBeaconColors[idx]);
        node.haloMat.color.copy(themeBeaconColors[idx]);
      });

      particleMat.blending = colors.blending;
      particleMat.opacity = colors.particleOpacity;
      particleMat.needsUpdate = true;

      const colAttr = particleGeo.getAttribute('color') as THREE.BufferAttribute | undefined;
      if (colAttr) {
        const arr = colAttr.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          const seed = particleColorSeeds[i];
          const col = seed > 0.55
            ? colors.primaryTeal
            : seed > 0.25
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

    // 3. Weighted Pointer Parallax & Cursor Magnetism
    const mouse = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      rawX: 0,
      rawY: 0,
      smoothRawX: 0,
      smoothRawY: 0,
      energy: 0,
    };
    let lastPointerX = 0;
    let lastPointerY = 0;
    let hasPointerMoved = false;

    const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

    const handlePointerMove = (e: PointerEvent) => {
      if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const normX = clamp((e.clientX / vw) * 2 - 1, -1, 1);
      const normY = clamp(-(e.clientY / vh) * 2 + 1, -1, 1);

      mouse.targetX = normX * 0.24;
      mouse.targetY = normY * 0.18;
      mouse.rawX = normX * 4.5;
      mouse.rawY = normY * 4.5;

      if (!hasPointerMoved) {
        hasPointerMoved = true;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        return;
      }

      const delta = Math.abs(e.clientX - lastPointerX) + Math.abs(e.clientY - lastPointerY);
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      mouse.energy = Math.min(mouse.energy + delta * 0.0012, 0.35);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    // 4. Responsive Framing with ResizeObserver
    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 600;
      const currentAspect = w / h;
      camera.aspect = currentAspect;
      camera.position.z = currentAspect < 1 ? 16.2 / currentAspect : 16.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);
    }

    // 5. Viewport Occlusion Detection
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

    // 7. Calm Celestial Animation Loop
    const clock = new THREE.Clock();
    let lastTime = performance.now();
    let baseRotationY = 0;
    let beaconDrift = 0;
    let focusTiltX = 0;
    let focusTiltY = 0;
    let shellExpand = 1;
    let horizonExpand = 1;
    let cadenceMultiplier = 1;
    let neuralIllumination = 0;
    const beaconScales = [1, 1, 1];
    const scratchVector = new THREE.Vector3();

    const pillarTargets = [
      { x: -0.09, y: 0.14 },
      { x: 0.11, y: 0.11 },
      { x: 0.06, y: -0.16 },
    ];

    const animate = () => {
      if (!isVisible || isContextLost) return;
      animationId = requestAnimationFrame(animate);

      const now = performance.now();
      const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = clock.getElapsedTime();

      const damp = 1 - Math.exp(-4.2 * dt);
      const moodDamp = 1 - Math.exp(-2.8 * dt);
      mouse.x += (mouse.targetX - mouse.x) * damp;
      mouse.y += (mouse.targetY - mouse.y) * damp;
      mouse.smoothRawX += (mouse.rawX - mouse.smoothRawX) * damp;
      mouse.smoothRawY += (mouse.rawY - mouse.smoothRawY) * damp;
      mouse.energy *= Math.exp(-2.6 * dt);

      const activeIdx = activePillarRef.current;
      const targetTilt = activeIdx !== null && activeIdx >= 0 && activeIdx < 3
        ? pillarTargets[activeIdx]
        : { x: 0, y: 0 };
      focusTiltX += (targetTilt.x - focusTiltX) * damp;
      focusTiltY += (targetTilt.y - focusTiltY) * damp;

      // Subtle mood targets:
      // 0 (Expand): gently widens Fibonacci shell & outer horizon ring
      // 1 (Automate): synchronizes meridian rings into harmonious precision cadence
      // 2 (Augment): softly illuminates inner geodesic lattice & constellation filaments
      const targetShellExpand = activeIdx === 0 ? 1.07 : 1.0;
      const targetHorizonExpand = activeIdx === 0 ? 1.045 : 1.0;
      const targetCadence = activeIdx === 1 ? 1.55 : 1.0;
      const targetNeural = activeIdx === 2 ? 1.0 : 0.0;

      shellExpand += (targetShellExpand - shellExpand) * moodDamp;
      horizonExpand += (targetHorizonExpand - horizonExpand) * moodDamp;
      cadenceMultiplier += (targetCadence - cadenceMultiplier) * moodDamp;
      neuralIllumination += (targetNeural - neuralIllumination) * moodDamp;

      // Calm, weighted celestial precession
      baseRotationY += dt * 0.045;
      engineGroup.rotation.y = mouse.x + focusTiltY + Math.sin(elapsed * 0.18) * 0.12;
      engineGroup.rotation.x = -mouse.y + focusTiltX + Math.cos(elapsed * 0.14) * 0.05;

      ring1.rotation.z += dt * 0.065 * cadenceMultiplier;
      ring2.rotation.z -= dt * 0.048 * cadenceMultiplier;
      ring3.rotation.x += dt * 0.028 * cadenceMultiplier;
      ring3.scale.setScalar(horizonExpand);

      const targetRing1X = activeIdx === 1 ? Math.PI * 0.32 : Math.PI * 0.36;
      const targetRing2X = activeIdx === 1 ? -Math.PI * 0.25 : -Math.PI * 0.31;
      ring1.rotation.x += (targetRing1X - ring1.rotation.x) * moodDamp;
      ring2.rotation.x += (targetRing2X - ring2.rotation.x) * moodDamp;

      const isLightNow = themeRef.current === 'light';
      const baseLatticeOp = isLightNow ? 0.1 : 0.07;
      const baseFilamentOp = isLightNow ? 0.14 : 0.1;
      latticeMat.opacity = baseLatticeOp + neuralIllumination * (isLightNow ? 0.09 : 0.08);
      filamentMat.opacity = baseFilamentOp + neuralIllumination * (isLightNow ? 0.13 : 0.14);

      latticeMesh.rotation.y = baseRotationY * 0.65;
      latticeMesh.rotation.x = Math.sin(elapsed * 0.2) * 0.08;
      particleCloud.rotation.y = baseRotationY * 0.5;
      particleCloud.rotation.x = Math.sin(elapsed * 0.15) * 0.04;

      // Update Fibonacci particle breathing, Expand radius, & cursor proximity halo bloom
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute | undefined;
      if (posAttr) {
        const arr = posAttr.array as Float32Array;
        const influenceRadiusSq = 9.0;
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          const bx = particleBase[i3];
          const by = particleBase[i3 + 1];
          const bz = particleBase[i3 + 2];

          const harmonic = (1 + Math.sin(elapsed * 0.7 + particlePhases[i]) * 0.022) * shellExpand;
          let px = bx * harmonic;
          let py = by * harmonic;
          let pz = bz * harmonic;

          if (hasPointerMoved) {
            const dx = px - mouse.smoothRawX;
            const dy = py - mouse.smoothRawY;
            const distSq = dx * dx + dy * dy;
            if (distSq < influenceRadiusSq) {
              const strength = (1 - distSq / influenceRadiusSq) * (0.14 + mouse.energy * 0.35);
              px += bx * strength * 0.06;
              py += by * strength * 0.06;
              pz += bz * strength * 0.06;
            }
          }

          arr[i3] = px;
          arr[i3 + 1] = py;
          arr[i3 + 2] = pz;
        }
        posAttr.needsUpdate = true;
      }

      // Position & pulse the 3 proposal beacons along the primary meridian
      beaconDrift += dt * 0.14;
      for (let i = 0; i < beaconNodes.length; i++) {
        const node = beaconNodes[i];
        const angle = node.baseAngle + Math.sin(beaconDrift + i * 2.1) * 0.14;
        scratchVector.set(Math.cos(angle) * 4.55, Math.sin(angle) * 4.55, 0);
        scratchVector.applyEuler(ring1.rotation);
        node.group.position.copy(scratchVector);
        node.halo.lookAt(camera.position);

        const isFocused = activeIdx === i;
        const targetScale = isFocused ? 1.55 : 1.0;
        beaconScales[i] += (targetScale - beaconScales[i]) * (1 - Math.exp(-6.0 * dt));
        node.halo.scale.setScalar(beaconScales[i] + Math.sin(elapsed * 2.2 + i) * 0.06);
        node.haloMat.opacity += ((isFocused ? 0.88 : 0.32) - node.haloMat.opacity) * (1 - Math.exp(-6.0 * dt));
        node.coreMat.opacity += ((isFocused ? 1.0 : 0.68) - node.coreMat.opacity) * (1 - Math.exp(-6.0 * dt));
      }

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      engineGroup.rotation.set(0.18, 0.28, 0);
      for (let i = 0; i < beaconNodes.length; i++) {
        const node = beaconNodes[i];
        scratchVector.set(Math.cos(node.baseAngle) * 4.55, Math.sin(node.baseAngle) * 4.55, 0);
        scratchVector.applyEuler(ring1.rotation);
        node.group.position.copy(scratchVector);
      }
      renderer.render(scene, camera);
    } else {
      animationId = requestAnimationFrame(animate);
    }

    // 8. Recursive Disposal on Unmount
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

      scene.traverse((object) => {
        const renderable = object as THREE.Mesh | THREE.Points | THREE.LineSegments;
        if (renderable.geometry) {
          renderable.geometry.dispose();
        }
        if (renderable.material) {
          if (Array.isArray(renderable.material)) {
            renderable.material.forEach((m) => m.dispose());
          } else {
            renderable.material.dispose();
          }
        }
      });

      if (glowTexture) {
        glowTexture.dispose();
      }

      renderer.dispose();
      renderer.forceContextLoss();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [intensity]);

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
