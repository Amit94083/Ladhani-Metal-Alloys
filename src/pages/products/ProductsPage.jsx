import { useState, useMemo, useEffect } from 'react';
import { HiArrowRight } from 'react-icons/hi2';
import { FaPhoneAlt } from 'react-icons/fa';
import {
  catalogueCategories,
  catalogueProducts,
} from '@/data/catalogueData';
import { companyInfo } from '@/data/navigation';
import { usePageSeo } from '@/utils/seo';
import ProductBreadcrumb from '@/components/products/ProductBreadcrumb';
import ProductFilter from '@/components/products/ProductFilter';
import ProductSearch from '@/components/products/ProductSearch';
import ProductGrid from '@/components/products/ProductGrid';
import CatalogueCard from '@/components/products/CatalogueCard';
import ProductEnquiry from '@/components/products/ProductEnquiry';

export default function ProductsPage({ scrollTo }) {
  const [metalFilter, setMetalFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnquiryProduct, setSelectedEnquiryProduct] = useState('General Product Enquiry');

  usePageSeo({
    title: 'Our Products | Ferrous & Non-Ferrous Metals Catalogue',
    description:
      'Explore Ladhani Metal Alloys comprehensive catalogue of Ferrous and Non-Ferrous metals including Stainless Steel, Mild Steel, Carbon Steel, Alloy Steel, GP/GI Pipes, Roofing Sheets, Brass, Copper, Aluminium, and Bronze.',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleScrollToEnquiry = (productName = 'General Product Enquiry') => {
    setSelectedEnquiryProduct(productName);
    const el = document.getElementById('product-enquiry');
    if (!el) return;
    if (scrollTo) {
      scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const counts = useMemo(
    () => ({
      All: catalogueCategories.length,
      Ferrous: catalogueCategories.filter((c) => c.metalType === 'Ferrous').length,
      'Non-Ferrous': catalogueCategories.filter((c) => c.metalType === 'Non-Ferrous').length,
    }),
    []
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingCategories = useMemo(() => {
    return catalogueCategories.filter((cat) => {
      if (metalFilter !== 'All' && cat.metalType !== metalFilter) return false;
      if (!normalizedQuery) return true;
      const inCategory =
        cat.name.toLowerCase().includes(normalizedQuery) ||
        cat.shortDesc.toLowerCase().includes(normalizedQuery) ||
        cat.grades.some((g) => g.name.toLowerCase().includes(normalizedQuery));
      const inProducts = cat.products.some(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.shortIntro.toLowerCase().includes(normalizedQuery) ||
          (p.grades || []).some((g) => g.toLowerCase().includes(normalizedQuery))
      );
      return inCategory || inProducts;
    });
  }, [metalFilter, normalizedQuery]);

  const matchingProducts = useMemo(() => {
    if (!normalizedQuery) return [];
    return catalogueProducts.filter((prod) => {
      if (metalFilter !== 'All' && prod.metalType !== metalFilter) return false;
      return (
        prod.name.toLowerCase().includes(normalizedQuery) ||
        prod.categoryName.toLowerCase().includes(normalizedQuery) ||
        prod.shortIntro.toLowerCase().includes(normalizedQuery) ||
        (prod.grades || []).some((g) => g.toLowerCase().includes(normalizedQuery)) ||
        (prod.standard || '').toLowerCase().includes(normalizedQuery)
      );
    });
  }, [metalFilter, normalizedQuery]);

  const ferrousList = useMemo(
    () => matchingCategories.filter((c) => c.metalType === 'Ferrous'),
    [matchingCategories]
  );

  const nonFerrousList = useMemo(
    () => matchingCategories.filter((c) => c.metalType === 'Non-Ferrous'),
    [matchingCategories]
  );

  return (
    <main className="bg-white min-h-screen">
      {/* Header Banner */}
      <section className="bg-bg border-b border-gray-200 pt-24 sm:pt-28 pb-10 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <ProductBreadcrumb items={[{ label: 'Products' }]} />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-accent mb-2">
                Industrial Metal Catalogue
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight border-l-4 border-accent pl-4">
                Our Products
              </h1>
              <p className="mt-4 text-secondary text-sm sm:text-base md:text-lg leading-relaxed">
                Explore our comprehensive range of ferrous and non-ferrous metals, supplied to meet diverse industrial requirements.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => handleScrollToEnquiry('General Product Enquiry')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <HiArrowRight size={16} />
              </button>
              <a
                href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-gray-50 text-primary border border-gray-300 font-semibold text-sm transition-colors"
              >
                <FaPhoneAlt className="text-accent" size={13} />
                <span>{companyInfo.phone}</span>
              </a>
            </div>
          </div>

          {/* Filters & Search Toolbar */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <ProductFilter activeType={metalFilter} onChange={setMetalFilter} counts={counts} />
            <div className="w-full md:max-w-sm">
              <ProductSearch
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search products, grades, forms..."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalogue Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 space-y-14">
        {matchingCategories.length === 0 && matchingProducts.length === 0 ? (
          <div className="bg-bg rounded-xl border border-gray-200 p-10 text-center max-w-lg mx-auto">
            <h2 className="font-display font-bold text-primary text-lg mb-2">
              No matching metal products found
            </h2>
            <p className="text-secondary text-sm mb-5">
              Need a custom grade or unlisted material? Share your specifications and we can arrange sourcing on order.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setMetalFilter('All');
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-light transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Search Product Matches */}
            {normalizedQuery && matchingProducts.length > 0 && (
              <section aria-labelledby="matching-forms-heading">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6 pb-3 border-b border-gray-200">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-accent">
                      Direct Product Matches
                    </span>
                    <h2
                      id="matching-forms-heading"
                      className="font-display font-bold text-primary text-2xl sm:text-3xl mt-0.5"
                    >
                      Matching Product Forms ({matchingProducts.length})
                    </h2>
                  </div>
                </div>

                <ProductGrid columns={4}>
                  {matchingProducts.map((prod) => (
                    <CatalogueCard
                      key={`${prod.categorySlug}-${prod.slug}`}
                      to={`/products/${prod.categorySlug}/${prod.slug}`}
                      image={prod.image}
                      title={prod.name}
                      description={prod.shortIntro}
                      badgeLabel={`${prod.categoryName} • ${prod.metalType}`}
                      badgeTone={prod.metalType === 'Non-Ferrous' ? 'non-ferrous' : 'ferrous'}
                      metaLine={prod.grades?.length ? `Grades: ${prod.grades.join(', ')}` : undefined}
                      ctaLabel="View Specifications"
                    />
                  ))}
                </ProductGrid>
              </section>
            )}

            {/* A. FERROUS METALS */}
            {ferrousList.length > 0 && (
              <section aria-labelledby="ferrous-heading">
                <div className="flex flex-wrap items-end justify-between gap-3 mb-6 pb-3 border-b border-gray-200">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-accent">
                      Section A
                    </span>
                    <h2
                      id="ferrous-heading"
                      className="font-display font-bold text-primary text-2xl sm:text-3xl mt-0.5"
                    >
                      Ferrous Metals
                    </h2>
                  </div>
                  <p className="text-secondary text-xs sm:text-sm max-w-xl">
                    Iron-based structural, stainless, alloy, galvanized, and roofing steels stocked in heavy quantities.
                  </p>
                </div>

                <ProductGrid columns={ferrousList.length === 3 ? 3 : 4}>
                  {ferrousList.map((cat) => (
                    <CatalogueCard
                      key={cat.slug}
                      to={`/products/${cat.slug}`}
                      image={cat.heroImage}
                      title={cat.name}
                      description={cat.shortDesc}
                      badgeLabel="Ferrous Metal"
                      badgeTone="ferrous"
                      metaLine={`${cat.products.length} product forms • View grades & specs`}
                      ctaLabel="View Details"
                    />
                  ))}
                </ProductGrid>
              </section>
            )}

            {/* B. NON-FERROUS METALS */}
            {nonFerrousList.length > 0 && (
              <section aria-labelledby="non-ferrous-heading">
                <div className="flex flex-wrap items-end justify-between gap-3 mb-6 pb-3 border-b border-gray-200">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-accent">
                      Section B
                    </span>
                    <h2
                      id="non-ferrous-heading"
                      className="font-display font-bold text-primary text-2xl sm:text-3xl mt-0.5"
                    >
                      Non-Ferrous Metals
                    </h2>
                  </div>
                  <p className="text-secondary text-xs sm:text-sm max-w-xl">
                    Conductive, corrosion-resistant brass, copper, aluminium, bronze, and custom-sourced specialty alloys.
                  </p>
                </div>

                <ProductGrid columns={nonFerrousList.length <= 3 ? 3 : 4}>
                  {nonFerrousList.map((cat) => (
                    <CatalogueCard
                      key={cat.slug}
                      to={`/products/${cat.slug}`}
                      image={cat.heroImage}
                      title={cat.name}
                      description={cat.shortDesc}
                      badgeLabel="Non-Ferrous Metal"
                      badgeTone="non-ferrous"
                      metaLine={`${cat.products.length} product forms • View grades & specs`}
                      ctaLabel="View Details"
                    />
                  ))}
                </ProductGrid>
              </section>
            )}
          </>
        )}
      </div>

      <ProductEnquiry
        preselectedProduct={selectedEnquiryProduct}
        heading="Need Pricing or Custom Sourcing?"
        subheading="Tell us your metal type, grade, thickness, or dimension requirements for a prompt quotation."
      />
    </main>
  );
}
