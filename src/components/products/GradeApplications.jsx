import { FaCogs } from 'react-icons/fa';

export default function GradeApplications({ grade }) {
  const apps = grade.applications || [];
  if (!apps.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            APPLICATIONS
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Typical applications for {grade.name}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {apps.map((app) => {
            const title = typeof app === 'string' ? app : app.title;
            const desc = typeof app === 'string' ? null : app.desc;
            return (
              <div
                key={title}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:border-accent hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-8 h-8 rounded-lg bg-accent-light text-accent flex items-center justify-center flex-shrink-0">
                    <FaCogs size={14} />
                  </span>
                  <h3 className="font-display font-bold text-primary text-sm sm:text-base">
                    {title}
                  </h3>
                </div>
                {desc && (
                  <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                    {desc}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
