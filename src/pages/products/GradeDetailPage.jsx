import { useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi2';
import { FaPhoneAlt } from 'react-icons/fa';
import { getStainlessGradeBySlug } from '@/data/stainlessSteelGrades';
import { companyInfo } from '@/data/navigation';
import { usePageSeo } from '@/utils/seo';
import GradeHero from '@/components/products/GradeHero';
import GradeOverview from '@/components/products/GradeOverview';
import GradeStockProfile from '@/components/products/GradeStockProfile';
import ChemicalComposition from '@/components/products/ChemicalComposition';
import MechanicalProperties from '@/components/products/MechanicalProperties';
import GradeStandards from '@/components/products/GradeStandards';
import WeightCalculatorCTA from '@/components/products/WeightCalculatorCTA';
import GradeApplications from '@/components/products/GradeApplications';
import GradeQuoteForm from '@/components/products/GradeQuoteForm';
import OtherGrades from '@/components/products/OtherGrades';
import GradeQuality from '@/components/products/GradeQuality';
import RelatedAlloys from '@/components/products/RelatedAlloys';
import GradeIndustries from '@/components/products/GradeIndustries';

export default function GradeDetailPage({ gradeSlug, scrollTo }) {
  const grade = getStainlessGradeBySlug(gradeSlug);

  usePageSeo({
    title: grade
      ? `${grade.name} (${grade.uns}) — Chemical Composition, Mechanical Properties & Specs`
      : 'Stainless Steel Grade Not Found',
    description: grade
      ? `${grade.summary} View ASTM standards, chemical composition, mechanical properties, available forms, and request a quote from Ladhani Metal Alloys.`
      : 'Explore Stainless Steel grades at Ladhani Metal Alloys.',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [gradeSlug]);

  const scrollToEnquiry = useCallback(() => {
    const el = document.getElementById('product-enquiry');
    if (!el) return;
    if (scrollTo) {
      scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [scrollTo]);

  if (!grade) {
    return (
      <main className="min-h-screen bg-bg pt-32 pb-20 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-xl border border-gray-200 p-8 text-center">
          <h1 className="font-display font-bold text-primary text-2xl mb-2">
            Stainless Steel Grade Not Found
          </h1>
          <Link
            to="/products/stainless-steel"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors mt-4"
          >
            Back to Stainless Steel
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white min-h-screen">
      {/* 2 & 3. Breadcrumb Navigation + Grade Hero Banner */}
      <GradeHero grade={grade} onRequestQuote={scrollToEnquiry} />

      {/* 4. Overview */}
      <GradeOverview grade={grade} />

      {/* 5. Supply / Stock Profile (Available Forms & Size Range) */}
      <GradeStockProfile grade={grade} />

      {/* 6. Chemical Composition */}
      <ChemicalComposition grade={grade} />

      {/* 7. Mechanical Properties */}
      <MechanicalProperties grade={grade} />

      {/* 8. Standards and International Equivalents */}
      <GradeStandards grade={grade} />

      {/* 9. Weight Calculator */}
      <WeightCalculatorCTA
        defaultDensityKey="stainless-steel"
        materialName={grade.name}
        presetKey={grade.slug}
      />

      {/* 10. Applications */}
      <GradeApplications grade={grade} />

      {/* 11. Grade-Specific Request a Quote */}
      <GradeQuoteForm grade={grade} />

      {/* 12. Back to Stainless Steel */}
      <section className="py-10 sm:py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="rounded-xl border border-gray-200 bg-bg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-1.5">
                STAINLESS STEEL RANGE
              </span>
              <h2 className="font-display font-bold text-primary text-xl sm:text-2xl tracking-tight">
                Back to Stainless Steel
              </h2>
              <p className="text-secondary text-xs sm:text-sm mt-1 leading-relaxed">
                See the full range of stainless steel forms, grades and specifications.
              </p>
            </div>

            <Link
              to="/products/stainless-steel"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-accent text-white font-semibold text-sm transition-colors flex-shrink-0"
            >
              <HiArrowLeft size={15} />
              <span>View Stainless Steel Catalogue</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 13. Other Stainless Steel Grades (14 grades, current excluded) */}
      <OtherGrades currentSlug={grade.slug} />

      {/* 14. Certified Quality */}
      <GradeQuality grade={grade} />

      {/* 15. Related Grades */}
      <RelatedAlloys />

      {/* 16. Industries */}
      <GradeIndustries grade={grade} onEnquireIndustry={scrollToEnquiry} />

      {/* 17. Next Step CTA */}
      <section className="py-14 sm:py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded bg-accent text-white mb-3">
                NEXT STEP
              </span>
              <h2 className="font-display font-bold text-white text-2xl sm:text-3xl lg:text-4xl tracking-tight">
                Ready to discuss your requirement?
              </h2>
              <p className="text-white/80 text-sm sm:text-base mt-3 leading-relaxed">
                Share your grade, product form, dimensions and quantity with our team.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <HiArrowRight size={16} />
              </button>

              <a
                href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm transition-colors"
              >
                <FaPhoneAlt className="text-white" size={13} />
                <span>{companyInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
