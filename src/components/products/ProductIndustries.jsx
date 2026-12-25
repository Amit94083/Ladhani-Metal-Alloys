import {
  FaFlask,
  FaUtensils,
  FaCapsules,
  FaBuilding,
  FaShip,
  FaBolt,
  FaTrain,
  FaFire,
} from 'react-icons/fa';

const SECTOR_ICONS = [
  FaFlask,
  FaUtensils,
  FaCapsules,
  FaBuilding,
  FaShip,
  FaBolt,
  FaTrain,
  FaFire,
];

export default function ProductIndustries({
  heading = 'Application Sectors',
  industries = [],
}) {
  if (!industries.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            INDUSTRIES
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {industries.map((ind, idx) => {
            const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
            return (
              <div
                key={ind.title}
                className="group bg-white rounded-xl border border-gray-200 p-5 hover:border-accent hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-light text-accent group-hover:bg-accent group-hover:text-white transition-colors flex items-center justify-center mb-3.5">
                  <Icon size={17} />
                </div>
                <h3 className="font-display font-bold text-primary text-base mb-1.5 group-hover:text-accent transition-colors">
                  {ind.title}
                </h3>
                <p className="text-secondary text-xs sm:text-sm leading-relaxed mb-3">
                  {ind.desc}
                </p>
                {ind.grades && (
                  <div className="mt-auto pt-3 border-t border-gray-100 text-[11px] text-secondary">
                    <strong className="text-primary">Common Grades:</strong> {ind.grades}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
