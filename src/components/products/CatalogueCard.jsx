import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';

export default function CatalogueCard({
  to,
  image,
  alt,
  title,
  description,
  badgeLabel,
  badgeTone = 'ferrous',
  metaLine,
  ctaLabel = 'View Details',
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const badgeStyle =
    badgeTone === 'non-ferrous'
      ? 'bg-accent-light text-accent border-accent/20'
      : badgeTone === 'form'
        ? 'bg-gray-100 text-primary border-gray-200'
        : 'bg-primary/5 text-primary border-primary/15';

  return (
    <Link
      to={to}
      className="group flex flex-col h-full bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-md hover:border-accent/40 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full bg-gray-100 overflow-hidden flex-shrink-0">
        {image && !imgFailed ? (
          <>
            {!imgLoaded && <div className="absolute inset-0 bg-gray-200 animate-pulse" aria-hidden="true" />}
            <img
              src={image}
              alt={alt || title}
              loading="lazy"
              decoding="async"
              onLoad={() => setImgLoaded(true)}
              onError={() => {
                setImgFailed(true);
                if (import.meta.env.DEV) {
                  console.error(`Failed to load catalogue image: ${image}`);
                }
              }}
              className={`w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-primary/5 text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-primary text-white mb-2">
              Custom Sourcing
            </span>
            <span className="text-xs font-semibold text-primary max-w-[200px]">
              {title}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {badgeLabel && (
          <div className="mb-2.5">
            <span
              className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${badgeStyle}`}
            >
              {badgeLabel}
            </span>
          </div>
        )}

        <h3 className="font-display font-bold text-primary text-base sm:text-lg leading-snug mb-1.5 group-hover:text-accent transition-colors">
          {title}
        </h3>

        {description && (
          <p className="text-secondary text-xs sm:text-sm leading-relaxed line-clamp-2 mb-3">
            {description}
          </p>
        )}

        {metaLine && (
          <p className="text-[11px] font-medium text-gray-500 mb-3 line-clamp-1">
            {metaLine}
          </p>
        )}

        <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between text-xs sm:text-sm font-semibold text-accent">
          <span>{ctaLabel}</span>
          <HiArrowRight
            size={15}
            className="transform transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
