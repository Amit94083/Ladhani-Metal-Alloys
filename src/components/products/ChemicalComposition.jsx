export default function ChemicalComposition({ grade }) {
  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-7">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            CHEMICAL COMPOSITION
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Chemical composition of {grade.name} (% by weight)
          </h2>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-primary text-white text-[11px] uppercase tracking-wider border-b-2 border-accent">
                  {grade.chemistryHeaders.map((hdr) => (
                    <th key={hdr} className="py-3.5 px-4 font-bold whitespace-nowrap">
                      {hdr}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                {grade.chemistryRows.map((row, idx) => (
                  <tr key={row.grade} className={idx % 2 === 0 ? 'bg-white' : 'bg-bg'}>
                    <td className="py-3.5 px-4 font-bold text-primary whitespace-nowrap">
                      {row.grade}
                    </td>
                    {row.values.map((val, cIdx) => (
                      <td key={cIdx} className="py-3.5 px-4 text-secondary whitespace-nowrap">
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {grade.chemistryNote && (
          <p className="mt-3 text-xs text-secondary italic">
            {grade.chemistryNote}
          </p>
        )}
      </div>
    </section>
  );
}
