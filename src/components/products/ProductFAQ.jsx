import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi2';

export default function ProductFAQ({
  heading = 'Frequently Asked Questions',
  faqs = [],
}) {
  const [openIdx, setOpenIdx] = useState(0);
  if (!faqs.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            FAQ
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-gray-200 bg-bg/40 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-semibold text-primary text-sm sm:text-base cursor-pointer hover:text-accent transition-colors bg-white"
                >
                  <span>{item.q}</span>
                  <HiChevronDown
                    size={18}
                    className={`flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-accent' : 'text-gray-400'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-3 text-secondary text-xs sm:text-sm leading-relaxed border-t border-gray-100 bg-bg/60">
                    {item.a}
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
