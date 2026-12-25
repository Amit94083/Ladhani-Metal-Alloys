import { Link } from 'react-router-dom';
import { HiChevronRight, HiHome, HiArrowRight } from 'react-icons/hi2';
import { FaPhoneAlt } from 'react-icons/fa';
import { companyInfo } from '@/data/navigation';

export default function MaterialHero({ material, breadcrumbs = null, onRequestQuote }) {
  const matName = material.title || material.name;
  const heroImg = material.image || material.heroImage;
  const heroDesc = material.description || material.heroSubtitle || material.shortDesc;
  const eyebrowText =
    material.eyebrow || `${material.metalType} Metal • ISO 9001:2015 Certified Company`;

  return (
    <section className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] flex items-end bg-[#0B1F33] text-white pt-28 pb-12 sm:pb-16 overflow-hidden">
      {/* Full-width industrial photograph */}
      <img
        src={heroImg}
        alt={`${matName} industrial stock at Ladhani Metal Alloys`}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Dark readable overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(11,31,51,0.92) 0%, rgba(11,31,51,0.78) 55%, rgba(11,31,51,0.55) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-white/75">
            <li className="inline-flex items-center">
              <Link to="/" className="inline-flex items-center gap-1 hover:text-white transition-colors py-1">
                <HiHome size={14} />
                <span>Home</span>
              </Link>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <HiChevronRight size={13} className="text-white/50" aria-hidden="true" />
              <Link to="/products" className="hover:text-white transition-colors py-1">
                Products
              </Link>
            </li>
            {(breadcrumbs || [{ label: matName }]).map((crumb) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                <HiChevronRight size={13} className="text-white/50" aria-hidden="true" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-white transition-colors py-1">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-white" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-md bg-accent/90 border border-accent text-white mb-3">
            {eyebrowText}
          </span>

          <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
            {matName}
          </h1>

          <p className="mt-4 text-white/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
            {heroDesc}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => onRequestQuote?.(matName)}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
            >
              <span>Request a Quote</span>
              <HiArrowRight size={16} />
            </button>

            <a
              href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm backdrop-blur-xs transition-colors"
            >
              <FaPhoneAlt className="text-white" size={13} />
              <span>Call {companyInfo.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
