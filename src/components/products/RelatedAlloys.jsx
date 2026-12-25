import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';

const RELATED_ALLOY_LINKS = [
  { label: 'Alloy Steel (EN24 / EN19 / D2)', to: '/products/alloy-steel' },
  { label: 'Mild Steel (IS 2062)', to: '/products/mild-steel' },
  { label: 'Carbon Steel (EN8)', to: '/products/carbon-steel' },
  { label: 'Sheets & Coils (HR / CR / SS)', to: '/products/sheets-coils' },
  { label: 'GP / GI / Hot Dip Pipes', to: '/products/gp-gi-products' },
  { label: 'Aluminium (6061 T6 / 6082)', to: '/products/aluminium' },
  { label: 'Brass (IS 319 / IS 2501)', to: '/products/brass' },
  { label: 'Copper (99.9% ETP Grade)', to: '/products/copper' },
  { label: 'Bronze & Gun Metal', to: '/products/bronze-gun-metal' },
  { label: 'Specialty & Custom Alloys (On Order)', to: '/products/other-non-ferrous-alloys' },
];

export default function RelatedAlloys() {
  return (
    <section className="py-12 sm:py-14 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-6">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            RELATED GRADES
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Other grades you may also need.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {RELATED_ALLOY_LINKS.map((item) => (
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
