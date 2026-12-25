import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';

export default function RelatedProductForms({
  heading = 'Other Stainless Steel Forms',
  items = [],
}) {
  if (!items.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            RELATED PRODUCTS
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="group bg-white rounded-xl border border-gray-200 p-5 hover:border-accent hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-display font-bold text-primary text-sm sm:text-base group-hover:text-accent transition-colors">
                    {item.label}
                  </span>
                  <HiArrowRight
                    size={15}
                    className="text-secondary group-hover:text-accent group-hover:translate-x-0.5 transition-all flex-shrink-0"
                  />
                </div>
                {item.desc && (
                  <p className="text-secondary text-xs leading-relaxed">
                    {item.desc}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
