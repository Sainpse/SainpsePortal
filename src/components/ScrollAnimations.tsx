import { motion } from 'framer-motion';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import {
  useParallax,
  use3DRotate,
  useScrollReveal,
  useMagneticScroll,
  useTextReveal,
  useMorphingShape,
  useScrollLinkedAnimation,
  useEdgeReveal,
  useScrollProgress
} from '../hooks/use-scroll-animations';

export const ScrollProgressBar = () => {
  const scaleX = useScrollProgress();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-amber-200 to-rose-200 z-50 origin-left"
      style={{ scaleX }}
    />
  );
};

export const ParallaxLayer = ({
  children,
  speed = 0.5,
  direction = 'y' as const,
  className = ''
}: {
  children: React.ReactNode;
  speed?: number;
  direction?: 'y' | 'x';
  className?: string;
}) => {
  const y = useParallax(speed, direction);

  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

export const Rotating3D = ({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { rotateX, rotateY, rotateZ, scale } = use3DRotate();

  return (
    <motion.div
      style={{ rotateX, rotateY, rotateZ, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const ScrollReveal = ({
  children,
  className = '',
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const MagneticElement = ({
  children,
  strength = 30,
  className = ''
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) => {
  const { ref, position } = useMagneticScroll(strength);

  return (
    <motion.div
      ref={ref}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const TextReveal = ({
  text,
  className = ''
}: {
  text: string;
  className?: string;
}) => {
  const ref = useTextReveal();

  return (
    <div ref={ref} className={className}>
      {text}
    </div>
  );
};

export const MorphingShape = ({
  className = '',
  color = 'bg-accent'
}: {
  className?: string;
  color?: string;
}) => {
  return (
    <motion.div
      animate={{
        borderRadius: ['30%', '60%', '40%', '50%', '30%'],
        rotate: [0, 90, 180, 270, 360],
        scale: [1, 1.2, 1, 1.3, 1],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
      className={`absolute ${color} blur-3xl opacity-30 ${className}`}
    />
  );
};

export const ScrollLinkedCard = ({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { ref, opacity, scale, rotate } = useScrollLinkedAnimation();

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale, rotate }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const EdgeReveal = ({
  children,
  edge = 'left' as const,
  className = ''
}: {
  children: React.ReactNode;
  edge?: 'left' | 'right' | 'top' | 'bottom';
  className?: string;
}) => {
  const ref = useEdgeReveal(edge);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export const FloatingParticles = ({
  count = 30,
  className = ''
}: {
  count?: number;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const particles = Array.from({ length: count }, (_, i) => {
      const particle = document.createElement('div');
      particle.className = 'absolute w-1 h-1 bg-accent/50 rounded-full';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      containerRef.current?.appendChild(particle);

      // Animate particles with GSAP
      gsap.to(particle, {
        y: -200 - Math.random() * 300,
        x: (Math.random() - 0.5) * 100,
        opacity: 0,
        duration: 3 + Math.random() * 2,
        repeat: -1,
        delay: Math.random() * 2,
        ease: 'none'
      });

      return particle;
    });

    return () => {
      particles.forEach(p => p.remove());
    };
  }, [count]);

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} />
  );
};

export const StaggerReveal = ({
  children,
  className = '',
  staggerDelay = 0.1
}: {
  children: React.ReactNode[];
  className?: string;
  staggerDelay?: number;
}) => {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <ScrollReveal key={index} delay={index * staggerDelay}>
          {child}
        </ScrollReveal>
      ))}
    </div>
  );
};

export const PerspectiveScroll = ({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      scrollTrigger: {
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      },
      perspective: 1000,
      rotateX: (i) => i * 0.1,
      ease: 'none'
    });
  }, []);

  return (
    <div ref={ref} className={`perspective-1000 ${className}`}>
      {children}
    </div>
  );
};

export const HorizontalScrollSection = ({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const sections = gsap.utils.toArray<HTMLElement>('.horizontal-section');

    gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        pin: true,
        scrub: 1,
        end: () => '+=' + ref.current!.offsetWidth
      }
    });
  }, []);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="flex horizontal-section">
        {children}
      </div>
    </div>
  );
};

export const ScaleOnScroll = ({
  children,
  className = '',
  minScale = 0.8,
  maxScale = 1.2
}: {
  children: React.ReactNode;
  className?: string;
  minScale?: number;
  maxScale?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      scale: maxScale,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top bottom',
        end: 'center center',
        scrub: 1
      }
    });

    gsap.to(ref.current, {
      scale: minScale,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'center center',
        end: 'bottom top',
        scrub: 1
      }
    });
  }, [minScale, maxScale]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export const RotateOnScroll = ({
  children,
  className = '',
  rotation = 360
}: {
  children: React.ReactNode;
  className?: string;
  rotation?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      rotation,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });
  }, [rotation]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
