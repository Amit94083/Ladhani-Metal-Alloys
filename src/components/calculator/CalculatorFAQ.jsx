import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi2';

const CALCULATOR_FAQS = [
  {
    q: 'How is metal weight calculated?',
    a: 'Metal weight is calculated by multiplying the geometric volume of the section by the material’s specific density. Using millimetres (mm) for all dimensions and grams per cubic centimetre (g/cm³) for density: Weight (kg) = Volume (mm³) × Density (g/cm³) / 1,000,000.',
  },
  {
    q: 'What is theoretical weight?',
    a: 'Theoretical weight is the nominal calculated mass derived from nominal published dimensions and standard reference density. It provides an accurate estimation baseline for project planning, transport load estimation, and material budgeting prior to mill weighbridge dispatch.',
  },
  {
    q: 'What is the difference between kg and lbs?',
    a: 'Kilograms (kg) belong to the International System of Units (SI) and are standard across India, Europe, and ASTM/metric mill certificates, whereas pounds (lbs) are used in imperial/US customary specifications. One kilogram equals exactly 2.2046226218 pounds.',
  },
  {
    q: 'Why can actual metal weight differ?',
    a: 'Actual delivered weight can differ slightly from theoretical calculations due to allowable ASTM/IS/EN rolling and thickness tolerances, corner root radii on structural angles and channels, surface coatings (such as hot-dip galvanizing), and minor alloy chemistry variations within specification limits.',
  },
  {
    q: 'Which dimensions are required?',
    a: 'Required dimensions depend on the cross-section shape: round bars require outer diameter and length; sheets and plates require length, width, and thickness; hollow pipes and box sections require outer dimension(s), wall thickness, and length; while angles and channels require leg/flange dimensions, web/wall thickness, and length.',
  },
  {
    q: 'How do I calculate hollow pipe weight?',
    a: 'Calculate the annular cross-sectional metal area by subtracting the inner bore area from the outer circle area: ID = OD − (2 × Wall Thickness), Area = (π / 4) × (OD² − ID²), then multiply by Length (mm) × Density (g/cm³) / 1,000,000. Our calculator also blocks invalid wall thicknesses where 2 × Wall Thickness meets or exceeds OD.',
  },
];

export default function CalculatorFAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
            FAQ
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
            Metal Weight Calculator FAQs
          </h2>
        </div>

        <div className="space-y-3">
          {CALCULATOR_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-gray-200 bg-white overflow-hidden"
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
                  <div className="px-5 pb-4 pt-3 text-secondary text-xs sm:text-sm leading-relaxed border-t border-gray-100 bg-bg/50">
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
