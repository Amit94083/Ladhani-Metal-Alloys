export default function MechanicalProperties({ grade }) {
  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-7">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            MECHANICAL PROPERTIES
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Mechanical properties of {grade.name}
          </h2>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="bg-primary text-white text-[11px] uppercase tracking-wider border-b-2 border-accent">
                  <th className="py-3.5 px-4 font-bold">Grade / Heat-Treatment Condition</th>
                  <th className="py-3.5 px-4 font-bold">Tensile Strength</th>
                  <th className="py-3.5 px-4 font-bold">Yield Strength (0.2%)</th>
                  <th className="py-3.5 px-4 font-bold">Elongation</th>
                  <th className="py-3.5 px-4 font-bold">Hardness</th>
                  <th className="py-3.5 px-4 font-bold">Basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                {grade.mechanicalRows.map((row, idx) => (
                  <tr key={row.condition} className={idx % 2 === 0 ? 'bg-white' : 'bg-bg'}>
                    <td className="py-3.5 px-4 font-semibold text-primary">{row.condition}</td>
                    <td className="py-3.5 px-4 text-secondary whitespace-nowrap">{row.tensile}</td>
                    <td className="py-3.5 px-4 text-secondary whitespace-nowrap">{row.yield}</td>
                    <td className="py-3.5 px-4 text-secondary whitespace-nowrap">{row.elongation}</td>
                    <td className="py-3.5 px-4 text-secondary whitespace-nowrap">{row.hardness}</td>
                    <td className="py-3.5 px-4 font-medium text-primary whitespace-nowrap">{row.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {grade.mechanicalNote && (
          <p className="mt-3 text-xs text-secondary italic">
            {grade.mechanicalNote}
          </p>
        )}
      </div>
    </section>
  );
}
