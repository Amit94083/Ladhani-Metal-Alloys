import ProductFormCard from './ProductFormCard';

export default function ProductForms({
  material,
  forms = null,
  heading = null,
  description = null,
  onEnquireForm = null,
}) {
  const list = forms || material?.products || [];
  const matName = material?.name || 'Stainless Steel';
  const sectionHeading = heading || `Our ${matName} Range`;
  const sectionDesc =
    description ||
    material?.formsIntro ||
    `Explore our ${matName.toLowerCase()} product range across mainstream forms, grades and industrial applications.`;

  return (
    <section className="py-14 sm:py-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded bg-accent text-white mb-3">
            PRODUCT FORMS
          </span>
          <h2 className="font-display font-bold text-white text-2xl sm:text-3xl lg:text-4xl tracking-tight">
            {sectionHeading}
          </h2>
          <p className="text-white/80 text-sm sm:text-base mt-2 leading-relaxed">
            {sectionDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {list.map((prod) => (
            <ProductFormCard
              key={prod.id || prod.slug || prod.name}
              categorySlug={material?.slug || 'stainless-steel'}
              product={prod}
              onEnquireForm={onEnquireForm}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
