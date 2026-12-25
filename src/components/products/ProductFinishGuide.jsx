export default function ProductFinishGuide({
  heading = 'Surface Finish Guide',
  finishes = [],
}) {
  if (!finishes.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            SURFACE FINISHES
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
          <p className="text-secondary text-xs sm:text-sm mt-1.5 leading-relaxed">
            Mill-rolled and mechanically polished surface options available across stainless steel sheet grades.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
          {finishes.map((fin) => (
            <div
              key={fin.code}
              className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-accent hover:shadow-md transition-all duration-200 flex flex-col"
            >
              {/* Distinct Metallic Finish Swatch Header */}
              <div
                className="relative h-28 w-full border-b border-gray-200 flex items-end p-3.5"
                style={{ background: fin.swatchStyle }}
              >
                <span className="inline-block px-2.5 py-1 rounded bg-primary text-white font-display font-bold text-xs tracking-wider shadow-xs">
                  {fin.code}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col">
                <h3 className="font-display font-bold text-primary text-sm sm:text-base mb-2 group-hover:text-accent transition-colors">
                  {fin.name}
                </h3>
                <p className="text-secondary text-xs leading-relaxed mb-3">
                  {fin.description}
                </p>
                <div className="mt-auto pt-3 border-t border-gray-100 text-[11px] text-secondary leading-relaxed">
                  <strong className="text-primary block mb-0.5">Typical Applications:</strong>
                  {fin.applications}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
