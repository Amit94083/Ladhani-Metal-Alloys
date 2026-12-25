export default function IndustriesGrid({ material, industries = null }) {
  const matName = material?.name || 'Stainless Steel';
  const items = industries || material?.industryItems || [];
  if (!items.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            INDUSTRIES
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Industries we supply {matName.toLowerCase()} to.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {items.map((ind) => {
            const title = ind.name || ind.label;
            return (
              <div
                key={ind.key || title}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:border-accent hover:shadow-sm transition-all duration-200"
              >
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-accent mb-1.5">
                  INDUSTRY
                </span>
                <h3 className="font-display font-bold text-primary text-base mb-1.5">
                  {title}
                </h3>
                {ind.desc && (
                  <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                    {ind.desc}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
