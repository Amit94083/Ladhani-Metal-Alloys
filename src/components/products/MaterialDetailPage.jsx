import { useState, useEffect, useCallback } from 'react';
import MaterialHero from './MaterialHero';
import MaterialOverview from './MaterialOverview';
import MaterialGrades from './MaterialGrades';
import ProductForms from './ProductForms';
import MaterialSpecifications from './MaterialSpecifications';
import WeightCalculatorCTA from './WeightCalculatorCTA';
import IndustriesGrid from './IndustriesGrid';
import CertifiedQuality from './CertifiedQuality';
import RelatedProducts from './RelatedProducts';
import RequestQuoteCTA from './RequestQuoteCTA';
import MaterialFAQ from './MaterialFAQ';

export default function MaterialDetailPage({ material, scrollTo }) {
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [quoteProduct, setQuoteProduct] = useState(material.name);

  useEffect(() => {
    setSelectedGrade(null);
    setQuoteProduct(material.name);
  }, [material.slug, material.name]);

  const scrollToEnquiryForm = useCallback(
    (productLabel) => {
      if (productLabel) {
        setQuoteProduct(productLabel);
      }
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

  const handleSelectGrade = useCallback(
    (grade) => {
      setSelectedGrade(grade.name);
      scrollToEnquiryForm(`${material.name} — ${grade.name}`);
    },
    [material.name, scrollToEnquiryForm]
  );

  return (
    <main className="bg-white min-h-screen">
      {/* SECTION 2: Material Hero Banner */}
      <MaterialHero
        material={material}
        onRequestQuote={() => scrollToEnquiryForm(quoteProduct)}
      />

      {/* SECTION 3: Material Overview */}
      <MaterialOverview material={material} />

      {/* SECTION 4: Available Grades */}
      <MaterialGrades
        material={material}
        selectedGrade={selectedGrade}
        onSelectGrade={handleSelectGrade}
      />

      {/* SECTION 5: Product Forms (Dark Navy Section) */}
      <ProductForms material={material} />

      {/* SECTION 6: Technical Specifications */}
      <MaterialSpecifications material={material} />

      {/* SECTION 7: Weight Calculator Strip + Link to Full Calculator */}
      <WeightCalculatorCTA
        defaultDensityKey={material.defaultDensityKey}
        materialName={material.name}
        presetKey={selectedGrade || material.defaultDensityKey || material.slug}
      />

      {/* SECTION 8: Industries */}
      <IndustriesGrid material={material} />

      {/* SECTION 9: Certified Quality */}
      <CertifiedQuality materialName={material.name} />

      {/* SECTION 10: Related Products / Grades */}
      <RelatedProducts
        mode="pills"
        eyebrow="RELATED GRADES"
        title="Other products you may also need."
        items={material.relatedCategoriesData}
      />

      {/* SECTION 11: Request a Quote CTA + Pre-filled Form */}
      <RequestQuoteCTA
        selectedProduct={quoteProduct}
        materialName={material.name}
        onScrollToForm={() => scrollToEnquiryForm(quoteProduct)}
      />

      {/* SECTION 12: FAQ */}
      <MaterialFAQ material={material} />
    </main>
  );
}
