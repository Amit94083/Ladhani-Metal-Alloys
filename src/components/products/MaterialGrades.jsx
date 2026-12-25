import GradeCard from './GradeCard';

export default function MaterialGrades({
  material,
  grades = null,
  gradeBaseUrl = null,
  selectedGrade = null,
  onSelectGrade = null,
  introText = null,
}) {
  const list = grades || material?.grades || [];
  const headingName = material?.name || 'Stainless Steel';
  const intro = introText || material?.gradesIntro;

  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-7">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            GRADES
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {headingName} grades we supply.
          </h2>
          {intro && (
            <p className="text-secondary text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
              {intro}
            </p>
          )}
        </div>

        {/* Large bordered white container */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-7 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {list.map((g) => (
              <div key={g.slug || g.name} className="min-w-0">
                <GradeCard
                  grade={g}
                  to={gradeBaseUrl && g.slug ? `${gradeBaseUrl}/${g.slug}` : undefined}
                  isSelected={selectedGrade === g.name}
                  onClick={!gradeBaseUrl ? () => onSelectGrade?.(g) : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
