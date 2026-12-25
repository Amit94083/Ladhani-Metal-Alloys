import ProductDetailPage from './ProductDetailPage';

// Semantic ProductFormDetailPage wrapper reusing the full ProductDetailPage
// so both /products/:categorySlug/:productSlug forms and specialized Stainless Steel forms share one architecture.
export default function ProductFormDetailPage({
  scrollTo,
  overrideCategorySlug,
  overrideProductSlug,
}) {
  return (
    <ProductDetailPage
      scrollTo={scrollTo}
      overrideCategorySlug={overrideCategorySlug}
      overrideProductSlug={overrideProductSlug}
    />
  );
}
