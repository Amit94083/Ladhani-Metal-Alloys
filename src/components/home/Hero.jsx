import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';
import { FaCertificate, FaShieldAlt, FaClipboardList, FaSlidersH } from 'react-icons/fa';
import { QuickQuoteCard } from '@/components/home/QuickQuoteSection';

const HERO_TRUST_BADGES = [
  { label: 'ISO 9001:2015 Certified', icon: FaCertificate, emphasis: true },
  { label: 'Mill Test Certificates', icon: FaShieldAlt, emphasis: false },
  { label: 'Custom Sourcing on Order', icon: FaClipboardList, emphasis: false },
  { label: 'Special Grades & Sizes on Request', icon: FaSlidersH, emphasis: false },
];

export default function Hero({ scrollTo }) {
  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (!el) return;
    if (scrollTo) {
      scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full bg-white text-primary pt-24 sm:pt-28 pb-12 sm:pb-16 lg:pt-32 lg:pb-20 border-b border-gray-200/80 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT (~58% on Desktop): Heading, Description, Badges & CTAs */}
          <div className="lg:col-span-7 min-w-0">
            <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] px-3.5 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/20 mb-4">
              FERROUS &amp; NON-FERROUS METAL SUPPLIER
            </span>

            <h1 className="font-display font-extrabold text-primary text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl tracking-tight leading-[1.14]">
              Your Trusted Partner for{' '}
              <span className="text-accent">Ferrous &amp; Non-Ferrous</span>{' '}
              Metal Solutions
            </h1>

            <p className="mt-4 sm:mt-5 text-secondary text-sm sm:text-base md:text-[17px] leading-relaxed max-w-2xl">
              Ladhani Metal Alloys, established in 1986, deals in a wide range of ferrous and non-ferrous metal products for industrial, commercial and fabrication requirements.
            </p>

            <p className="mt-3 text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl">
              Explore our range of Stainless Steel, Mild Steel, Carbon Steel, Alloy Steel, GI/GP Products, Roofing Sheets, Brass, Copper, Aluminium and other metal alloys.
            </p>

            {/* Credibility & Service Trust Badges */}
            <div
              data-testid="hero-trust-badges"
              className="mt-5 flex flex-wrap items-center gap-2 sm:gap-2.5 max-w-2xl"
            >
              {HERO_TRUST_BADGES.map(({ label, icon: Icon, emphasis }) => (
                <span
                  key={label}
                  className={`inline-flex items-center gap-1.5 rounded-full bg-[#F8F9FA] text-primary border border-gray-200 px-3 py-1.5 text-[11px] sm:text-xs shadow-xs ${
                    emphasis ? 'font-semibold' : 'font-medium'
                  }`}
                >
                  <Icon className="text-accent flex-shrink-0" size={11} aria-hidden="true" />
                  <span>{label}</span>
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTA Buttons */}
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <Link
                to="/products"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-accent hover:bg-accent-dark text-white font-display font-semibold text-sm shadow-md shadow-accent/20 transition-colors"
              >
                <span>Explore Products</span>
                <HiArrowRight size={16} aria-hidden="true" />
              </Link>

              <a
                href="#contact"
                onClick={scrollToContact}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-white hover:bg-[#F8F9FA] text-primary border-2 border-primary font-display font-semibold text-sm transition-colors"
              >
                <span>Contact Us</span>
              </a>
            </div>
          </div>

          {/* RIGHT (~42% on Desktop, below CTAs on Mobile/Tablet): Integrated Quick Quote Form */}
          <div className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end">
            <QuickQuoteCard
              idPrefix="hero-quick-quote"
              variant="light"
              className="w-full max-w-[480px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
