export default function GradeMechanicalTable({ rows = [] }) {
  if (!rows.length) return null;

  return (
    <div>
      <div className="mb-4">
        <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-primary mb-1">
          B. MECHANICAL PROPERTIES (SPECIFIED REFERENCE VALUES)
        </span>
        <p className="text-xs text-secondary">
          Specified minimum (Min.), maximum (Max.), and typical (Typ.) mechanical property values at room temperature per ASTM A240 / ASTM A564 / ASTM A693.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[960px]">
            <thead>
              <tr className="bg-primary text-white text-[11px] uppercase tracking-wider border-b-2 border-accent">
                <th className="py-3 px-3.5 font-bold whitespace-nowrap">Grade</th>
                <th className="py-3 px-3.5 font-bold whitespace-nowrap">Condition / Standard</th>
                <th className="py-3 px-3.5 font-bold whitespace-nowrap">Tensile Strength</th>
                <th className="py-3 px-3.5 font-bold whitespace-nowrap">Yield Strength (0.2%)</th>
                <th className="py-3 px-3.5 font-bold whitespace-nowrap">Elongation</th>
                <th className="py-3 px-3.5 font-bold whitespace-nowrap">Hardness</th>
                <th className="py-3 px-3.5 font-bold whitespace-nowrap">Notes / Condition-Specific Info</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-xs">
              {rows.map((row, idx) => (
                <tr key={row.grade} className={idx % 2 === 0 ? 'bg-white' : 'bg-bg'}>
                  <td className="py-3 px-3.5 font-bold text-primary whitespace-nowrap">
                    {row.grade}
                  </td>
                  <td className="py-3 px-3.5 text-secondary whitespace-nowrap">
                    {row.condition}
                  </td>
                  <td className="py-3 px-3.5 text-primary font-medium whitespace-nowrap">
                    {row.tensile}
                  </td>
                  <td className="py-3 px-3.5 text-secondary whitespace-nowrap">
                    {row.yield}
                  </td>
                  <td className="py-3 px-3.5 text-secondary whitespace-nowrap">
                    {row.elongation}
                  </td>
                  <td className="py-3 px-3.5 text-secondary whitespace-nowrap">
                    {row.hardness}
                  </td>
                  <td className="py-3 px-3.5 text-secondary min-w-[200px]">
                    {row.specialCondition}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-3 text-xs text-secondary italic">
        Note: Actual heat-specific chemical analysis and mechanical test results are stated on the originating Mill Test Certificate (MTC) where applicable.
      </p>
    </div>
  );
}
