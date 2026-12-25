import { FaCheckCircle } from 'react-icons/fa';

export default function MaterialOverview({ material, overview = null }) {
  if (overview) {
    return (
      <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-4xl">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
              {overview.eyebrow || 'OVERVIEW'}
            </span>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-5">
              {overview.heading}
            </h2>

            <div className="space-y-4 text-secondary text-sm sm:text-base md:text-[17px] leading-relaxed">
              {overview.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {overview.highlights && overview.highlights.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-200">
              {overview.highlights.map((item) => (
                <div key={item.label} className="bg-bg rounded-xl border border-gray-200 p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
                    {item.label}
                  </div>
                  <div className="font-display font-bold text-primary text-sm sm:text-base mt-1">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left editorial intro */}
          <div className="lg:col-span-6 min-w-0">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
              OVERVIEW
            </span>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-4">
              About {material.name}
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed mb-4">
              {material.about.whatIs}
            </p>
            <p className="text-secondary text-sm sm:text-base leading-relaxed mb-4">
              {material.overviewFormsNote}
            </p>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              {material.about.whyChoose}
            </p>
          </div>

          {/* Right structured summary */}
          <div className="lg:col-span-6 min-w-0 space-y-5">
            <div className="bg-bg rounded-xl border border-gray-200 p-5 sm:p-6">
              <h3 className="font-display font-bold text-primary text-base sm:text-lg mb-3">
                Key Material Properties
              </h3>
              <ul className="space-y-2.5">
                {material.about.characteristics.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary leading-relaxed"
                  >
                    <FaCheckCircle className="text-accent mt-1 flex-shrink-0" size={12} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-bg rounded-xl border border-gray-200 p-5 sm:p-6">
              <h3 className="font-display font-bold text-primary text-base sm:text-lg mb-2">
                Typical Industrial Applications
              </h3>
              <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                {material.overviewApplicationsNote || material.about.commonUses}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
