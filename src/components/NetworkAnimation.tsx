import React, { useRef, useEffect } from 'react';

type NetworkAnimationProps = {
  mode?: 'calm' | 'dynamic';
  isMobile?: boolean;
  reducedMotion?: boolean;
};

const NetworkAnimation = ({ mode = 'dynamic', isMobile = false, reducedMotion = false }: NetworkAnimationProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerPos = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });
  const scrollMultiplier = useRef(1);
  const pulseRef = useRef(0);
  const pulseDirectionRef = useRef(1);
  const parallaxTarget = useRef({ x: 0, y: 0 });
  const parallaxCurrent = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId: number;

    const settings = (() => {
      if (reducedMotion) {
        return { particles: isMobile ? 20 : 30, speed: 0.2, linkDistance: 90, pointerForce: 0, glow: 0.1 };
      }
      if (mode === 'calm') {
        return { particles: isMobile ? 35 : 55, speed: 0.35, linkDistance: 130, pointerForce: 0.035, glow: 0.3 };
      }
      return { particles: isMobile ? 55 : 85, speed: 0.55, linkDistance: 160, pointerForce: 0.07, glow: 0.45 };
    })();

    const setSize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    setSize();
    window.addEventListener('resize', setSize);

    const handleScroll = () => {
      scrollMultiplier.current = 1 + window.scrollY / 600;
    };
    window.addEventListener('scroll', handleScroll);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointerPos.current.x = clientX - rect.left;
      pointerPos.current.y = clientY - rect.top;
      parallaxTarget.current.x = ((clientX / window.innerWidth) - 0.5) * (isMobile ? 10 : 20);
      parallaxTarget.current.y = ((clientY / window.innerHeight) - 0.5) * (isMobile ? 6 : 12);
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };

    const handlePointerLeave = () => {
      pointerPos.current = { x: null, y: null };
      parallaxTarget.current = { x: 0, y: 0 };
    };

    if (!reducedMotion) {
      canvas.addEventListener('mousemove', handleMouseMove);
      canvas.addEventListener('mouseleave', handlePointerLeave);
      canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
      canvas.addEventListener('touchend', handlePointerLeave);
    }

    const particles = Array.from({ length: settings.particles }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * settings.speed,
      vy: (Math.random() - 0.5) * settings.speed,
      size: Math.random() * 2 + 1,
      baseSize: Math.random() * 2 + 1,
    }));

    const draw = () => {
      if (!ctx) return;

      pulseRef.current += 0.02 * pulseDirectionRef.current;
      if (pulseRef.current >= 1) {
        pulseRef.current = 1;
        pulseDirectionRef.current = -1;
      } else if (pulseRef.current <= 0.3) {
        pulseRef.current = 0.3;
        pulseDirectionRef.current = 1;
      }

      parallaxCurrent.current.x += (parallaxTarget.current.x - parallaxCurrent.current.x) * 0.05;
      parallaxCurrent.current.y += (parallaxTarget.current.y - parallaxCurrent.current.y) * 0.05;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(parallaxCurrent.current.x, parallaxCurrent.current.y);

      particles.forEach((p) => {
        p.x += p.vx * scrollMultiplier.current;
        p.y += p.vy * scrollMultiplier.current;

        if (p.x < 0 || p.x > canvas.width) p.vx = -p.vx;
        if (p.y < 0 || p.y > canvas.height) p.vy = -p.vy;

        ctx.shadowBlur = 0;

        if (pointerPos.current.x !== null && pointerPos.current.y !== null && settings.pointerForce) {
          const dx = p.x - pointerPos.current.x;
          const dy = p.y - pointerPos.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < settings.linkDistance) {
            const influence = 1 - dist / settings.linkDistance;
            p.size = p.baseSize * (1 + influence * 0.8);
            ctx.shadowBlur = 20 * settings.glow;
            ctx.shadowColor = 'rgba(56, 173, 169, 0.6)';
            const force = influence * settings.pointerForce;
            if (dist > 0) {
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          } else {
            p.size = p.baseSize;
          }
        } else {
          p.size = p.baseSize;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = '#38ADA9';
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < settings.linkDistance) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56, 173, 169, ${(1 - dist / settings.linkDistance) * pulseRef.current})`;
            ctx.stroke();
          }
        }
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', setSize);
      window.removeEventListener('scroll', handleScroll);
      if (!reducedMotion) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handlePointerLeave);
        canvas.removeEventListener('touchmove', handleTouchMove);
        canvas.removeEventListener('touchend', handlePointerLeave);
      }
    };
  }, [mode, isMobile, reducedMotion]);

  return <canvas ref={canvasRef} className="w-full h-full block" aria-hidden="true" />;
};

export default NetworkAnimation;