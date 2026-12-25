import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HiChevronRight, HiHome, HiArrowRight } from 'react-icons/hi2';
import { FaCalculator, FaCubes, FaWeightHanging, FaLayerGroup } from 'react-icons/fa';
import { usePageSeo } from '@/utils/seo';
import { METAL_SHAPES } from '@/utils/metalWeightCalculator';
import MetalWeightCalculator from '@/components/calculator/MetalWeightCalculator';
import DensityReference from '@/components/calculator/DensityReference';
import CalculatorFAQ from '@/components/calculator/CalculatorFAQ';
import ProductEnquiry from '@/components/products/ProductEnquiry';

export default function MetalWeightCalculatorPage({ scrollTo }) {
  const [searchParams] = useSearchParams();
  const initialMaterialHint =
    searchParams.get('material') || searchParams.get('grade') || 'ss-304';
  const initialShapeHint = searchParams.get('shape') || 'round-bar';

  const [externalMaterialId, setExternalMaterialId] = useState(null);
  const [calculatorKey, setCalculatorKey] = useState(0);
  const [activeShapeHint, setActiveShapeHint] = useState(initialShapeHint);
  const [quotePrefill, setQuotePrefill] = useState({
    material: 'Stainless Steel',
    grade: 'SS 304 (UNS S30400)',
    form: 'Round Bar',
    size: '',
    quantity: '',
    message: '',
  });

  usePageSeo({
    title: 'Metal Weight Calculator — Sheets, Plates, Bars, Pipes & Sections',
    description:
      'Calculate the approximate weight of metal sheets, plates, bars, pipes, tubes and structural sections using material density and dimensions.',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToElement = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (scrollTo) {
        scrollTo(el, { offset: -88 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [scrollTo]
  );

  const handleApplyMaterialFromTable = (matId) => {
    setExternalMaterialId(matId);
    scrollToElement('calculator-widget');
  };

  const handleApplyShapeFromGrid = (shapeId) => {
    setActiveShapeHint(shapeId);
    setCalculatorKey((k) => k + 1);
    scrollToElement('calculator-widget');
  };

  const handleQuotePrefill = (data) => {
    setQuotePrefill(data);
    scrollToElement('product-enquiry');
  };

  return (
    <main className="bg-bg min-h-screen">
      {/* Page Hero + Breadcrumb */}
      <section className="bg-primary text-white pt-28 pb-12 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-white/75">
              <li className="inline-flex items-center">
                <Link to="/" className="inline-flex items-center gap-1 hover:text-white transition-colors py-1">
                  <HiHome size={14} />
                  <span>Home</span>
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <HiChevronRight size={13} className="text-white/50" aria-hidden="true" />
                <Link to="/products" className="hover:text-white transition-colors py-1">
                  Tools
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <HiChevronRight size={13} className="text-white/50" aria-hidden="true" />
                <span className="font-semibold text-white" aria-current="page">
                  Metal Weight Calculator
                </span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-md bg-accent text-white mb-3">
              <FaCalculator size={11} />
              <span>Engineering &amp; Estimation Tool</span>
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              Metal Weight Calculator
            </h1>
            <p className="mt-3 text-white/85 text-sm sm:text-base md:text-lg leading-relaxed">
              Calculate the approximate weight of metal sheets, plates, bars, pipes, tubes and structural sections using material density and dimensions.
            </p>
          </div>
        </div>
      </section>

      {/* Main Interactive Calculator Section */}
      <section id="calculator-widget" className="py-10 sm:py-12 border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <MetalWeightCalculator
            key={calculatorKey}
            initialMaterialHint={initialMaterialHint}
            initialShapeId={activeShapeHint}
            selectedMaterialIdExternal={externalMaterialId}
            onQuotePrefill={handleQuotePrefill}
          />
        </div>
      </section>

      {/* A. How to Calculate Metal Weight */}
      <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-8 max-w-3xl">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
              METHODOLOGY
            </span>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
              How to Calculate Metal Weight
            </h2>
            <p className="text-secondary text-xs sm:text-sm mt-2 leading-relaxed">
              Every cross-section follows the same SI-consistent physical relationship between geometric volume (mm³) and specific density (g/cm³):{' '}
              <strong className="text-primary">Weight (kg) = Volume (mm³) × Density (g/cm³) / 1,000,000</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl border border-gray-200 bg-bg p-6">
              <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center mb-4">
                <FaCubes size={17} />
              </div>
              <h3 className="font-display font-bold text-primary text-base mb-1.5">
                1. Compute Section Volume
              </h3>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                Calculate the exact cross-sectional area in mm² (subtracting inner bore or overlapping corner material on hollow pipes, angles, and channels) and multiply by piece length (mm).
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-bg p-6">
              <div className="w-10 h-10 rounded-lg bg-accent text-white flex items-center justify-center mb-4">
                <FaLayerGroup size={17} />
              </div>
              <h3 className="font-display font-bold text-primary text-base mb-1.5">
                2. Apply Specific Density
              </h3>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                Multiply volume (mm³) by the selected grade&apos;s density (e.g. 7.93 g/cm³ for SS 304, 7.98 g/cm³ for SS 316, 2.70 g/cm³ for Aluminium, 8.49 g/cm³ for Brass) and divide by 1,000,000 for kilograms.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-bg p-6">
              <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center mb-4">
                <FaWeightHanging size={16} />
              </div>
              <h3 className="font-display font-bold text-primary text-base mb-1.5">
                3. Scale by Quantity &amp; Convert
              </h3>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed">
                Multiply single-piece weight by total piece count, and convert SI kilograms cleanly into pounds using 1 kg = 2.2046226218 lbs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B. Supported Shapes */}
      <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-8 max-w-3xl">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
              SUPPORTED PROFILES
            </span>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
              Supported Metal Shapes &amp; Sections
            </h2>
            <p className="text-secondary text-xs sm:text-sm mt-1.5">
              Select any profile below to switch the calculator above to its dedicated geometry inputs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {METAL_SHAPES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleApplyShapeFromGrid(s.id)}
                className="group text-left bg-white rounded-xl border border-gray-200 p-4 hover:border-accent hover:shadow-sm transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-display font-bold text-primary text-sm group-hover:text-accent transition-colors">
                    {s.label}
                  </span>
                  <HiArrowRight
                    size={14}
                    className="text-secondary group-hover:text-accent group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <p className="text-secondary text-xs leading-relaxed">
                  {s.shortDesc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* C. Material Density Reference */}
      <DensityReference onApplyMaterial={handleApplyMaterialFromTable} />

      {/* D. Frequently Asked Questions */}
      <CalculatorFAQ />

      {/* E. Integrated Request a Quote Form */}
      <ProductEnquiry
        preselectedMaterial={quotePrefill.material}
        preselectedGrade={quotePrefill.grade}
        preselectedForm={quotePrefill.form}
        preselectedSize={quotePrefill.size}
        preselectedQuantity={quotePrefill.quantity}
        preselectedMessage={quotePrefill.message}
        heading="Request a Quote for Calculated Material"
        subheading="Review your prefilled metal shape, grade, dimensions, and estimated weight below. Enquiries open cleanly in WhatsApp (+91 94268 77168) for sales confirmation."
      />
    </main>
  );
}
