export default function ProductSpecificationTable({
  eyebrow = 'REFERENCE',
  heading = 'Technical Specifications',
  specifications = [],
  note = null,
}) {
  if (!specifications.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-7">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            {eyebrow}
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="bg-primary text-white text-[11px] uppercase tracking-wider border-b-2 border-accent">
                  <th className="py-3.5 px-4 font-bold w-1/3 sm:w-64">Attribute</th>
                  <th className="py-3.5 px-4 font-bold">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                {specifications.map((row, idx) => (
                  <tr key={row.attribute} className={idx % 2 === 0 ? 'bg-white' : 'bg-bg'}>
                    <td className="py-3.5 px-4 font-semibold text-primary whitespace-nowrap">
                      {row.attribute}
                    </td>
                    <td className="py-3.5 px-4 text-secondary leading-relaxed">
                      {row.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {note && (
          <p className="mt-3 text-xs text-secondary italic">{note}</p>
        )}
      </div>
    </section>
  );
}
