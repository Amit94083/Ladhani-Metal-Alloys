const CHEM_COLUMNS = [
  { key: 'grade', label: 'Grade' },
  { key: 'C', label: 'C' },
  { key: 'Mn', label: 'Mn' },
  { key: 'Si', label: 'Si' },
  { key: 'P', label: 'P' },
  { key: 'S', label: 'S' },
  { key: 'Cr', label: 'Cr' },
  { key: 'Ni', label: 'Ni' },
  { key: 'N', label: 'N' },
  { key: 'Mo', label: 'Mo' },
  { key: 'Ti', label: 'Ti' },
  { key: 'NbTa', label: 'Nb+Ta' },
  { key: 'Cu', label: 'Cu' },
  { key: 'Nb', label: 'Nb' },
];

export default function GradeChemistryTable({ rows = [] }) {
  if (!rows.length) return null;

  return (
    <div className="mb-10">
      <div className="mb-4">
        <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-primary mb-1">
          A. CHEMICAL COMPOSITION (% BY WEIGHT)
        </span>
        <p className="text-xs text-secondary">
          Standard ASTM A240 / ASTM A693 / ASTM B625 chemical composition limits (% by weight). An em dash (—) denotes elements not specified in the applicable grade standard.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1060px]">
            <thead>
              <tr className="bg-primary text-white text-[11px] uppercase tracking-wider border-b-2 border-accent">
                {CHEM_COLUMNS.map((col) => (
                  <th key={col.key} className="py-3 px-3 font-bold whitespace-nowrap">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-xs">
              {rows.map((row, idx) => (
                <tr key={row.grade} className={idx % 2 === 0 ? 'bg-white' : 'bg-bg'}>
                  {CHEM_COLUMNS.map((col) => (
                    <td
                      key={col.key}
                      className={`py-2.5 px-3 whitespace-nowrap ${
                        col.key === 'grade' ? 'font-bold text-primary' : 'text-secondary'
                      }`}
                    >
                      {row[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
