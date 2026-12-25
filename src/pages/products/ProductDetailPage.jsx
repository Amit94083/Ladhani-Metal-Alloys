import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { HiChevronDown } from 'react-icons/hi2';
import { FaCheckCircle, FaCertificate } from 'react-icons/fa';
import { getProductBySlugs, industryMeta } from '@/data/products';
import { usePageSeo } from '@/utils/seo';
import ProductHero from '@/components/products/ProductHero';
import SpecificationTable from '@/components/products/SpecificationTable';
import RelatedProducts from '@/components/products/RelatedProducts';
import ProductEnquiry from '@/components/products/ProductEnquiry';

export default function ProductDetailPage({ scrollTo, overrideCategorySlug, overrideProductSlug }) {
  const params = useParams();
  const categorySlug = overrideCategorySlug || params.categorySlug;
  const productSlug = overrideProductSlug || params.productSlug;
  const result = getProductBySlugs(categorySlug, productSlug);
  const [openFaq, setOpenFaq] = useState(0);

  usePageSeo({
    title: result ? `${result.product.name} — ${result.category.name}` : 'Product Not Found',
    description: result
      ? `${result.product.shortIntro} Available from Ladhani Metal Alloys, Bilimora.`
      : 'Browse industrial ferrous and non-ferrous metals at Ladhani Metal Alloys.',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setOpenFaq(0);
  }, [categorySlug, productSlug]);

  const handleQuoteScroll = () => {
    const el = document.getElementById('product-enquiry');
    if (!el) return;
    if (scrollTo) {
      scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!result) {
    return (
      <main className="min-h-screen bg-bg pt-32 pb-20 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-xl border border-gray-200 p-8 text-center">
          <h1 className="font-display font-bold text-primary text-2xl mb-2">
            Product Not Found
          </h1>
          <p className="text-secondary text-sm mb-6">
            The requested product detail page could not be found. Browse our complete catalogue below.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors"
          >
            Back to Our Products
          </Link>
        </div>
      </main>
    );
  }

  const { category, product } = result;

  const siblingProducts = category.products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4)
    .map((p) => ({
      ...p,
      categorySlug: category.slug,
      categoryName: category.name,
    }));

  const enquiryLabel = `${category.name} — ${product.name}`;

  return (
    <main className="bg-white min-h-screen">
      {/* 1. Breadcrumb + 2. Product Title & Hero Image + 3. Short Introduction */}
      <ProductHero
        breadcrumbs={[
          { label: 'Products', to: '/products' },
          { label: category.name, to: `/products/${category.slug}` },
          { label: product.name },
        ]}
        eyebrow={`${category.metalType} • ${category.name}`}
        title={product.name}
        description={product.shortIntro}
        image={product.image}
        imageAlt={product.name}
        highlights={[
          product.formLabel,
          ...(product.grades || []).slice(0, 2),
          'ISO 9001:2015 Certified',
        ]}
        onQuoteClick={handleQuoteScroll}
      />

      {/* 4. Product Overview & 5. Available Grades */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Overview */}
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Product Overview
              </span>
              <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl mt-1 mb-4">
                About {product.name}
              </h2>
              <p className="text-secondary text-sm sm:text-base leading-relaxed mb-5">
                {product.overview}
              </p>
              <div className="bg-bg rounded-xl border border-gray-200 p-4 flex items-start gap-3">
                <FaCertificate className="text-accent mt-0.5 flex-shrink-0" size={16} />
                <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                  Supplied by Ladhani Metal Alloys (ISO 9001:2015 Certified Stockist &amp; Supplier). Mill Test Certificates (MTC) are provided where available for traceable lots. Special sizes, cut lengths, and alternate grades not shown in standard stock can be arranged on request, subject to availability.
                </p>
              </div>
            </div>

            {/* Available Grades */}
            <div className="lg:col-span-5">
              <div className="bg-bg rounded-xl border border-gray-200 p-5 sm:p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-accent">
                  Available Grades
                </span>
                <h3 className="font-display font-bold text-primary text-lg sm:text-xl mt-1 mb-4">
                  Supplied Grades &amp; Standards
                </h3>
                <div className="space-y-2.5">
                  {(product.grades || ['Contact us for specifications']).map((gradeName) => (
                    <div
                      key={gradeName}
                      className="flex items-center justify-between gap-2 bg-white rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm font-semibold text-primary"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FaCheckCircle className="text-accent flex-shrink-0" size={12} />
                        <span>{gradeName}</span>
                      </span>
                      <span className="text-[11px] font-medium text-secondary">
                        {category.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Technical Specifications */}
      <section className="py-12 sm:py-16 bg-bg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-7">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Technical Specifications
            </span>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl mt-1">
              {product.name} Specification Sheet
            </h2>
            <p className="text-xs sm:text-sm text-secondary mt-1.5 max-w-3xl">
              Product-specific engineering parameters and applicable reference standards. Specifications are indicative; exact availability and dimensions are confirmed at enquiry.
            </p>
          </div>

          {Array.isArray(product.specSheet) && product.specSheet.length > 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[520px]">
                  <thead>
                    <tr className="bg-primary text-white text-xs uppercase tracking-wider border-b-2 border-accent">
                      <th className="py-3.5 px-4 sm:px-5 font-semibold w-1/3 sm:w-64">
                        Parameter
                      </th>
                      <th className="py-3.5 px-4 sm:px-5 font-semibold">
                        Specification / Standard Reference
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                    {product.specSheet.map((row, idx) => (
                      <tr
                        key={row.param}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-bg/70'}
                      >
                        <td className="py-3.5 px-4 sm:px-5 font-semibold text-primary whitespace-nowrap">
                          {row.param}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 text-secondary leading-relaxed">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <SpecificationTable rows={[product]} />
          )}

          {/* 7. Sizes & Dimensions + 8. Surface Finishes */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
              <h3 className="font-display font-bold text-primary text-lg mb-3">
                Available Sizes &amp; Dimensions
              </h3>
              <ul className="space-y-2.5">
                {(product.dimensions || ['Contact us for specifications']).map((dim, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary leading-relaxed">
                    <FaCheckCircle className="text-accent mt-1 flex-shrink-0" size={12} />
                    <span>{dim}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
              <h3 className="font-display font-bold text-primary text-lg mb-3">
                Surface Finishes &amp; Condition
              </h3>
              <ul className="space-y-2.5">
                {(product.finishes || ['Contact us for specifications']).map((fin, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary leading-relaxed">
                    <FaCheckCircle className="text-accent mt-1 flex-shrink-0" size={12} />
                    <span>{fin}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Industrial Applications */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-7">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              End-Use Sectors
            </span>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl mt-1">
              Industrial Applications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(product.applications || category.industries).map((appKey) => {
              const ind = industryMeta[appKey];
              if (!ind) return null;
              return (
                <div
                  key={appKey}
                  className="bg-bg rounded-xl border border-gray-200 p-5 flex items-start gap-3.5"
                >
                  <span
                    className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-lg flex-shrink-0"
                    aria-hidden="true"
                  >
                    {ind.icon}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-primary text-sm sm:text-base">
                      {ind.label}
                    </h3>
                    <p className="text-secondary text-xs sm:text-sm mt-1 leading-relaxed">
                      {ind.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      {product.faqs && product.faqs.length > 0 && (
        <section className="py-12 sm:py-16 bg-bg border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="mb-7">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Product FAQs
              </span>
              <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {product.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-semibold text-primary text-sm sm:text-base cursor-pointer hover:text-accent transition-colors"
                    >
                      <span>{faq.q}</span>
                      <HiChevronDown
                        size={18}
                        className={`flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-accent' : 'text-gray-400'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-secondary text-xs sm:text-sm leading-relaxed border-t border-gray-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 10. Related Products */}
      <RelatedProducts
        title={`More ${category.name} Products`}
        subtitle={`Explore other forms supplied under ${category.name} by Ladhani Metal Alloys.`}
        items={siblingProducts}
        mode="product"
      />

      {/* 12. Request a Quote CTA */}
      <ProductEnquiry
        preselectedProduct={enquiryLabel}
        heading={`Request a Quote for ${product.name}`}
        subheading={`Enquiring for ${enquiryLabel}? Share required dimensions, grade, and quantity to get pricing via WhatsApp.`}
      />
    </main>
  );
}
