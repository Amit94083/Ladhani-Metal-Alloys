import { Link } from 'react-router-dom';

export default function MaterialSpecifications({
  material,
  specRows = null,
  description = null,
  note = null,
}) {
  const matName = material?.name || 'Stainless Steel';
  const matSlug = material?.slug || 'stainless-steel';
  const isCustomSpecTable = Array.isArray(specRows) && specRows.length > 0;
  const rows = isCustomSpecTable ? specRows : material?.products || [];

  return (
    <section className="pt-14 sm:pt-16 pb-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-7">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            SPECIFICATION
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {matName} Specifications
          </h2>
          <p className="text-secondary text-xs sm:text-sm mt-1.5 max-w-2xl">
            {description ||
              material?.specsNote ||
              'Standards, sizes, thickness and finish we routinely supply across every product form.'}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="bg-primary text-white text-[11px] uppercase tracking-wider border-b-2 border-accent">
                  <th className="py-3.5 px-4 font-bold">PRODUCT</th>
                  {!isCustomSpecTable && (
                    <th className="py-3.5 px-4 font-bold">GRADES</th>
                  )}
                  <th className="py-3.5 px-4 font-bold">SIZE / SECTION RANGE</th>
                  <th className="py-3.5 px-4 font-bold">THICKNESS / PROFILE</th>
                  <th className="py-3.5 px-4 font-bold">FINISH / CONDITION</th>
                  <th className="py-3.5 px-4 font-bold">STANDARDS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs sm:text-sm text-primary">
                {rows.map((row, idx) => {
                  const rowName = row.product || row.name;
                  const targetUrl = row.slug ? `/products/${matSlug}/${row.slug}` : null;
                  return (
                    <tr
                      key={`${rowName}-${idx}`}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-bg'}
                    >
                      <td className="py-3.5 px-4 font-semibold">
                        {targetUrl ? (
                          <Link
                            to={targetUrl}
                            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors"
                          >
                            <span className="text-accent text-xs" aria-hidden="true">
                              ◆
                            </span>
                            <span>{rowName}</span>
                          </Link>
                        ) : (
                          <span className="inline-flex items-center gap-2 text-primary">
                            <span className="text-accent text-xs" aria-hidden="true">
                              ◆
                            </span>
                            <span>{rowName}</span>
                          </span>
                        )}
                      </td>

                      {!isCustomSpecTable && (
                        <td className="py-3.5 px-4 text-secondary">
                          {Array.isArray(row.grades) && row.grades.length > 0
                            ? row.grades.join(', ')
                            : 'Contact us for specifications'}
                        </td>
                      )}

                      <td className="py-3.5 px-4 text-secondary">
                        {row.sizeRange || 'Contact us for specifications'}
                      </td>
                      <td className="py-3.5 px-4 text-secondary">
                        {row.thickness || 'Contact us for specifications'}
                      </td>
                      <td className="py-3.5 px-4 text-secondary">
                        {row.finish || 'Contact us for specifications'}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-primary">
                        {row.standards || row.standard || 'Contact us for specifications'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-3 text-xs text-secondary italic">
          {note || 'Note: Other sizes, thickness & custom dimensions available on request.'}
        </p>
      </div>
    </section>
  );
}
