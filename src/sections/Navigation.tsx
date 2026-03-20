import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIsMobile } from '../hooks/use-mobile';

const navLinks = [
  { id: '01', label: 'APPROACH', href: '#approach' },
  { id: '02', label: 'MODERNIZATION', href: '#modernization' },
  { id: '03', label: 'DIAGNOSTIC', href: '#diagnostic' },
  { id: '04', label: 'PROCESS', href: '#process' },
  { id: '05', label: 'CONTACT', href: '#contact' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobile && isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  }, [isMobile, isMobileMenuOpen]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? 'bg-[#0B1120] border-b border-slate-800'
          : 'bg-[#0B1120] lg:bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-50 bg-inherit">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* Logo */}
          <a
            href="#"
            className="text-sm font-mono tracking-widest text-slate-100 flex items-center gap-2"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="text-slate-500">SYS.</span>
            PLATFORM<span className="text-sky-500">_MODERN</span>
          </a>

          {!isMobile ? (
            <>
              {/* Desktop Navigation */}
              <div className="flex items-center gap-8">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.href)}
                    className="text-xs font-mono tracking-widest text-slate-500 hover:text-slate-100 transition-colors relative group flex items-center gap-2"
                  >
                    <span className="text-sky-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      {'>'}
                    </span>
                    <span>{link.label}</span>
                  </button>
                ))}
              </div>

              {/* Desktop CTA */}
              <Button
                onClick={() => scrollToSection('#contact')}
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs tracking-widest uppercase rounded-none px-6 h-10 transition-colors"
              >
                INITIATE_REVIEW
              </Button>
            </>
          ) : (
            /* Mobile Hamburger Toggle */
            <button
              className="p-2 text-slate-400 hover:text-sky-400 rounded-none border border-transparent hover:border-slate-800 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu Panel with Framer Motion */}
      <AnimatePresence>
        {isMobile && isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="overflow-hidden bg-[#0B1120] border-b border-slate-800 absolute top-full left-0 right-0 shadow-2xl"
          >
            <div className="py-4 px-6 flex flex-col gap-0 border-t border-slate-800">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left text-xs font-mono tracking-widest text-slate-400 hover:text-slate-100 hover:bg-slate-900/50 transition-colors p-4 border-b border-slate-800/50 flex items-center gap-3"
                >
                  <span className="text-sky-500">[{link.id}]</span>
                  {link.label}
                </button>
              ))}
              <div className="pt-6 pb-2">
                <Button
                  onClick={() => scrollToSection('#contact')}
                  className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs tracking-widest uppercase rounded-none w-full h-12 transition-colors"
                >
                  INITIATE_REVIEW
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
