import { stainlessSteelGrades } from '@/data/stainlessSteelGrades';
import GradeCard from './GradeCard';

export default function OtherGrades({ currentSlug }) {
  const others = stainlessSteelGrades.filter((g) => g.slug !== currentSlug);

  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-7">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            STAINLESS STEEL GRADES
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Other Stainless Steel Grades
          </h2>
          <p className="text-secondary text-xs sm:text-sm mt-1.5 max-w-2xl">
            Explore technical specifications, chemistry, and mechanical data across all stainless steel grades.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-7 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {others.map((g) => (
              <div
                key={g.slug}
                className="min-w-0"
              >
                <GradeCard
                  grade={g}
                  to={`/products/stainless-steel/${g.slug}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
