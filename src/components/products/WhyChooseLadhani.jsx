import { FaBoxes, FaCertificate, FaUserCog, FaHandshake } from 'react-icons/fa';

const SUPPLIER_ICONS = [FaBoxes, FaCertificate, FaUserCog, FaHandshake];

export default function WhyChooseLadhani({
  heading = 'Why choose Ladhani Metal Alloys?',
  cards = [],
}) {
  if (!cards.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            THE SUPPLIER
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card, idx) => {
            const Icon = SUPPLIER_ICONS[idx % SUPPLIER_ICONS.length];
            return (
              <div
                key={card.title}
                className="bg-bg rounded-xl border border-gray-200 p-5 sm:p-6 hover:bg-white hover:border-accent hover:shadow-sm transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center mb-4">
                  <Icon size={17} />
                </div>
                <h3 className="font-display font-bold text-primary text-base mb-2">
                  {card.title}
                </h3>
                <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
