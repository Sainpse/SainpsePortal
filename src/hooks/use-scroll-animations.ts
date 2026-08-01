import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion, useSpring, useMotionValue } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return scaleX;
};

export const useParallax = (speed: number = 0.5, direction: 'y' | 'x' = 'y') => {
  const { scrollY } = useScroll();
  const transform = useTransform(
    scrollY,
    [0, 1000],
    direction === 'y' ? [0, speed * 500] : [0, speed * 500]
  );
  return transform;
};

export const use3DRotate = () => {
  const { scrollY } = useScroll();
  const rotateX = useTransform(scrollY, [0, 500], [0, 45]);
  const rotateY = useTransform(scrollY, [0, 500], [0, -45]);
  const rotateZ = useTransform(scrollY, [0, 500], [0, 15]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.8]);

  return { rotateX, rotateY, rotateZ, scale };
};

export const useScrollReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

export const useMagneticScroll = (strength: number = 50) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      setPosition({
        x: (mouseX / window.innerWidth) * strength,
        y: (mouseY / window.innerHeight) * strength
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [strength]);

  return { ref, position };
};

export const useTextReveal = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const text = ref.current;
    const chars = text.textContent?.split('') || [];

    text.innerHTML = chars
      .map((char, i) => `<span class="inline-block" style="animation-delay: ${i * 0.03}s">${char === ' ' ? '&nbsp;' : char}</span>`)
      .join('');

    gsap.fromTo(text.querySelectorAll('span'),
      { opacity: 0, y: 50, rotateX: -90 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.03,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: text,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return ref;
};

export const useMorphingShape = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const borderRadius = useTransform(scrollY, [0, 500, 1000], ['30%', '60%', '30%']);
  const rotation = useTransform(scrollY, [0, 1000], [0, 360]);
  const scale = useTransform(scrollY, [0, 500, 1000], [1, 1.5, 1]);

  return { ref, borderRadius, rotation, scale };
};

export const useStickyScroll = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      scrollTrigger: {
        trigger: ref.current,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 1
      }
    });
  }, []);

  return ref;
};

export const useScrollLinkedAnimation = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-180, 180]);

  return { ref, opacity, scale, rotate };
};

export const useParticleScroll = (count: number = 50) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useEffect(() => {
    if (!containerRef.current) return;

    const particles = Array.from({ length: count }, (_, i) => {
      const particle = document.createElement('div');
      particle.className = 'absolute w-1 h-1 bg-accent rounded-full';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.opacity = `${Math.random() * 0.5 + 0.2}`;
      containerRef.current?.appendChild(particle);

      gsap.to(particle, {
        y: -scrollY.get() * (Math.random() * 2 + 0.5),
        x: (Math.random() - 0.5) * scrollY.get() * 0.5,
        opacity: 1 - scrollY.get() / 1000,
        duration: 0.1,
        ease: 'none'
      });

      return particle;
    });

    return () => {
      particles.forEach(p => p.remove());
    };
  }, [count, scrollY]);

  return containerRef;
};

export const useEdgeReveal = (edge: 'left' | 'right' | 'top' | 'bottom' = 'left') => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const transforms = {
      left: { x: -100, y: 0 },
      right: { x: 100, y: 0 },
      top: { x: 0, y: -100 },
      bottom: { x: 0, y: 100 }
    };

    gsap.fromTo(ref.current,
      {
        opacity: 0,
        x: transforms[edge].x,
        y: transforms[edge].y,
        rotation: edge === 'left' || edge === 'right' ? -15 : 0
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        rotation: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, [edge]);

  return ref;
};
