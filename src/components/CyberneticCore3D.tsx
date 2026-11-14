import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface CyberneticCore3DProps {
  className?: string;
  size?: number;
}

export default function CyberneticCore3D({ className = '' }: CyberneticCore3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 14;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group to hold all 3D orbital structures and respond to mouse tilt
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Color definitions aligned with Sainpse branding
    const tealColor = new THREE.Color('#38ada9');
    const brightTeal = new THREE.Color('#6be7d4');
    const amberColor = new THREE.Color('#fde68a');
    const roseColor = new THREE.Color('#fecdd3');

    // 1. Primary Orbit Ring (Teal wireframe torus)
    const ring1Geo = new THREE.TorusGeometry(4.2, 0.025, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: tealColor,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.35;
    coreGroup.add(ring1);

    // 2. Secondary Orbit Ring (Amber tilted counter-ring)
    const ring2Geo = new THREE.TorusGeometry(4.8, 0.02, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: amberColor,
      transparent: true,
      opacity: 0.4,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.25;
    ring2.rotation.y = Math.PI * 0.2;
    coreGroup.add(ring2);

    // 3. Third Orbit Ring (Rose outermost boundary)
    const ring3Geo = new THREE.TorusGeometry(5.4, 0.015, 16, 100);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: roseColor,
      transparent: true,
      opacity: 0.3,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.y = Math.PI * 0.4;
    coreGroup.add(ring3);

    // 4. Geodesic Wireframe Inner Cage
    const icosahedronGeo = new THREE.IcosahedronGeometry(2.4, 1);
    const icosahedronMat = new THREE.MeshBasicMaterial({
      color: brightTeal,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const cage = new THREE.Mesh(icosahedronGeo, icosahedronMat);
    coreGroup.add(cage);

    // 5. Orbiting Quantum Nodes along Ring 1
    const nodeCount = 5;
    const nodeGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: brightTeal,
      transparent: true,
      opacity: 0.9,
    });

    const nodes: THREE.Mesh[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      coreGroup.add(node);
      nodes.push(node);
    }

    // 6. Volumetric Ambient Dust Particles
    const particleCount = prefersReducedMotion ? 40 : 120;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 2.5 + Math.random() * 5.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      particlePositions[i3] = radius * Math.cos(theta) * Math.cos(phi);
      particlePositions[i3 + 1] = radius * Math.sin(phi);
      particlePositions[i3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const color = Math.random() > 0.6 ? brightTeal : Math.random() > 0.3 ? amberColor : tealColor;
      particleColors[i3] = color.r;
      particleColors[i3 + 1] = color.g;
      particleColors[i3 + 2] = color.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const particleCloud = new THREE.Points(particleGeo, particleMat);
    coreGroup.add(particleCloud);

    // Mouse Tracking for Interactive 3D Perspective Tilt
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse.targetX = normX * 0.45;
      mouse.targetY = normY * 0.35;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Window Resize
    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      coreGroup.rotation.y = mouse.x + elapsed * 0.08;
      coreGroup.rotation.x = -mouse.y + Math.sin(elapsed * 0.2) * 0.05;

      // Rotate individual components
      cage.rotation.x += 0.003;
      cage.rotation.z += 0.002;
      ring1.rotation.z += 0.004;
      ring2.rotation.z -= 0.003;
      ring3.rotation.x += 0.002;
      particleCloud.rotation.y -= 0.001;

      // Update orbiting quantum nodes along ring 1
      nodes.forEach((node, idx) => {
        const angle = elapsed * 0.6 + (idx / nodeCount) * Math.PI * 2;
        const r = 4.2;
        // Position along tilted plane of ring1
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r * Math.sin(ring1.rotation.x);
        const z = Math.sin(angle) * r * Math.cos(ring1.rotation.x);
        node.position.set(x, y, z);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      icosahedronGeo.dispose();
      icosahedronMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}
