import { stainlessSteelGrades } from '@/data/stainlessSteelGrades';
import GradeCard from './GradeCard';

export default function ProductGrades({
  heading = 'All grades available in Stainless Steel Sheet.',
  introText,
  gradeBaseUrl = '/products/stainless-steel',
  gradeSlugs = null,
}) {
  const displayGrades =
    Array.isArray(gradeSlugs) && gradeSlugs.length > 0
      ? stainlessSteelGrades.filter((g) => gradeSlugs.includes(g.slug))
      : stainlessSteelGrades;

  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-7">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            APPLICABLE GRADES
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
          {introText && (
            <p className="text-secondary text-xs sm:text-sm md:text-base mt-2 max-w-4xl leading-relaxed">
              {introText}
            </p>
          )}
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-7 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {displayGrades.map((g) => (
              <div
                key={g.slug}
                className="min-w-0"
              >
                <GradeCard
                  grade={g}
                  to={`${gradeBaseUrl}/${g.slug}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
