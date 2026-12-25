export default function ProductReferenceSection({ referenceSection }) {
  if (!referenceSection) return null;

  const { eyebrow, heading, note, cards, tableHeaders, tableRows } = referenceSection;

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-7 max-w-3xl">
          {eyebrow && (
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
              {eyebrow}
            </span>
          )}
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
        </div>

        {Array.isArray(cards) && cards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {cards.map((c) => (
              <div
                key={c.title}
                className="rounded-xl border border-gray-200 bg-bg p-5 hover:bg-white hover:border-accent hover:shadow-sm transition-all duration-200"
              >
                <h3 className="font-display font-bold text-primary text-base mb-2">
                  {c.title}
                </h3>
                <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {Array.isArray(tableHeaders) && Array.isArray(tableRows) && tableRows.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-primary text-white text-[11px] uppercase tracking-wider border-b-2 border-accent">
                    {tableHeaders.map((hdr) => (
                      <th key={hdr} className="py-3.5 px-4 font-bold whitespace-nowrap">
                        {hdr}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                  {tableRows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-bg'}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-3 px-4 ${
                            cIdx === 0 ? 'font-semibold text-primary whitespace-nowrap' : 'text-secondary'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {note && (
          <p className="mt-3 text-xs text-secondary italic">{note}</p>
        )}
      </div>
    </section>
  );
}
