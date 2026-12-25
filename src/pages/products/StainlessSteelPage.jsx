import { useState, useCallback, useEffect } from 'react';
import {
  stainlessSteelHero,
  stainlessSteelOverview,
  stainlessSteelGrades,
  stainlessSteelProductForms,
  stainlessSteelSpecRows,
  stainlessSteelIndustries,
  stainlessSteelQualityCards,
  stainlessSteelRelatedGrades,
  stainlessSteelFaqs,
} from '@/data/stainlessSteel';
import { usePageSeo } from '@/utils/seo';
import MaterialHero from '@/components/products/MaterialHero';
import MaterialOverview from '@/components/products/MaterialOverview';
import MaterialGrades from '@/components/products/MaterialGrades';
import ProductForms from '@/components/products/ProductForms';
import MaterialSpecifications from '@/components/products/MaterialSpecifications';
import WeightCalculatorCTA from '@/components/products/WeightCalculatorCTA';
import IndustriesGrid from '@/components/products/IndustriesGrid';
import CertifiedQuality from '@/components/products/CertifiedQuality';
import RelatedGrades from '@/components/products/RelatedGrades';
import RequestQuoteCTA from '@/components/products/RequestQuoteCTA';
import MaterialFAQ from '@/components/products/MaterialFAQ';

export default function StainlessSteelPage({ scrollTo }) {
  const [prefilledForm, setPrefilledForm] = useState('');

  usePageSeo({
    title: 'Stainless Steel — Grades, Sheets, Plates, Bars, Pipes & Specs',
    description:
      'Explore Stainless Steel sheets, plates, coils, bars, pipes, tubes, and fittings in SS 304, SS 316, and custom-sourced industrial grades at Ladhani Metal Alloys.',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToQuoteForm = useCallback(
    (formName = '') => {
      if (formName) setPrefilledForm(formName);
      const el = document.getElementById('product-enquiry');
      if (!el) return;
      if (scrollTo) {
        scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [scrollTo]
  );

  return (
    <main className="bg-white min-h-screen">
      {/* SECTION 2: HERO BANNER */}
      <MaterialHero
        material={stainlessSteelHero}
        breadcrumbs={[{ label: 'Stainless Steel' }]}
        onRequestQuote={() => scrollToQuoteForm()}
      />

      {/* SECTION 3: OVERVIEW */}
      <MaterialOverview overview={stainlessSteelOverview} />

      {/* SECTION 4: AVAILABLE GRADES (14 Reference Grades + Confirmation Status) */}
      <MaterialGrades
        material={{ name: 'Stainless Steel' }}
        grades={stainlessSteelGrades}
        gradeBaseUrl="/products/stainless-steel"
        introText="Click any stainless steel grade below to view UNS designation, standard reference chemistry, mechanical properties, and enquiry details. SS 304 and SS 316 are confirmed core stock; specialty grades are arranged on order subject to availability."
      />

      {/* SECTION 5: PRODUCT FORMS (14 Individual Cards in Dark Navy Band) */}
      <ProductForms
        material={{ name: 'Stainless Steel', slug: 'stainless-steel' }}
        forms={stainlessSteelProductForms}
        heading="Our Stainless Steel Range"
        description="Explore our stainless steel product range across mainstream forms, grades and industrial applications."
        onEnquireForm={(form) => scrollToQuoteForm(form.name)}
      />

      {/* SECTION 6: SPECIFICATIONS TABLE */}
      <MaterialSpecifications
        material={{ name: 'Stainless Steel', slug: 'stainless-steel' }}
        specRows={stainlessSteelSpecRows}
        description="Standards, sizes, thickness and finish we routinely supply across every product form."
        note="Note: Other sizes, thickness & custom dimensions available on request."
      />

      {/* SECTION 7: WEIGHT CALCULATOR */}
      <WeightCalculatorCTA
        defaultDensityKey="stainless-steel"
        materialName="Stainless Steel"
      />

      {/* SECTION 8: INDUSTRIES */}
      <IndustriesGrid
        material={{ name: 'Stainless Steel' }}
        industries={stainlessSteelIndustries}
      />

      {/* SECTION 9: CERTIFIED QUALITY */}
      <CertifiedQuality
        materialName="Stainless Steel"
        heading="Every dispatch is traceable, tested and certified."
        cards={stainlessSteelQualityCards}
      />

      {/* SECTION 10: RELATED GRADES */}
      <RelatedGrades
        eyebrow="RELATED GRADES"
        title="Other grades you may also need."
        items={stainlessSteelRelatedGrades}
      />

      {/* SECTION 11: REQUEST A QUOTE */}
      <RequestQuoteCTA
        materialName="Stainless Steel"
        selectedMaterial="Stainless Steel"
        selectedForm={prefilledForm}
        onScrollToForm={() => scrollToQuoteForm()}
      />

      {/* SECTION 12: FAQ */}
      <section className="pt-14 pb-20 sm:pt-16 sm:pb-24 bg-white">
        <MaterialFAQ
          material={{ slug: 'stainless-steel', faqs: stainlessSteelFaqs }}
        />
      </section>
    </main>
  );
}
