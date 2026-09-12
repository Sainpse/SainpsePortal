import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown, ArrowRight, BarChart3, BrainCircuit, Check, Code2, ExternalLink,
  Layers3, Menu, MessageCircle, Radar, X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmergenceQuote } from '../components/EmergenceQuote';
import { DepthLayer, NetworkField, RevealText, Scene } from '../components/PublicExperience';
import { servicePillars } from '../types/emergence';

gsap.registerPlugin(ScrollTrigger);

const serviceIcons = {
  development: Code2,
  consulting: BrainCircuit,
  'data-science': BarChart3,
};

const serviceDetails = {
  development: ['Web and product engineering', 'Mobile and desktop applications', 'Legacy system modernization', 'Integrations and APIs'],
  consulting: ['Technology strategy', 'Digital transformation', 'Process optimization', 'Innovation workshops'],
  'data-science': ['Predictive analytics', 'Applied machine learning', 'Data visualization', 'Business intelligence'],
};

const process = [
  { number: '01', title: 'Discover', body: 'Understand the operating reality, the people inside it, and the advantage worth pursuing.' },
  { number: '02', title: 'Define', body: 'Turn ambiguity into a practical brief, clear constraints, and a delivery path that can survive contact with the business.' },
  { number: '03', title: 'Deliver', body: 'Build in visible increments, test against the real workflow, and keep decisions legible.' },
  { number: '04', title: 'Evolve', body: 'Measure what the system changes, strengthen what works, and create the next compounding advantage.' },
];

function scrollToQuote() {
  document.querySelector('#quote')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function EmergenceHeader() {
  const [open, setOpen] = useState(false);
  const links = [['Services', '#services'], ['Work', '#work'], ['Process', '#process'], ['Quote', '#quote']];

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <header className="emergence-header">
      <div className="emergence-header__inner">
        <Link to="/emergence" className="emergence-brand" aria-label="Sainpse Emergence home">
          <img src="/sainpse_logo_white.png" alt="" />
          <span><strong>Sainpse</strong><small>Emergence</small></span>
        </Link>
        <nav className="emergence-nav" aria-label="Emergence navigation">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <Link to="/" className="emergence-nav__institute">Institute <ExternalLink /></Link>
        </nav>
        <button type="button" className="emergence-button emergence-header__cta" onClick={scrollToQuote}>Start a project <ArrowRight /></button>
        <button type="button" className="emergence-header__menu" aria-expanded={open} aria-controls="emergence-mobile-nav" aria-label="Toggle Emergence navigation" onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav id="emergence-mobile-nav" className="emergence-mobile-nav" aria-label="Emergence mobile navigation" initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}>
            {links.map(([label, href], index) => <a key={href} href={href} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}</a>)}
            <Link to="/" onClick={() => setOpen(false)}><span>05</span>Institute</Link>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default function Emergence() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!window.location.hash) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'auto' });
      });
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const scenes = root.querySelectorAll<HTMLElement>('.emergence-scene');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-active', entry.isIntersecting));
    }, { threshold: .08, rootMargin: '80px 0px' });
    scenes.forEach((scene) => observer.observe(scene));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline({
        scrollTrigger: { trigger: '.emergence-hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
      });
      heroTimeline
        .to('.emergence-hero__mark', { yPercent: 22, rotate: 7, scale: 1.18, ease: 'none' }, 0)
        .to('.emergence-hero__copy', { yPercent: -18, opacity: .14, ease: 'none' }, 0)
        .to('.emergence-orbit--a', { x: -85, y: -50, scale: 1.18, ease: 'none' }, 0)
        .to('.emergence-orbit--b', { x: 95, y: 60, scale: 1.25, ease: 'none' }, 0);

      gsap.fromTo('.emergence-service-card',
        { y: 100, rotateX: -10, opacity: 0 },
        { y: 0, rotateX: 0, opacity: 1, stagger: .14, ease: 'power4.out', scrollTrigger: { trigger: '.emergence-services__grid', start: 'top 78%' } },
      );
      gsap.fromTo('.pazogen-browser',
        { scale: .72, opacity: .25, clipPath: 'inset(12% 12% 12% 12% round 28px)' },
        { scale: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 20px)', ease: 'none', scrollTrigger: { trigger: '.pazogen-scene', start: 'top 85%', end: 'center 50%', scrub: 1 } },
      );
      gsap.fromTo('.process-card',
        { y: 60, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
        { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.process-grid', start: 'top 78%' } },
      );
    }, rootRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <div ref={rootRef} className="emergence-experience">
      <a href="#emergence-main" className="skip-link">Skip to content</a>
      <div className="emergence-noise" aria-hidden="true" />
      <EmergenceHeader />

      <main id="emergence-main">
        <Scene config={{ name: 'emergence-awakening' }} className="emergence-scene emergence-hero">
          <DepthLayer depth={0}><div className="emergence-hero__void" /><div className="emergence-grid" /></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--teal" /><div className="emergence-glow emergence-glow--amber" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField dense /><div className="emergence-orbit emergence-orbit--a" /><div className="emergence-orbit emergence-orbit--b" /></DepthLayer>
          <DepthLayer depth={3} decorative={false} className="emergence-hero__object">
            <div className="emergence-hero__mark-wrap">
              <div className="emergence-hero__mark-halo" aria-hidden="true" />
              <img className="emergence-hero__mark" src="/sainpse_logo_white.png" alt="Sainpse network tree emblem" />
              <span className="emergence-mark-label label-build">BUILD / 01</span>
              <span className="emergence-mark-label label-think">THINK / 02</span>
              <span className="emergence-mark-label label-learn">LEARN / 03</span>
            </div>
          </DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-hero__copy-layer">
            <div className="emergence-shell emergence-hero__copy">
              <p className="emergence-eyebrow"><span /> Sainpse Emergence · Applied collective intelligence</p>
              <h1><span>Accelerate</span><em>your advantage.</em></h1>
              <p className="emergence-hero__lede">We help South African businesses turn technology, data, and difficult change into systems that move the business forward.</p>
              <div className="emergence-hero__actions">
                <button type="button" className="emergence-button" onClick={scrollToQuote}>Shape your project <ArrowRight /></button>
                <a href="#services" className="emergence-text-link">Explore capabilities <ArrowDown /></a>
              </div>
              <div className="emergence-hero__signal"><span>Operating from South Africa</span><strong>Development · Consulting · Data Science</strong></div>
            </div>
          </DepthLayer>
          <DepthLayer depth={5}><div className="emergence-particle particle-a" /><div className="emergence-particle particle-b" /><div className="emergence-particle particle-c" /></DepthLayer>
        </Scene>

        <section className="emergence-ticker" aria-label="Emergence capabilities"><div>{['Web platforms', 'Modernization', 'Technology strategy', 'Process redesign', 'Machine intelligence', 'Decision systems', 'Web platforms', 'Modernization', 'Technology strategy'].map((item, index) => <span key={`${item}-${index}`}>{item}<i /></span>)}</div></section>

        <Scene id="services" config={{ name: 'commercial-capability' }} className="emergence-scene emergence-services">
          <DepthLayer depth={0}><span className="emergence-ghost">CAPABILITY</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--service" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-services__content">
              <RevealText className="emergence-eyebrow"><span /> Three ways to move</RevealText>
              <RevealText as="h2" className="emergence-section-title" delay={.08}>Capability that meets<br /><em>the operating reality.</em></RevealText>
              <p className="emergence-section-lede">Choose the entry point that matches the pressure you feel now. The work can cross disciplines; the first conversation stays clear.</p>
              <div className="emergence-services__grid">
                {servicePillars.map((service, index) => {
                  const Icon = serviceIcons[service.id];
                  return (
                    <article className={`emergence-service-card service-${service.id}`} key={service.id}>
                      <div className="emergence-service-card__top"><span>0{index + 1}</span><Icon /></div>
                      <small>{service.eyebrow}</small><h3>{service.label}</h3><p>{service.description}</p>
                      <ul>{serviceDetails[service.id].map((detail) => <li key={detail}><Check />{detail}</li>)}</ul>
                      <button type="button" onClick={scrollToQuote}>Explore {service.label} <ArrowRight /></button>
                    </article>
                  );
                })}
              </div>
            </div>
          </DepthLayer>
        </Scene>

        <Scene id="work" config={{ name: 'proof-in-production' }} className="emergence-scene pazogen-scene">
          <DepthLayer depth={0}><div className="pazogen-backdrop" /><span className="emergence-ghost pazogen-ghost">PROOF</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--pazogen" /></DepthLayer>
          <DepthLayer depth={2}><div className="pazogen-coordinate coordinate-a">26.2041° S</div><div className="pazogen-coordinate coordinate-b">28.0473° E</div></DepthLayer>
          <DepthLayer depth={3} decorative={false} className="pazogen-media-layer">
            <div className="pazogen-browser">
              <div className="pazogen-browser__chrome">
                <i /><i /><i /><span>pazogen.co.za</span>
                <a href="https://www.pazogen.co.za/" target="_blank" rel="noreferrer" aria-label="Visit the live Pazogen website"><ExternalLink /></a>
              </div>
              <iframe src={import.meta.env.MODE === 'test' ? 'about:blank' : 'https://www.pazogen.co.za/'} loading="lazy" title="Live preview of the Pazogen website" sandbox="allow-scripts allow-same-origin" />
            </div>
          </DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer pazogen-copy-layer">
            <div className="emergence-shell pazogen-copy">
              <p className="emergence-eyebrow"><span /> Modernization · Delivered</p>
              <h2>Pazogen</h2>
              <p className="pazogen-copy__statement">A specialist engineering business needed a digital presence capable of carrying the weight of its real-world work.</p>
              <div className="pazogen-proof">
                <div><small>Client context</small><strong>Water and wastewater engineering</strong></div>
                <div><small>Engagement</small><strong>Production website modernization</strong></div>
                <div><small>Market</small><strong>South Africa</strong></div>
              </div>
              <p className="pazogen-copy__note">Presented as completed client work. No invented growth claims, vanity metrics, or theatre—just a live production outcome.</p>
              <a href="https://www.pazogen.co.za/" target="_blank" rel="noreferrer" className="emergence-button emergence-button--light">View the live site <ExternalLink /></a>
            </div>
          </DepthLayer>
          <DepthLayer depth={5}><div className="emergence-particle pazogen-signal" /></DepthLayer>
        </Scene>

        <Scene id="process" config={{ name: 'engagement-process' }} className="emergence-scene emergence-process">
          <DepthLayer depth={0}><span className="emergence-ghost process-ghost">METHOD</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--process" /></DepthLayer>
          <DepthLayer depth={2}><div className="process-orbit" /><Radar className="process-radar" /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-process__content">
              <RevealText className="emergence-eyebrow"><span /> From pressure to progress</RevealText>
              <RevealText as="h2" className="emergence-section-title" delay={.08}>A disciplined path<br /><em>through complex change.</em></RevealText>
              <div className="process-grid">{process.map((item) => <article className="process-card" key={item.number}><span>{item.number}</span><Layers3 /><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
            </div>
          </DepthLayer>
        </Scene>

        <Scene id="quote" config={{ name: 'guided-brief' }} className="emergence-scene emergence-quote-scene">
          <DepthLayer depth={0}><div className="quote-scene__void" /><span className="emergence-ghost quote-ghost">BEGIN</span></DepthLayer>
          <DepthLayer depth={1}><div className="emergence-glow emergence-glow--quote" /></DepthLayer>
          <DepthLayer depth={2}><NetworkField dense /><div className="quote-orbit" /></DepthLayer>
          <DepthLayer depth={4} decorative={false} className="emergence-content-layer">
            <div className="emergence-shell emergence-quote-content">
              <div className="emergence-quote-intro">
                <p className="emergence-eyebrow"><span /> Start with a useful signal</p>
                <h2>Shape the brief.<br /><em>Keep control.</em></h2>
                <p>Answer four focused steps, review the message, then choose whether to continue in WhatsApp. Nothing is submitted behind the scenes.</p>
                <div><MessageCircle /><span><strong>WhatsApp-first</strong><small>No account. No hidden submission.</small></span></div>
              </div>
              <EmergenceQuote />
            </div>
          </DepthLayer>
          <DepthLayer depth={5}><div className="emergence-particle quote-particle" /></DepthLayer>
        </Scene>
      </main>

      <footer className="emergence-footer">
        <div className="emergence-shell emergence-footer__inner">
          <div className="emergence-footer__brand"><img src="/sainpse_logo_white.png" alt="" /><span><strong>Sainpse Emergence</strong><small>Applied collective intelligence</small></span></div>
          <p>Build what moves the business.</p>
          <nav aria-label="Emergence footer"><a href="#services">Services</a><a href="#work">Work</a><a href="#quote">Quote</a><Link to="/">Sainpse Institute</Link></nav>
          <small>South Africa · Accelerate your advantage.</small>
        </div>
      </footer>
    </div>
  );
}
