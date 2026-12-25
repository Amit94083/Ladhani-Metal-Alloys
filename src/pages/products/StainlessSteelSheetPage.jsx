import { useEffect, useCallback } from 'react';
import { stainlessSteelProducts } from '@/data/stainlessSteelProducts';
import { usePageSeo } from '@/utils/seo';
import ProductHero from '@/components/products/ProductHero';
import ProductOverview from '@/components/products/ProductOverview';
import ProductGrades from '@/components/products/ProductGrades';
import ProductAdvantages from '@/components/products/ProductAdvantages';
import ProductSpecificationTable from '@/components/products/ProductSpecificationTable';
import GradeFinishMatrix from '@/components/products/GradeFinishMatrix';
import WeightCalculatorCTA from '@/components/products/WeightCalculatorCTA';
import ProductFinishGuide from '@/components/products/ProductFinishGuide';
import GradeChemistryTable from '@/components/products/GradeChemistryTable';
import GradeMechanicalTable from '@/components/products/GradeMechanicalTable';
import ProductIndustries from '@/components/products/ProductIndustries';
import ValueAddedServices from '@/components/products/ValueAddedServices';
import WhyChooseLadhani from '@/components/products/WhyChooseLadhani';
import PackingDispatch from '@/components/products/PackingDispatch';
import ProductQuoteForm from '@/components/products/ProductQuoteForm';
import ProductFAQ from '@/components/products/ProductFAQ';
import RelatedProductForms from '@/components/products/RelatedProductForms';

export default function StainlessSteelSheetPage({ scrollTo }) {
  const product = stainlessSteelProducts.sheets;

  usePageSeo({
    title: 'Stainless Steel Sheet — Grades, Finishes, Specs & Calculator',
    description:
      'Explore Stainless Steel Sheet in SS 304, SS 316, 200-series, and specialty ASTM grades with 2B, BA, No. 4, No. 8 finishes, technical specifications, weight calculator, and quote enquiry.',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToEnquiry = useCallback(() => {
    const el = document.getElementById('product-enquiry');
    if (!el) return;
    if (scrollTo) {
      scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [scrollTo]);

  return (
    <main className="bg-white min-h-screen">
      {/* PART 3: Industrial Full-Width Hero Banner & Breadcrumb */}
      <ProductHero
        variant="banner"
        breadcrumbs={product.breadcrumbs}
        eyebrow={product.eyebrow}
        title={product.title}
        description={product.heroDescription}
        image={product.heroImage}
        imagePosition={product.imagePosition}
        imageAlt="Stainless Steel Sheet inventory at Ladhani Metal Alloys"
        onQuoteClick={scrollToEnquiry}
      />

      {/* PART 4: Overview */}
      <ProductOverview overview={product.overview} />

      {/* PART 5: Grades Stocked / Available (14 Clickable Grade Cards) */}
      <ProductGrades
        heading="All grades available in Stainless Steel Sheet."
        introText={product.gradesIntro}
        gradeBaseUrl="/products/stainless-steel"
      />

      {/* PART 6: Product Advantages */}
      <ProductAdvantages
        heading="Why Choose Stainless Steel Sheet?"
        advantages={product.advantages}
      />

      {/* PART 7: Technical Specifications */}
      <ProductSpecificationTable
        eyebrow="REFERENCE"
        heading="Technical Specifications"
        specifications={product.specifications}
      />

      {/* PART 8: Grade Availability by Finish */}
      <GradeFinishMatrix
        heading="Grade availability by finish"
        matrix={product.finishMatrix}
      />

      {/* PART 9: Weight Calculator CTA (Preselects Sheet + Stainless Steel) */}
      <WeightCalculatorCTA
        defaultDensityKey="stainless-steel"
        materialName="Stainless Steel"
        presetKey="stainless-steel"
        shapePreset="sheet"
      />

      {/* PART 10: Surface Finish Guide */}
      <ProductFinishGuide
        heading="Surface Finish Guide"
        finishes={product.surfaceFinishes}
      />

      {/* PART 11: Grade Chemistry & Mechanical Properties Data */}
      <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-8 max-w-4xl">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
              GRADE DATA
            </span>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight mb-3">
              Grade chemistry and mechanical properties supplied in stainless steel sheet.
            </h2>
            <p className="text-secondary text-xs sm:text-sm md:text-base leading-relaxed">
              Chemical composition and mechanical properties are properties of the material grade and applicable product specification. They are not different merely because the same grade is supplied in sheet, plate or coil form, although product standards and thickness can affect specified mechanical requirements.
            </p>
          </div>

          <GradeChemistryTable rows={product.chemistryTable} />
          <GradeMechanicalTable rows={product.mechanicalTable} />
        </div>
      </section>

      {/* PART 12: Application Sectors / Industries */}
      <ProductIndustries
        heading="Application Sectors"
        industries={product.industries}
      />

      {/* PART 13: Value-Added Services */}
      <ValueAddedServices
        heading="Cut, finished and processed to your requirements."
        services={product.services}
      />

      {/* PART 14: Why Choose Ladhani Metal Alloys */}
      <WhyChooseLadhani
        heading="Why choose Ladhani Metal Alloys?"
        cards={product.whyChooseLadhani}
      />

      {/* PART 15: Packing & Dispatch */}
      <PackingDispatch packing={product.packing} dispatch={product.dispatch} />

      {/* PART 16: Request a Quote CTA & Specification Form */}
      <ProductQuoteForm
        productName="Stainless Steel Sheet"
        heading="Ready to discuss your Stainless Steel Sheet requirement?"
        onScrollToForm={scrollToEnquiry}
      />

      {/* PART 17: Frequently Asked Questions */}
      <ProductFAQ
        heading="Frequently Asked Questions"
        faqs={product.faqs}
      />

      {/* PART 18: Related Products */}
      <RelatedProductForms
        heading="Explore Other Stainless Steel Product Forms"
        items={product.relatedProducts}
      />
    </main>
  );
}
