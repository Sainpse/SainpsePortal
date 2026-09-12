import React from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail, MapPin, Phone, Shield } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Institute: [
      { label: 'Architecture', href: '#architecture' },
      { label: 'Members', href: '#members' },
      { label: 'Crucible', href: '#crucible' },
      { label: 'Governance', href: '#governance' }
    ],
    Ecosystem: [
      { label: 'Research Lab', href: '#' },
      { label: 'Tools Portal', href: '/tools' },
      { label: 'Capital Engine', href: '#' },
      { label: 'Education', href: '/education' }
    ],
    Legal: [
      { label: 'Covenant', href: '#' },
      { label: 'Ethics Code', href: '#' },
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: <Github className="w-4 h-4" />, href: 'https://github.com/Sainpse', label: 'GitHub' },
    { icon: <Linkedin className="w-4 h-4" />, href: 'https://www.linkedin.com/company/sainpse', label: 'LinkedIn' },
    { icon: <Mail className="w-4 h-4" />, href: 'mailto:marcusmadumo.k@live.com', label: 'Email' }
  ];

  return (
    <footer className="bg-[#070808] border-t border-white/10 pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-2">
            <div className="flex items-center mb-8">
              <img src="/sainpse_logo_white.png" alt="Sainpse Logo" className="h-10 w-10 mr-4 object-contain" />
              <div>
                <h3 className="text-xl font-black text-snow uppercase tracking-tighter">Sainpse Institute</h3>
                <p className="text-[10px] font-bold text-accent uppercase tracking-[0.2em]">Institute of Augmented Intelligence</p>
              </div>
            </div>
            <p className="text-snow/50 mb-8 max-w-sm leading-relaxed text-sm">
              A hybrid institute where operating businesses become a neural network for tools, capital, research, and augmented advantage.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="h-10 w-10 flex items-center justify-center border border-white/10 text-snow/40 hover:text-accent hover:border-accent/40 transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-black text-snow uppercase tracking-widest mb-8">{category}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-snow/40 hover:text-snow transition-colors text-sm font-medium">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-snow/30">
            <Shield className="h-3 w-3 text-accent" />
            Selection path open for Q3 2026
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-snow/20">
            © {currentYear} Sainpse Institute. Operational Integrity Secured.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;