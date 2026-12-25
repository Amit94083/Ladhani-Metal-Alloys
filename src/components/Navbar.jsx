import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX, HiChevronDown } from 'react-icons/hi';
import { navLinks, companyInfo } from '@/data/navigation';
import { ferrousCategories, nonFerrousCategories } from '@/data/products';
import Button from '@/components/ui/Button';
import logo from '@/assets/logo.png';

const NAV_SECTION_IDS = navLinks.map((link) => link.href.replace('#', ''));
const NAVBAR_SCROLL_OFFSET = 80;

function getSectionFromHash(hash) {
  const id = (hash || '').replace(/^#/, '');
  return NAV_SECTION_IDS.includes(id) ? id : null;
}

export default function Navbar({ scrollTo }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isProductsRoute = location.pathname.startsWith('/products');
  const isHomePage = location.pathname === '/' || location.pathname === '';
  const isStandalonePage = !isHomePage;

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const productsMenuRef = useRef(null);
  const [activeSection, setActiveSection] = useState(() =>
    typeof window !== 'undefined' && window.location.pathname.startsWith('/products')
      ? 'products'
      : getSectionFromHash(typeof window !== 'undefined' ? window.location.hash : '') || 'hero'
  );
  const scrollLockRef = useRef({ targetId: null, until: 0 });

  const closeAllMenus = useCallback(() => {
    setIsProductsOpen(false);
    setIsMobileProductsOpen(false);
    setIsMobileOpen(false);
  }, []);

  const scrollToSection = useCallback(
    (targetId, { updateHistory = false, instant = false } = {}) => {
      const el = document.getElementById(targetId);
      if (!el) return;

      setActiveSection(targetId);
      scrollLockRef.current = {
        targetId,
        until: Date.now() + (instant ? 150 : 1300),
      };

      const nextHash = `#${targetId}`;
      if (updateHistory && window.location.hash !== nextHash) {
        window.history.pushState(null, '', targetId === 'hero' ? `${window.location.pathname}${window.location.search}#hero` : nextHash);
      }

      if (targetId === 'hero') {
        if (!instant && scrollTo) {
          scrollTo(0, { offset: 0 });
        } else {
          window.scrollTo({ top: 0, behavior: instant ? 'auto' : 'smooth' });
        }
        return;
      }

      if (!instant && scrollTo) {
        scrollTo(el, { offset: -NAVBAR_SCROLL_OFFSET });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_SCROLL_OFFSET;
        window.scrollTo({ top: Math.max(0, top), behavior: instant ? 'auto' : 'smooth' });
      }
    },
    [scrollTo]
  );

  // Close menus whenever route pathname or hash changes
  useEffect(() => {
    setIsProductsOpen(false);
    setIsMobileProductsOpen(false);
    setIsMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Outside click and Escape key handling for desktop Products dropdown
  useEffect(() => {
    if (!isProductsOpen) return undefined;

    const handlePointerDown = (e) => {
      if (productsMenuRef.current && !productsMenuRef.current.contains(e.target)) {
        setIsProductsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsProductsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isProductsOpen]);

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

  // Synchronize active section with route, scroll position, IntersectionObserver, and URL hash
  useEffect(() => {
    if (isStandalonePage) {
      setActiveSection(isProductsRoute ? 'products' : '');
      const handleStandaloneScroll = () => setIsScrolled(window.scrollY > 50);
      handleStandaloneScroll();
      window.addEventListener('scroll', handleStandaloneScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleStandaloneScroll);
    }

    const computeActiveSection = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      // Keep programmatic click target highlighted while smooth scroll animates
      const lock = scrollLockRef.current;
      if (lock.targetId && Date.now() < lock.until) {
        const targetEl = document.getElementById(lock.targetId);
        if (targetEl) {
          const dist =
            lock.targetId === 'hero'
              ? scrollY
              : Math.abs(targetEl.getBoundingClientRect().top - NAVBAR_SCROLL_OFFSET);
          if (dist > 14) {
            return;
          }
        }
      }
      scrollLockRef.current = { targetId: null, until: 0 };

      if (scrollY <= 40) {
        setActiveSection('hero');
        if (window.location.hash && window.location.hash !== '#hero') {
          window.history.replaceState(null, '', '#hero');
        }
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveSection('contact');
        if (window.location.hash !== '#contact') {
          window.history.replaceState(null, '', '#contact');
        }
        return;
      }

      // Pick the last navbar section whose top has crossed the reading probe line below the navbar
      const probeY = NAVBAR_SCROLL_OFFSET + Math.min(120, Math.round(window.innerHeight * 0.22));
      let currentId = 'hero';

      for (const id of NAV_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          currentId = id;
        }
      }

      setActiveSection(currentId);
      const expectedHash = `#${currentId}`;
      if (window.location.hash !== expectedHash) {
        window.history.replaceState(null, '', expectedHash);
      }
    };

    let rafId = null;
    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        computeActiveSection();
      });
    };

    const observer = new IntersectionObserver(scheduleSync, {
      threshold: 0,
      rootMargin: '-80px 0px -65% 0px',
    });

    NAV_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    // Restore hash section on initial load/refresh
    const initialHashSection = getSectionFromHash(location.hash || window.location.hash);
    if (initialHashSection && initialHashSection !== 'hero') {
      requestAnimationFrame(() => {
        scrollToSection(initialHashSection, { updateHistory: false, instant: true });
      });
    } else {
      computeActiveSection();
    }

    // Handle browser Back/Forward and direct hash navigation
    const handleHashOrPop = () => {
      if (window.location.pathname.startsWith('/products') || window.location.pathname.startsWith('/metal-weight-calculator')) return;
      const nextSection = getSectionFromHash(window.location.hash) || 'hero';
      scrollToSection(nextSection, { updateHistory: false, instant: false });
    };
    window.addEventListener('popstate', handleHashOrPop);
    window.addEventListener('hashchange', handleHashOrPop);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('popstate', handleHashOrPop);
      window.removeEventListener('hashchange', handleHashOrPop);
    };
  }, [isProductsRoute, isStandalonePage, location.pathname, location.hash, scrollToSection]);

  const handleNavClick = useCallback(
    (e, href) => {
      e.preventDefault();
      closeAllMenus();
      const targetId = href.replace('#', '');

      if (isStandalonePage) {
        if (targetId === 'products') {
          navigate('/products');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        navigate(targetId === 'hero' ? '/#hero' : `/#${targetId}`);
        return;
      }

      scrollToSection(targetId, { updateHistory: true, instant: false });
    },
    [closeAllMenus, isStandalonePage, navigate, scrollToSection]
  );

  const handleProductCategoryClick = useCallback(
    (e) => {
      e.currentTarget?.blur?.();
      closeAllMenus();
    },
    [closeAllMenus]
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
              {navLinks.map((link) => {
                const isProductsLink = link.href === '#products';
                const isActive = activeSection === link.href.replace('#', '');

                if (isProductsLink) {
                  const isProductsHighlighted = isActive || isProductsOpen;
                  return (
                    <div key={link.label} ref={productsMenuRef} className="relative">
                      <button
                        type="button"
                        aria-expanded={isProductsOpen}
                        aria-haspopup="true"
                        aria-current={isActive ? 'location' : undefined}
                        onClick={() => setIsProductsOpen((prev) => !prev)}
                        className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 inline-flex items-center gap-1 cursor-pointer group ${
                          isProductsHighlighted ? 'text-accent' : 'text-gray-600 hover:text-primary'
                        }`}
                      >
                        <span>{link.label}</span>
                        <HiChevronDown
                          size={14}
                          className={`opacity-70 transition-transform duration-200 ${
                            isProductsOpen ? 'rotate-180' : ''
                          }`}
                        />
                        <span
                          className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-accent rounded-full transition-all duration-300 ${
                            isProductsHighlighted ? 'w-5' : 'w-0 group-hover:w-5'
                          }`}
                        />
                      </button>

                      {/* State-controlled Products Dropdown */}
                      {isProductsOpen && (
                        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50 w-[520px]">
                          <div className="bg-white rounded-xl border border-gray-200 shadow-xl p-5">
                            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                              <div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-accent block">
                                  Industrial Metal Catalogue
                                </span>
                                <span className="text-xs text-secondary">
                                  Browse Ferrous &amp; Non-Ferrous categories
                                </span>
                              </div>
                              <Link
                                to="/products"
                                onClick={handleProductCategoryClick}
                                className="text-xs font-semibold text-white bg-accent hover:bg-accent-dark px-3 py-1.5 rounded-lg transition-colors"
                              >
                                All Products →
                              </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2">
                                  Ferrous Metals
                                </div>
                                <ul className="space-y-1">
                                  {ferrousCategories.map((cat) => (
                                    <li key={cat.slug}>
                                      <Link
                                        to={`/products/${cat.slug}`}
                                        onClick={handleProductCategoryClick}
                                        className="block px-2 py-1 rounded-md text-xs font-medium text-gray-700 hover:bg-bg hover:text-accent transition-colors"
                                      >
                                        {cat.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2">
                                  Non-Ferrous Metals
                                </div>
                                <ul className="space-y-1">
                                  {nonFerrousCategories.map((cat) => (
                                    <li key={cat.slug}>
                                      <Link
                                        to={`/products/${cat.slug}`}
                                        onClick={handleProductCategoryClick}
                                        className="block px-2 py-1 rounded-md text-xs font-medium text-gray-700 hover:bg-bg hover:text-accent transition-colors"
                                      >
                                        {cat.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 group ${
                      isActive ? 'text-accent' : 'text-gray-600 hover:text-primary'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-accent rounded-full transition-all duration-300 ${
                        isActive ? 'w-5' : 'w-0 group-hover:w-5'
                      }`}
                    />
                  </a>
                );
              })}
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
                {navLinks.map((link, i) => {
                  const isProductsLink = link.href === '#products';
                  if (isProductsLink) {
                    return (
                      <div key={link.label} className="rounded-xl overflow-hidden">
                        <button
                          type="button"
                          aria-expanded={isMobileProductsOpen}
                          onClick={() => setIsMobileProductsOpen((prev) => !prev)}
                          className={`flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                            activeSection === 'products' || isMobileProductsOpen
                              ? 'text-accent bg-accent/5'
                              : 'text-gray-700 hover:text-accent hover:bg-gray-50'
                          }`}
                        >
                          <span>{link.label}</span>
                          <HiChevronDown
                            size={18}
                            className={`transition-transform duration-200 ${
                              isMobileProductsOpen ? 'rotate-180 text-accent' : ''
                            }`}
                          />
                        </button>

                        {isMobileProductsOpen && (
                          <div className="mt-1 ml-2 pl-3 border-l-2 border-gray-200 space-y-3 py-2">
                            <Link
                              to="/products"
                              onClick={handleProductCategoryClick}
                              className="inline-flex items-center justify-between w-full px-3 py-2 rounded-lg text-xs font-semibold text-white bg-accent hover:bg-accent-dark transition-colors"
                            >
                              <span>All Products</span>
                              <span>→</span>
                            </Link>

                            <div>
                              <div className="text-[10px] font-bold uppercase tracking-wider text-primary px-2 mb-1">
                                Ferrous Metals
                              </div>
                              <div className="space-y-0.5">
                                {ferrousCategories.map((cat) => (
                                  <Link
                                    key={cat.slug}
                                    to={`/products/${cat.slug}`}
                                    onClick={handleProductCategoryClick}
                                    className="block px-2 py-1.5 rounded-lg text-sm text-gray-700 hover:bg-gray-50 hover:text-accent transition-colors"
                                  >
                                    {cat.name}
                                  </Link>
                                ))}
                              </div>
                            </div>

                            <div>
                              <div className="text-[10px] font-bold uppercase tracking-wider text-primary px-2 mb-1">
                                Non-Ferrous Metals
                              </div>
                              <div className="space-y-0.5">
                                {nonFerrousCategories.map((cat) => (
                                  <Link
                                    key={cat.slug}
                                    to={`/products/${cat.slug}`}
                                    onClick={handleProductCategoryClick}
                                    className="block px-2 py-1.5 rounded-lg text-sm text-gray-700 hover:bg-gray-50 hover:text-accent transition-colors"
                                  >
                                    {cat.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      aria-current={activeSection === link.href.replace('#', '') ? 'location' : undefined}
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
                  );
                })}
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
