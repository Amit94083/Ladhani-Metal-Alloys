import { useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi2';
import { resolveStainlessProductBySlug } from '@/data/stainlessSteelProducts';
import { usePageSeo } from '@/utils/seo';
import ProductHero from '@/components/products/ProductHero';
import ProductOverview from '@/components/products/ProductOverview';
import ProductGrades from '@/components/products/ProductGrades';
import ProductAdvantages from '@/components/products/ProductAdvantages';
import ProductSpecificationTable from '@/components/products/ProductSpecificationTable';
import ProductReferenceSection from '@/components/products/ProductReferenceSection';
import GradeChemistryTable from '@/components/products/GradeChemistryTable';
import GradeMechanicalTable from '@/components/products/GradeMechanicalTable';
import WeightCalculatorCTA from '@/components/products/WeightCalculatorCTA';
import ProductIndustries from '@/components/products/ProductIndustries';
import WhyChooseLadhani from '@/components/products/WhyChooseLadhani';
import ProductQuoteForm from '@/components/products/ProductQuoteForm';
import ProductFAQ from '@/components/products/ProductFAQ';
import RelatedProductForms from '@/components/products/RelatedProductForms';

export default function StainlessSteelProductPage({ productSlug, scrollTo }) {
  const product = resolveStainlessProductBySlug(productSlug);

  usePageSeo({
    title: product ? product.seoTitle : 'Stainless Steel Product Not Found',
    description: product
      ? product.seoDescription
      : 'Explore Stainless Steel products at Ladhani Metal Alloys.',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [productSlug]);

  const scrollToEnquiry = useCallback(() => {
    const el = document.getElementById('product-enquiry');
    if (!el) return;
    if (scrollTo) {
      scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [scrollTo]);

  if (!product) {
    return (
      <main className="min-h-screen bg-bg pt-32 pb-20 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-xl border border-gray-200 p-8 text-center">
          <h1 className="font-display font-bold text-primary text-2xl mb-2">
            Stainless Steel Product Not Found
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

  const hasChemistryOrMech =
    (product.chemistryTable && product.chemistryTable.length > 0) ||
    (product.mechanicalTable && product.mechanicalTable.length > 0);

  return (
    <main className="bg-white min-h-screen">
      {/* 1. Full-Width Hero Banner & Breadcrumbs */}
      <ProductHero
        variant="banner"
        breadcrumbs={product.breadcrumbs}
        eyebrow={product.eyebrow}
        title={product.title}
        description={product.heroDescription}
        image={product.heroImage}
        imagePosition={product.imagePosition}
        imageAlt={`${product.title} supplied by Ladhani Metal Alloys`}
        onQuoteClick={scrollToEnquiry}
      />

      {/* 2. Product Overview */}
      <ProductOverview overview={product.overview} />

      {/* 3. Applicable Stainless Steel Grades */}
      {product.relevantGradeSlugs && product.relevantGradeSlugs.length > 0 && (
        <ProductGrades
          heading={`Applicable stainless steel grades for ${product.shortName}`}
          introText={product.gradesIntro}
          gradeSlugs={product.relevantGradeSlugs}
          gradeBaseUrl="/products/stainless-steel"
        />
      )}

      {/* 4. Product Advantages */}
      <ProductAdvantages
        heading={`Why Choose ${product.title}?`}
        advantages={product.advantages}
      />

      {/* 5. Technical Specifications */}
      <ProductSpecificationTable
        eyebrow="SPECIFICATIONS"
        heading={`${product.shortName} Technical Specifications`}
        specifications={product.specifications}
      />

      {/* 6. Product-Specific Reference Table or Engineering Considerations */}
      <ProductReferenceSection referenceSection={product.referenceSection} />

      {/* 7. Chemical Composition & Mechanical Properties (when applicable) */}
      {hasChemistryOrMech && (
        <section className="py-14 sm:py-16 bg-bg border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="mb-8 max-w-4xl">
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
                GRADE DATA
              </span>
              <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight mb-3">
                Grade chemistry and mechanical reference for {product.shortName}.
              </h2>
              <p className="text-secondary text-xs sm:text-sm md:text-base leading-relaxed">
                Values reflect applicable ASTM product standards for the relevant stainless grades. Actual heat-specific test results appear on originating Mill Test Certificates (MTC).
              </p>
            </div>

            <GradeChemistryTable rows={product.chemistryTable} />
            <GradeMechanicalTable rows={product.mechanicalTable} />
          </div>
        </section>
      )}

      {/* 8. Weight Calculator Integration (only where physically meaningful) */}
      {product.calculator && (
        <WeightCalculatorCTA
          defaultDensityKey="stainless-steel"
          materialName={product.calculator.materialName}
          presetKey={product.calculator.presetKey}
          shapePreset={product.calculator.shapePreset}
        />
      )}

      {/* 9. Industrial Applications */}
      <ProductIndustries
        heading={`${product.shortName} Industrial Applications`}
        industries={product.industries}
      />

      {/* 10. Why Choose Ladhani Metal Alloys */}
      <WhyChooseLadhani
        heading="Why choose Ladhani Metal Alloys?"
        cards={product.whyChooseLadhani}
      />

      {/* 11. Request a Quote Form (Prefilled & Adapted to Product) */}
      <ProductQuoteForm
        productName={product.title}
        heading={`Ready to discuss your ${product.title} requirement?`}
        relevantGradeSlugs={product.relevantGradeSlugs}
        extraFields={product.quoteConfig?.extraFields}
        isSheetForm={false}
        onScrollToForm={scrollToEnquiry}
      />

      {/* 12. Back to Stainless Steel Navigation Strip */}
      <section className="py-10 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="rounded-xl border border-gray-200 bg-bg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-1">
                STAINLESS STEEL RANGE
              </span>
              <h2 className="font-display font-bold text-primary text-lg sm:text-xl">
                Back to Stainless Steel Catalogue
              </h2>
              <p className="text-secondary text-xs sm:text-sm mt-0.5">
                Explore all 14 stainless steel product forms, grades, and technical specifications.
              </p>
            </div>
            <Link
              to="/products/stainless-steel"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-accent text-white font-semibold text-sm transition-colors flex-shrink-0"
            >
              <HiArrowLeft size={15} />
              <span>View Stainless Steel Page</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 13. Product-Specific FAQs */}
      <ProductFAQ
        heading={`${product.shortName} Frequently Asked Questions`}
        faqs={product.faqs}
      />

      {/* 14. Related Stainless Steel Products */}
      <RelatedProductForms
        heading="Explore Other Stainless Steel Products"
        items={product.relatedProducts}
      />
    </main>
  );
}
