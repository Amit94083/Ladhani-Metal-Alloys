import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';

export default function SpecificationTable({ categorySlug, rows = [] }) {
  if (!rows.length) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr className="bg-primary text-white text-xs uppercase tracking-wider">
              <th className="py-3.5 px-4 font-semibold">Product Form</th>
              <th className="py-3.5 px-4 font-semibold">Available Grades</th>
              <th className="py-3.5 px-4 font-semibold">Size / Section Range</th>
              <th className="py-3.5 px-4 font-semibold">Thickness / Profile</th>
              <th className="py-3.5 px-4 font-semibold">Finish</th>
              <th className="py-3.5 px-4 font-semibold">Applicable Standards</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-xs sm:text-sm text-primary">
            {rows.map((row, idx) => (
              <tr
                key={row.slug || row.name}
                className={idx % 2 === 0 ? 'bg-white' : 'bg-bg/70'}
              >
                <td className="py-3.5 px-4 font-semibold">
                  {categorySlug && row.slug ? (
                    <Link
                      to={`/products/${categorySlug}/${row.slug}`}
                      className="inline-flex items-center gap-1.5 text-primary hover:text-accent transition-colors"
                    >
                      <span>{row.name}</span>
                      <HiArrowRight size={13} className="text-accent" />
                    </Link>
                  ) : (
                    row.name
                  )}
                </td>
                <td className="py-3.5 px-4 text-secondary">
                  {Array.isArray(row.grades) && row.grades.length > 0
                    ? row.grades.join(', ')
                    : 'Contact us for specifications'}
                </td>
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
                  {row.standard || 'Contact us for specifications'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
