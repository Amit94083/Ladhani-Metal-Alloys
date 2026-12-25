import {
  FaShieldAlt,
  FaTools,
  FaWeightHanging,
  FaHandsWash,
  FaRecycle,
} from 'react-icons/fa';

const ADVANTAGE_ICONS = {
  corrosion: FaShieldAlt,
  formable: FaTools,
  strength: FaWeightHanging,
  hygienic: FaHandsWash,
  recyclability: FaRecycle,
};

export default function ProductAdvantages({
  heading = 'Why Choose Stainless Steel Sheet?',
  advantages = [],
}) {
  if (!advantages.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            PRODUCT ADVANTAGES
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
          {advantages.map((adv) => {
            const Icon = ADVANTAGE_ICONS[adv.id] || FaShieldAlt;
            return (
              <div
                key={adv.title}
                className="group bg-bg/60 rounded-xl border border-gray-200 p-5 hover:bg-white hover:border-accent hover:shadow-md transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-primary text-white group-hover:bg-accent transition-colors flex items-center justify-center mb-3.5">
                  <Icon size={17} />
                </div>
                <h3 className="font-display font-bold text-primary text-sm sm:text-base mb-2 group-hover:text-accent transition-colors">
                  {adv.title}
                </h3>
                <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                  {adv.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
