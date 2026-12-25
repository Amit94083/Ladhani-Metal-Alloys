import { FaCheckCircle, FaRulerCombined } from 'react-icons/fa';

export default function GradeStockProfile({ grade }) {
  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            SUPPLY PROFILE
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Available forms and size range for {grade.name}
          </h2>
          <p className="text-secondary text-xs sm:text-sm mt-2 leading-relaxed">
            Special dimensions, custom cut lengths, and project-specific mill finishes can be arranged on order subject to availability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Column A: Available Forms */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-7 shadow-2xs">
            <h3 className="font-display font-bold text-primary text-base sm:text-lg mb-4 pb-3 border-b border-gray-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent inline-block" aria-hidden="true" />
              <span>Available Forms</span>
            </h3>

            <ul className="space-y-3">
              {grade.availableForms.map((formItem) => (
                <li
                  key={formItem}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-primary font-medium leading-relaxed"
                >
                  <FaCheckCircle className="text-accent mt-1 flex-shrink-0" size={13} />
                  <span>{formItem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column B: Size Range */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-7 shadow-2xs">
            <h3 className="font-display font-bold text-primary text-base sm:text-lg mb-4 pb-3 border-b border-gray-200 flex items-center gap-2">
              <FaRulerCombined className="text-accent" size={15} aria-hidden="true" />
              <span>Size Range</span>
            </h3>

            <dl className="divide-y divide-gray-200">
              {grade.sizeRanges.map((item) => (
                <div
                  key={item.label}
                  className="py-3 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-5 text-xs sm:text-sm font-semibold text-primary">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-7 text-xs sm:text-sm text-secondary leading-relaxed">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
