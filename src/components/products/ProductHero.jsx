import { HiArrowRight } from 'react-icons/hi2';
import { FaPhoneAlt, FaCertificate } from 'react-icons/fa';
import { companyInfo } from '@/data/navigation';
import ProductBreadcrumb from './ProductBreadcrumb';

export default function ProductHero({
  breadcrumbs = [],
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imagePosition = 'center right',
  highlights = [],
  variant = 'split',
  onQuoteClick,
}) {
  if (variant === 'banner') {
    return (
      <section className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[470px] flex items-end bg-primary text-white pt-28 pb-12 sm:pb-16 overflow-hidden">
        {image && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-no-repeat"
            style={{
              backgroundImage: `url("${image}")`,
              backgroundSize: 'cover',
              backgroundPosition: imagePosition,
            }}
          />
        )}
        {/* Hidden accessible img so screen readers and audit checks track product image load */}
        {image && (
          <img
            src={image}
            alt={imageAlt || `${title} industrial supply at Ladhani Metal Alloys`}
            className="sr-only"
          />
        )}
        {/* Left-anchored dark navy readability scrim that leaves product details bright on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,31,51,0.93) 0%, rgba(11,31,51,0.78) 42%, rgba(11,31,51,0.34) 74%, rgba(11,31,51,0.14) 100%)',
          }}
        />
        {/* Mobile bottom readability boost */}
        <div
          aria-hidden="true"
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,31,51,0.20) 0%, rgba(11,31,51,0.78) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-5 [&_ol]:text-white/75 [&_a:hover]:text-white [&_span]:text-white">
            <ProductBreadcrumb items={breadcrumbs} />
          </div>

          <div className="max-w-3xl">
            {eyebrow && (
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-md bg-accent text-white mb-3">
                {eyebrow}
              </span>
            )}

            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
              {title}
            </h1>

            <p className="mt-4 text-white/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
              {description}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onQuoteClick}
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

  return (
    <section className="bg-bg border-b border-gray-200 pt-24 sm:pt-28 pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <ProductBreadcrumb items={breadcrumbs} />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 min-w-0">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider mb-4">
                <span>{eyebrow}</span>
              </div>
            )}

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight leading-tight border-l-4 border-accent pl-4">
              {title}
            </h1>

            <p className="mt-4 text-secondary text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
              {description}
            </p>

            {highlights.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-primary"
                  >
                    <FaCertificate className="text-accent flex-shrink-0" size={11} />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onQuoteClick}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <HiArrowRight size={16} />
              </button>

              <a
                href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-gray-50 text-primary border border-gray-300 font-semibold text-sm transition-colors"
              >
                <FaPhoneAlt className="text-accent" size={13} />
                <span>Call {companyInfo.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Framed Photo */}
          {image && (
            <div className="lg:col-span-5 min-w-0">
              <div className="rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm aspect-[4/3]">
                <img
                  src={image}
                  alt={imageAlt || title}
                  className="w-full h-full object-cover object-center block"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
