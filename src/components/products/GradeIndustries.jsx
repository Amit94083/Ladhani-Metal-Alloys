import { HiArrowRight } from 'react-icons/hi2';

const DEFAULT_INDUSTRIES = [
  { name: 'Oil & Gas', desc: 'Process manifolds, refinery piping, and pressure vessels.' },
  { name: 'Petrochemical', desc: 'High-pressure headers, storage drums, and reformer components.' },
  { name: 'Power Generation', desc: 'Boiler superheater tubes, steam valves, and condenser parts.' },
  { name: 'Marine', desc: 'Coastal hardware, shafts, desalination headers, and fittings.' },
  { name: 'Pharmaceutical', desc: 'Hygienic reaction tanks, sterile tubing, and CIP lines.' },
  { name: 'Defence', desc: 'High-strength machined shafts, structural plates, and fasteners.' },
  { name: 'Engineering', desc: 'Precision OEM shafts, pump internals, and custom machinery.' },
  { name: 'Construction', desc: 'Architectural cladding, railings, structural profiles, and hardware.' },
];

export default function GradeIndustries({ grade, onEnquireIndustry }) {
  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            INDUSTRIES
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Industries served by {grade.name}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {DEFAULT_INDUSTRIES.map((ind) => (
            <button
              key={ind.name}
              type="button"
              onClick={() => onEnquireIndustry?.(ind.name)}
              className="group text-left bg-bg/50 rounded-xl border border-gray-200 p-5 hover:bg-white hover:border-accent hover:shadow-sm transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                  INDUSTRY
                </span>
                <HiArrowRight
                  size={13}
                  className="text-secondary group-hover:text-accent group-hover:translate-x-0.5 transition-all flex-shrink-0"
                />
              </div>
              <h3 className="font-display font-bold text-primary text-base mb-1.5 group-hover:text-accent transition-colors">
                {ind.name}
              </h3>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                {ind.desc}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
