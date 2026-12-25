import { Link } from 'react-router-dom';
import { FaCheck } from 'react-icons/fa';

function FinishCell({ value }) {
  if (value === 'check') {
    return (
      <span
        className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-accent-light text-accent"
        title="Confirmed finish in Stainless Steel Sheet program"
      >
        <FaCheck size={11} />
      </span>
    );
  }
  if (value === 'Enquire') {
    return (
      <span className="text-[11px] font-medium text-secondary bg-bg border border-gray-200 px-2 py-0.5 rounded whitespace-nowrap">
        On Order
      </span>
    );
  }
  return <span className="text-gray-400 font-medium">—</span>;
}

export default function GradeFinishMatrix({
  heading = 'Grade availability by finish',
  matrix = [],
}) {
  if (!matrix.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-7 max-w-3xl">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            FINISH AVAILABILITY
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
          <p className="text-secondary text-xs sm:text-sm mt-1.5 leading-relaxed">
            Surface finish supply matrix across Stainless Steel grades. Checkmarks denote finishes regularly supplied in core SS 304 and SS 316 sheet grades; order-sourced finishes are arranged against confirmed project requirements.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-primary text-white text-[11px] uppercase tracking-wider border-b-2 border-accent">
                  <th className="py-3.5 px-4 font-bold">Grade</th>
                  <th className="py-3.5 px-4 font-bold">UNS</th>
                  <th className="py-3.5 px-4 font-bold text-center">2B</th>
                  <th className="py-3.5 px-4 font-bold text-center">BA</th>
                  <th className="py-3.5 px-4 font-bold text-center">No.4</th>
                  <th className="py-3.5 px-4 font-bold text-center">No.8</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                {matrix.map((row, idx) => (
                  <tr key={row.slug} className={idx % 2 === 0 ? 'bg-white' : 'bg-bg'}>
                    <td className="py-3 px-4 font-semibold whitespace-nowrap">
                      <Link
                        to={`/products/stainless-steel/${row.slug}`}
                        className="text-primary hover:text-accent transition-colors"
                      >
                        {row.grade}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-secondary whitespace-nowrap font-mono text-xs">
                      {row.uns}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <FinishCell value={row.f2B} />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <FinishCell value={row.fBA} />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <FinishCell value={row.fNo4} />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <FinishCell value={row.fNo8} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-3 text-xs text-secondary italic">
          Legend: ✓ = Confirmed regular sheet finish program | On Order = Arranged via mill sourcing upon confirmation | — = Finish not typically produced / supplied for this grade in standard flat sheet form.
        </p>
      </div>
    </section>
  );
}
