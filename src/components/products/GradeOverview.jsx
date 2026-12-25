export default function GradeOverview({ grade }) {
  const paragraphs = Array.isArray(grade.overview) ? grade.overview : [grade.overview];

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-4xl">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            OVERVIEW
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-5">
            About {grade.name}
          </h2>

          <div className="space-y-4 text-secondary text-sm sm:text-base md:text-[17px] leading-relaxed">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
