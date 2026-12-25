import { Link } from 'react-router-dom';
import { HiChevronRight, HiHome, HiArrowRight } from 'react-icons/hi2';
import { FaPhoneAlt } from 'react-icons/fa';
import { companyInfo } from '@/data/navigation';

export default function GradeHero({ grade, onRequestQuote }) {
  return (
    <section className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[470px] flex items-end bg-primary text-white pt-28 pb-12 sm:pb-16 overflow-hidden">
      {/* Grade-specific industrial photograph */}
      <img
        src={grade.heroImage}
        alt={`${grade.name} (${grade.uns}) industrial stainless steel`}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Dark navy overlay for Ladhani contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(11,31,51,0.94) 0%, rgba(11,31,51,0.82) 56%, rgba(11,31,51,0.60) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Breadcrumb Navigation */}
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
            <li className="inline-flex items-center gap-1.5">
              <HiChevronRight size={13} className="text-white/50" aria-hidden="true" />
              <Link to="/products/stainless-steel" className="hover:text-white transition-colors py-1">
                Stainless Steel
              </Link>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <HiChevronRight size={13} className="text-white/50" aria-hidden="true" />
              <span className="font-semibold text-white" aria-current="page">
                {grade.name}
              </span>
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          {/* Designation + UNS identifiers (no availability badges) */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-md bg-accent text-white">
              {grade.classification}
            </span>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-md bg-white/10 border border-white/25 text-white">
              {grade.uns}
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
            {grade.name}
          </h1>

          <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-white/75">
            {grade.designation}
          </p>

          <p className="mt-3 text-white/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
            {grade.summary}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={onRequestQuote}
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
