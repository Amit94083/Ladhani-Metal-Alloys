import { ALL_MATERIALS } from '@/data/materialDensities';

export default function DensityReference({ onApplyMaterial }) {
  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-7 max-w-3xl">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            DENSITY REFERENCE
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Material Density Reference Table
          </h2>
          <p className="text-secondary text-xs sm:text-sm mt-1.5 leading-relaxed">
            Standard engineering reference densities (g/cm³) used in theoretical weight calculations. Click any row&apos;s Use Density button to load it directly into the calculator above.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-primary text-white text-[11px] uppercase tracking-wider border-b-2 border-accent">
                  <th className="py-3.5 px-4 font-bold">Material / Grade</th>
                  <th className="py-3.5 px-4 font-bold">Category</th>
                  <th className="py-3.5 px-4 font-bold">Designation</th>
                  <th className="py-3.5 px-4 font-bold">Reference Density</th>
                  <th className="py-3.5 px-4 font-bold">Source / Standard Ref.</th>
                  <th className="py-3.5 px-4 font-bold text-right print:hidden">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                {ALL_MATERIALS.map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-bg'}>
                    <td className="py-3 px-4 font-semibold text-primary whitespace-nowrap">
                      {item.name}
                    </td>
                    <td className="py-3 px-4 text-secondary whitespace-nowrap">
                      {item.group}
                    </td>
                    <td className="py-3 px-4 text-secondary">
                      {item.grade}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-primary whitespace-nowrap">
                      {item.density.toFixed(2)} g/cm³
                    </td>
                    <td className="py-3 px-4 text-secondary">
                      {item.standard}
                    </td>
                    <td className="py-3 px-4 text-right print:hidden">
                      <button
                        type="button"
                        onClick={() => onApplyMaterial?.(item.id)}
                        className="px-3 py-1 rounded-md border border-gray-300 bg-white hover:border-accent hover:bg-accent hover:text-white text-xs font-semibold text-primary transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Use Density
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-3 text-xs text-secondary italic">
          Source Note: Densities are nominal room-temperature values compiled from ASTM A240/A276/A564/B625, IS 2062, IS 733, IS 319, IS 191, and IS 305 handbooks. Actual lot weight varies with allowable alloy chemistry range and dimensional tolerances.
        </p>
      </div>
    </section>
  );
}
