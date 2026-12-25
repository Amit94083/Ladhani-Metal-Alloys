import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';
import CatalogueCard from './CatalogueCard';
import ProductGrid from './ProductGrid';

export default function RelatedProducts({
  title = 'Other products you may also need.',
  subtitle,
  eyebrow = 'RELATED GRADES',
  items = [],
  mode = 'pills', // 'pills' | 'category' | 'product'
}) {
  if (!items.length) return null;

  if (mode === 'pills') {
    return (
      <section className="py-12 sm:py-14 bg-bg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-6">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
              {eyebrow}
            </span>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight">
              {title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {items.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="group max-w-full min-h-[44px] inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-white border border-gray-200 hover:border-accent hover:bg-accent text-primary hover:text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-xs"
              >
                <span className="min-w-0">{item.name}</span>
                <HiArrowRight size={14} className="text-accent group-hover:text-white transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-1.5">
            {eyebrow}
          </span>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl">
            {title}
          </h2>
          {subtitle && (
            <p className="text-secondary text-sm sm:text-base mt-1.5 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        <ProductGrid columns={items.length <= 3 ? 3 : 4}>
          {items.map((item) =>
            mode === 'category' ? (
              <CatalogueCard
                key={item.slug}
                to={`/products/${item.slug}`}
                image={item.heroImage}
                title={item.name}
                description={item.shortDesc}
                badgeLabel={item.metalType === 'Non-Ferrous' ? 'Non-Ferrous Metal' : 'Ferrous Metal'}
                badgeTone={item.metalType === 'Non-Ferrous' ? 'non-ferrous' : 'ferrous'}
                metaLine={`${item.products?.length || 0} product forms`}
                ctaLabel="Explore Category"
              />
            ) : (
              <CatalogueCard
                key={`${item.categorySlug}-${item.slug}`}
                to={`/products/${item.categorySlug}/${item.slug}`}
                image={item.image}
                title={item.name}
                description={item.shortIntro}
                badgeLabel={item.formLabel}
                badgeTone="form"
                metaLine={item.grades?.length ? `Grades: ${item.grades.join(', ')}` : undefined}
                ctaLabel="View Specifications"
              />
            )
          )}
        </ProductGrid>
      </div>
    </section>
  );
}
