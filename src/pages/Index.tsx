import React, { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Hero from '../components/Hero';
import Mission from '../components/Mission';
import ValuesCarousel from '../components/ValuesCarousel';
import Services from '../components/Services';
import TrendingRepos from '../components/TrendingRepos';
import Footer from '../components/Footer';
import { Auth } from '../components/Auth';
import { Dialog, DialogContent } from '../components/ui/dialog';
import { useNavigate, Link } from 'react-router-dom';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const Index = () => {
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  // Advanced motion values for immersive effects
  const containerRef = useRef(null);
  const { scrollY, scrollYProgress } = useScroll();

  // Parallax transforms
  const backgroundY = useTransform(scrollY, [0, 1000], [0, -200]);
  const floatingElementsY = useTransform(scrollY, [0, 1000], [0, 100]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.8]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setUser(user);
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();
          setProfile(profile);
        }
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setAuthLoading(false);
      }
    };

    fetchUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        setUser(session.user);
      } else {
        setUser(null);
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const navLinks = [
    { href: '#mission', label: 'About Us' },
    { href: '#services', label: 'Services' },
    { href: '#trending-repos', label: 'AI Trends' },
    { href: '/education', label: 'Education' },
    { href: '#footer', label: 'Contact Us' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false); // Close mobile menu

    // Check if the href is a hash link (internal anchor)
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        setTimeout(() => {
          const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 100;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }, 150);
      }
    } else {
      // Navigate to the route
      navigate(href);
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-midnight text-snow overflow-hidden">
      {/* Floating Ambient Particles */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-0"
        style={{ y: floatingElementsY }}
      >
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-accent/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>

      {/* Simplified Navigation */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 left-0 right-0 z-50 px-4"
        style={{ opacity: headerOpacity }}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-5 py-3 transition-colors ${
            isScrolled
              ? 'border-accent/20 bg-midnight/85 shadow-lg shadow-accent/10'
              : 'border-white/5 bg-midnight/70'
          } backdrop-blur-xl`}
        >
          <Link to="/" className="flex items-center gap-3">
            <img src="/latest_logo2_black_NObg.png" alt="Sainpse Logo" className="h-9 w-9" />
            <span className="text-lg font-semibold tracking-tight text-snow">Sainpse</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-snow/80 md:flex">
            {navLinks.map((link) => (
              link.href.startsWith('#') ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className="transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              )
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              className="hidden rounded-full border border-accent/40 px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent hover:text-white md:inline-flex"
              onClick={() => setShowAuth(true)}
            >
              Join Waitlist
            </button>
            <button
              className="inline-flex items-center rounded-full border border-snow/20 p-2 text-snow transition hover:border-accent hover:text-accent md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="mx-auto mt-3 w-full max-w-6xl rounded-2xl border border-accent/10 bg-midnight/90 p-4 text-sm text-snow md:hidden"
            >
              <div className="space-y-3">
                {navLinks.map((link) => (
                  link.href.startsWith('#') ? (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="block rounded-xl px-4 py-2 transition hover:bg-accent/10"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-xl px-4 py-2 transition hover:bg-accent/10"
                    >
                      {link.label}
                    </Link>
                  )
                ))}
                <button
                  className="w-full rounded-full border border-accent/40 px-4 py-2 font-semibold text-accent transition hover:bg-accent hover:text-white"
                  onClick={() => {
                    setShowAuth(true);
                    setMenuOpen(false);
                  }}
                >
                  Join Waitlist
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
      {/* Revolutionary Main Content with Floating Elements */}
      <motion.div
        className="relative pt-24"
        style={{ y: backgroundY }}
      >
        {/* Floating Geometric Elements */}
        <motion.div className="fixed top-1/4 right-10 w-20 h-20 pointer-events-none z-10">
          <motion.div
            className="w-full h-full border-2 border-accent/20 rounded-full"
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
          />
          <motion.div
            className="absolute inset-4 bg-accent/10 rounded-full"
            animate={{
              rotate: -360,
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              rotate: { duration: 15, repeat: Infinity, ease: "linear" },
              opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            }}
          />
        </motion.div>

        <motion.div className="fixed top-1/2 left-10 w-16 h-16 pointer-events-none z-10">
          <motion.div
            className="w-full h-full bg-accent/20 rounded-lg"
            animate={{
              rotate: [0, 45, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>

        {/* Enhanced Content Sections */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <Hero />
        </motion.div>

        <motion.div
          id="services"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Services />
        </motion.div>

        <motion.div
          id="trending-repos"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <TrendingRepos />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <ValuesCarousel />
        </motion.div>

        <motion.div
          id="mission"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          <Mission />
        </motion.div>

        <motion.div
          id="footer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        >
          <Footer />
        </motion.div>
      </motion.div>
      <Dialog open={showAuth} onOpenChange={setShowAuth}>
        <DialogContent className="sm:max-w-[425px]">
          <Auth />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
