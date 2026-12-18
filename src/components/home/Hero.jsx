import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { HiChevronDown, HiArrowRight, HiPhone } from 'react-icons/hi';
import { FaShieldAlt, FaCheckCircle, FaClipboardList, FaSlidersH, FaCertificate } from 'react-icons/fa';
import Button from '@/components/ui/Button';
import { statistics, companyInfo } from '@/data/navigation';

export default function Hero({ scrollTo, onSelectCategory }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (scrollTo) scrollTo(el, { offset: -80 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">

      {/* ── Decorative background shapes ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large orange arc top-right */}
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-accent/8 blur-[80px]" />
        {/* Soft grey blob bottom-left */}
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-gray-100 blur-[60px]" />
        {/* Grid dots */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(circle, #CC1414 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        {/* Diagonal accent stripe */}
        <div
          className="absolute top-0 right-0 h-full w-[45%] opacity-[0.04]"
          style={{
            background: 'linear-gradient(135deg, transparent 0%, #CC1414 100%)',
            clipPath: 'polygon(100% 0, 100% 100%, 30% 100%)',
          }}
        />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-24 sm:pt-28 pb-20">
        <div className="flex flex-col gap-10 lg:gap-16">

          {/* TOP — Text Content */}
          <div className="max-w-5xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.55 }}
              className="mb-5 sm:mb-6"
            >
              <span className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold tracking-wider sm:tracking-widest uppercase bg-accent/10 text-accent border border-accent/20 max-w-full">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse flex-shrink-0" />
                <span>Stockists &amp; Suppliers — Ferrous &amp; Non-Ferrous</span>
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="hero-title font-display font-extrabold text-primary tracking-tight"
            >
              Your Trusted Partner for{' '}
              <span className="relative inline-block sm:whitespace-nowrap">
                <span style={{ color: '#CC1414' }}>Ferrous &amp; Non-Ferrous</span>
                {/* Underline squiggle */}
                <svg className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full" height="8" viewBox="0 0 300 8" fill="none" preserveAspectRatio="none">
                  <path d="M0 6 Q75 1 150 6 Q225 11 300 6" stroke="#CC1414" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                </svg>
              </span>{' '}
              Metal Solutions
            </motion.h1>

            {/* Supporting message */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="mt-5 text-[clamp(1rem,2.4vw,1.15rem)] font-display font-bold text-primary leading-snug"
            >
              Ready Stock. Custom Sourcing. Metal Solutions Tailored to Your Requirements.
            </motion.p>

            {/* Sub-text */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.65 }}
              className="mt-3 text-sm sm:text-base md:text-lg text-secondary leading-relaxed max-w-3xl"
            >
              Stockists &amp; Suppliers of Stainless Steel, Mild Steel, Aluminium, Brass, Copper, GI/GP Pipes, Fasteners and Industrial Raw Materials. We also supply Roofing Sheets, Cement Sheets and other construction materials. Special grades, custom sizes and additional materials can also be arranged on order, subject to availability.
            </motion.p>

            {/* Trust pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 px-3 py-1.5 text-xs rounded-full bg-primary text-white border border-primary shadow-xs transition-colors hover:border-accent/60">
                <FaCertificate className="text-accent flex-shrink-0" size={11} />
                <span className="font-semibold">ISO 9001:2015 Certified</span>
                <span className="text-white/40" aria-hidden="true">•</span>
                <span className="text-white/85 font-medium">Quality Management System</span>
              </span>
              {[
                { icon: FaShieldAlt, label: 'Mill Test Certificates' },
                { icon: FaCheckCircle, label: 'Ready Stock Available' },
                { icon: FaClipboardList, label: 'Custom Sourcing on Order' },
                { icon: FaSlidersH, label: 'Special Grades & Sizes on Request', highlight: true },
              ].map(({ icon: Icon, label, highlight }) => (
                <span
                  key={label}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full border ${
                    highlight
                      ? 'text-accent bg-accent/10 border-accent/25 font-semibold'
                      : 'text-gray-600 bg-gray-100 border-gray-200'
                  }`}
                >
                  <Icon className="text-accent" size={11} />
                  {label}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons + Phone */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.6 }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 items-stretch sm:items-center"
            >
              <Button size="lg" className="w-full sm:w-auto min-h-[48px]" onClick={() => scrollToSection('products')}>
                Explore Products <HiArrowRight />
              </Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto min-h-[48px]" onClick={() => scrollToSection('contact')}>
                Get a Quote
              </Button>

              {/* Phone call button */}
              <a
                href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                className="relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 min-h-[48px] px-5 py-3 rounded-full font-semibold text-sm text-white shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95"
                style={{ background: '#CC1414' }}
                aria-label="Call us now"
              >
                {/* Pulse ring */}
                <motion.span
                  className="absolute inset-0 rounded-full"
                  style={{ border: '2px solid #CC1414' }}
                  animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.span
                  className="absolute inset-0 rounded-full"
                  style={{ border: '2px solid #CC1414' }}
                  animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut', delay: 0.35 }}
                />
                <HiPhone size={16} className="flex-shrink-0" />
                <span>{companyInfo.phone}</span>
              </a>
            </motion.div>
          </div>

          {/* BOTTOM — Stat cards Horizontal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
          >
            {statistics.map((stat, i) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.6 }}
                className={`group rounded-2xl p-4 sm:p-6 md:p-7 border transition-all duration-400 cursor-default ${
                  i === 0
                    ? 'bg-accent text-white border-accent shadow-xl shadow-accent/25'
                    : 'bg-white border-gray-200 hover:border-accent/40 hover:shadow-premium'
                }`}
              >
                <div className={`text-[clamp(1.65rem,4.5vw,2.25rem)] font-display font-extrabold mb-1 leading-tight ${i === 0 ? 'text-white' : 'text-primary'}`}>
                  {stat.value.toLocaleString()}{stat.suffix}
                </div>
                <div className={`text-[11px] sm:text-xs font-semibold tracking-wider uppercase leading-snug ${i === 0 ? 'text-white/80' : 'text-secondary'}`}>
                  {stat.label}
                </div>
                {i !== 0 && (
                  <div className="mt-3 h-0.5 w-8 bg-accent/30 group-hover:w-16 group-hover:bg-accent transition-all duration-500 rounded-full" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── Image strip / visual break ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
        >
          {[
            { src: '/images/mild-steel/ms-round-bar.png', label: 'Mild Steel (MS)', categoryId: 'ms' },
            { src: '/images/stainless-steel/ss-sheet.png', label: 'Stainless Steel (SS)', categoryId: 'stainless' },
            { src: '/images/roofing/gi-corrugated-sheet.jpg', label: 'Roofing Sheets', categoryId: 'roofing' },
          ].map((card) => (
            <button
              key={card.categoryId}
              type="button"
              onClick={() => onSelectCategory?.(card.categoryId)}
              className="relative w-full group overflow-hidden rounded-xl sm:rounded-2xl aspect-[16/9] sm:aspect-[4/2.2] border border-gray-100 shadow-premium text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              <img
                src={card.src}
                alt={card.label}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-3.5 text-white text-xs sm:text-sm font-semibold">{card.label}</span>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 group cursor-pointer"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400 group-hover:text-accent transition-colors">Scroll</span>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
          <HiChevronDown className="text-gray-400 group-hover:text-accent transition-colors" size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}
