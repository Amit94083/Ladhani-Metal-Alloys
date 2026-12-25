import { FaCut } from 'react-icons/fa';

export default function ValueAddedServices({
  heading = 'Cut, finished and processed to your requirements.',
  services = [],
}) {
  if (!services.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-primary text-white border-b border-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded bg-accent text-white mb-3">
            VALUE-ADDED SERVICES
          </span>
          <h2 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
          <p className="text-white/80 text-xs sm:text-sm mt-2 leading-relaxed">
            Basic sizing, cutting, surface finishing, and protective film services supplied directly or coordinated through qualified metal processing partners on enquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {services.map((srv) => (
            <div
              key={srv.title}
              className="rounded-xl bg-white border border-gray-200 hover:border-accent p-5 transition-all duration-200 flex flex-col min-w-0"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="w-8 h-8 rounded-lg bg-accent-light text-accent flex items-center justify-center flex-shrink-0">
                  <FaCut size={13} />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-bg text-secondary border border-gray-200 max-w-full leading-snug">
                  {srv.mode}
                </span>
              </div>
              <h3 className="font-display font-bold text-primary text-sm sm:text-base mb-1.5">
                {srv.title}
              </h3>
              <p className="text-secondary text-xs leading-relaxed">
                {srv.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
