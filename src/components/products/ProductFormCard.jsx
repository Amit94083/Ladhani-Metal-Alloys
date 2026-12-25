import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';

export default function ProductFormCard({ categorySlug, product, onEnquireForm }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  const destination = product.to ?? (product.slug && categorySlug ? `/products/${categorySlug}/${product.slug}` : null);
  const titleText = product.name;
  const descText = product.description || product.shortIntro;
  const subLabel = product.categoryLabel || 'Stainless Steel Product';

  const cardInner = (
    <>
      <div className="relative aspect-[5/4] w-full bg-bg overflow-hidden flex-shrink-0">
        {product.image ? (
          <>
            {!imgLoaded && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse" aria-hidden="true" />
            )}
            <img
              src={product.image}
              alt={titleText}
              loading="lazy"
              decoding="async"
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-primary/5 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-primary text-white mb-2">
              Custom Sourcing on Order
            </span>
            <span className="text-xs font-semibold text-primary max-w-[200px]">
              {titleText}
            </span>
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
            {subLabel}
          </span>
        </div>

        <h3 className="font-display font-bold text-primary text-base sm:text-lg leading-snug mb-1.5 group-hover:text-accent transition-colors">
          {titleText}
        </h3>

        <p className="text-secondary text-xs sm:text-sm leading-relaxed line-clamp-2 mb-4">
          {descText}
        </p>

        <div className="mt-auto pt-3 border-t border-gray-200 flex items-center justify-between text-xs sm:text-sm font-semibold text-accent group-hover:text-accent-dark transition-colors">
          <span>{destination ? 'Explore' : 'Enquire Availability'}</span>
          <HiArrowRight
            size={15}
            className="transform transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </>
  );

  const cardClasses =
    'group flex flex-col h-full text-left rounded-xl bg-white border border-gray-200 hover:border-accent overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/25';

  if (destination) {
    return (
      <Link to={destination} className={cardClasses}>
        {cardInner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onEnquireForm?.(product)}
      className={`${cardClasses} cursor-pointer w-full`}
    >
      {cardInner}
    </button>
  );
}
