import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';

export default function RelatedGrades({
  eyebrow = 'RELATED GRADES',
  title = 'Other grades you may also need.',
  items = [],
}) {
  if (!items.length) return null;

  return (
    <section className="py-12 sm:py-14 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-6">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            {eyebrow}
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="group max-w-full min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 hover:border-accent hover:bg-accent text-primary hover:text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-2xs hover:shadow-sm"
            >
              <span className="min-w-0">{item.label}</span>
              <HiArrowRight size={14} className="text-accent group-hover:text-white transition-colors flex-shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
