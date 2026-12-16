import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { navLinks, companyInfo } from '@/data/navigation';
import Button from '@/components/ui/Button';
import logo from '@/assets/logo.png';

export default function Navbar({ scrollTo }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape and prevent background scroll when open
  useEffect(() => {
    if (!isMobileOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileOpen]);

  // Track active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = useCallback(
    (e, href) => {
      e.preventDefault();
      setIsMobileOpen(false);
      const target = href.replace('#', '');
      const el = document.getElementById(target);
      if (el) {
        if (scrollTo) {
          scrollTo(el, { offset: -80 });
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [scrollTo]
  );

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.07),0_4px_20px_rgba(0,0,0,0.06)]'
            : 'bg-white/80 backdrop-blur-md border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center group min-h-[44px]"
            >
              <img
                src={logo}
                alt="Ladhani Metal Alloys"
                className="h-10 sm:h-12 w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 group ${
                    activeSection === link.href.replace('#', '')
                      ? 'text-accent'
                      : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-accent rounded-full transition-all duration-300 ${
                      activeSection === link.href.replace('#', '') ? 'w-5' : 'w-0 group-hover:w-5'
                    }`}
                  />
                </a>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <Button
                  size="sm"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  href="#contact"
                >
                  Get Quote
                </Button>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden min-w-[44px] min-h-[44px] p-2 rounded-xl text-primary hover:bg-gray-100 transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Open menu"
                aria-expanded={isMobileOpen}
              >
                <HiMenuAlt3 size={24} />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
                <div className="flex items-center">
                  <img
                    src={logo}
                    alt="Ladhani Metal Alloys"
                    className="h-10 w-auto object-contain"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  className="min-w-[44px] min-h-[44px] p-2 rounded-xl text-gray-500 hover:bg-gray-100 flex items-center justify-center cursor-pointer"
                  aria-label="Close menu"
                >
                  <HiX size={22} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 + 0.1 }}
                    className={`flex items-center min-h-[44px] px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                      activeSection === link.href.replace('#', '')
                        ? 'text-accent bg-accent/5'
                        : 'text-gray-700 hover:text-accent hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto p-4 sm:p-5 border-t border-gray-100 flex-shrink-0 bg-white">
                <Button
                  className="w-full min-h-[44px]"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  href="#contact"
                >
                  Get Quote
                </Button>
                <a
                  href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                  className="mt-2.5 inline-flex w-full items-center justify-center min-h-[36px] text-xs font-medium text-gray-500 hover:text-accent transition-colors"
                >
                  {companyInfo.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
