import { useState, useEffect, useLayoutEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiZoomIn, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import SectionHeading from '@/components/ui/SectionHeading';
import { galleryImages, galleryCategories } from '@/data/galleryImages';
import './gallery.css';

// Orientation-preserving card aspect ratios calibrated to each photo's natural dimensions
// so cards never stretch or create extreme height mismatches during lazy load or browser zoom.
const PORTRAIT_3_4_IDS = new Set([5, 7, 31, 32, 33, 34, 36]);
const PORTRAIT_4_5_IDS = new Set([3, 6]);
const SQUARE_IDS = new Set([10]);
const WIDE_16_9_IDS = new Set([4, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 29]);

function getCardAspectRatio(id) {
  if (PORTRAIT_3_4_IDS.has(id)) return '3 / 4';
  if (PORTRAIT_4_5_IDS.has(id)) return '4 / 5';
  if (SQUARE_IDS.has(id)) return '1 / 1';
  if (WIDE_16_9_IDS.has(id)) return '16 / 9';
  return '4 / 3';
}

const GRID_ROW_UNIT_PX = 4;

function GalleryCard({ img, onOpen, onError, onLoaded }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef(null);
  const aspectRatio = getCardAspectRatio(img.id);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [img.src]);

  return (
    <div data-gallery-item className="gallery-masonry-item">
      <button
        type="button"
        data-gallery-card
        onClick={() => onOpen(img.id)}
        style={{ aspectRatio }}
        className="gallery-masonry-card group rounded-2xl bg-primary/5 border border-gray-200/80 shadow-sm hover:shadow-xl transition-shadow duration-300 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label={`View ${img.title}`}
      >
        {!isLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" aria-hidden="true" />
        )}

        <img
          ref={imgRef}
          src={img.src}
          alt={img.alt}
          loading="lazy"
          decoding="async"
          onLoad={() => {
            setIsLoaded(true);
            onLoaded?.();
          }}
          onError={() => onError(img.id)}
          className={`gallery-masonry-img transition-[opacity,transform] duration-500 group-hover:scale-[1.03] ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/25 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3 sm:p-4">
          <div className="flex justify-end">
            <span className="w-9 h-9 rounded-full bg-white/95 text-primary flex items-center justify-center shadow-md transform scale-90 group-hover:scale-100 transition-transform duration-300">
              <HiZoomIn className="text-lg" />
            </span>
          </div>

          <div className="transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-accent text-white mb-1.5">
              {img.category}
            </span>
            <h3 className="text-white font-semibold text-sm sm:text-base leading-snug line-clamp-2">
              {img.title}
            </h3>
          </div>
        </div>
      </button>
    </div>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(null);
  const [failedIds, setFailedIds] = useState(() => new Set());
  const gridRef = useRef(null);

  const handleImageError = useCallback((id) => {
    setFailedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  const availableImages = useMemo(
    () => galleryImages.filter((img) => !failedIds.has(img.id)),
    [failedIds]
  );

  const categoryCounts = useMemo(() => {
    const counts = { All: availableImages.length };
    for (const cat of galleryCategories) {
      if (cat.id !== 'All') {
        counts[cat.id] = availableImages.filter((img) => img.category === cat.id).length;
      }
    }
    return counts;
  }, [availableImages]);

  const filteredImages = useMemo(() => {
    if (activeCategory === 'All') return availableImages;
    return availableImages.filter((img) => img.category === activeCategory);
  }, [activeCategory, availableImages]);

  // Recalculate exact CSS Grid row spans so gaps stay uniform across viewports and browser zoom
  const updateMasonrySpans = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const gapPx = window.innerWidth < 640 ? 14 : 16;
    const items = grid.querySelectorAll('[data-gallery-item]');

    items.forEach((item) => {
      const card = item.querySelector('[data-gallery-card]');
      if (!card) return;
      const cardHeight = card.getBoundingClientRect().height;
      if (cardHeight > 0) {
        const span = Math.ceil((cardHeight + gapPx) / GRID_ROW_UNIT_PX);
        item.style.gridRowEnd = `span ${span}`;
      }
    });
  }, []);

  useLayoutEffect(() => {
    updateMasonrySpans();
  }, [filteredImages, updateMasonrySpans]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    let rafId = null;
    const scheduleUpdate = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        updateMasonrySpans();
        rafId = null;
      });
    };

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(grid);
    grid.querySelectorAll('[data-gallery-card]').forEach((card) => observer.observe(card));
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [filteredImages, updateMasonrySpans]);

  const selectedIndex = useMemo(() => {
    if (selectedId === null) return -1;
    return filteredImages.findIndex((img) => img.id === selectedId);
  }, [filteredImages, selectedId]);

  const selectedImage = selectedIndex >= 0 ? filteredImages[selectedIndex] : null;

  const closeLightbox = useCallback(() => {
    setSelectedId(null);
  }, []);

  const goToPrev = useCallback(() => {
    if (filteredImages.length <= 1 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedId(filteredImages[prevIdx].id);
  }, [filteredImages, selectedIndex]);

  const goToNext = useCallback(() => {
    if (filteredImages.length <= 1 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredImages.length;
    setSelectedId(filteredImages[nextIdx].id);
  }, [filteredImages, selectedIndex]);

  useEffect(() => {
    if (selectedId !== null && selectedIndex === -1) {
      setSelectedId(null);
    }
  }, [selectedId, selectedIndex]);

  useEffect(() => {
    if (!selectedImage) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImage, closeLightbox, goToPrev, goToNext]);

  return (
    <section id="gallery" className="section-padding bg-bg overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <SectionHeading
          label="Inside Ladhani Metal Alloys"
          title="Facility, Inventory & Operations"
          subtitle="Explore genuine photographs of our warehouse stock, metal processing machinery, factory operations, and material dispatch."
        />

        {/* Category Filter Bar */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 w-full"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {galleryCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[44px] inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? 'bg-accent text-white shadow-md shadow-accent/25'
                    : 'bg-white text-primary/80 border border-gray-200 hover:border-primary/30 hover:text-primary'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 text-secondary'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive CSS Grid Masonry */}
        {filteredImages.length > 0 ? (
          <motion.div
            key={activeCategory}
            ref={gridRef}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="gallery-masonry-grid"
          >
            {filteredImages.map((img) => (
              <GalleryCard
                key={img.id}
                img={img}
                onOpen={setSelectedId}
                onError={handleImageError}
                onLoaded={updateMasonrySpans}
              />
            ))}
          </motion.div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 py-14 px-6 text-center max-w-md mx-auto">
            <p className="text-primary font-semibold text-base mb-1">
              No gallery images available
            </p>
            <p className="text-secondary text-sm">
              Please select another category to view facility and product photos.
            </p>
          </div>
        )}
      </div>

      {/* Responsive Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.title}
            className="fixed inset-0 z-50 bg-primary/95 backdrop-blur-sm flex flex-col items-center justify-center p-3 sm:p-6"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              className="fixed top-3 right-3 sm:top-5 sm:right-5 z-20 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/15 hover:bg-accent text-white flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close image preview"
            >
              <HiX className="text-xl" />
            </button>

            {/* Desktop/Tablet Previous Button */}
            {filteredImages.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrev();
                }}
                className="hidden sm:flex fixed left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/15 hover:bg-accent text-white items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Previous image"
              >
                <HiChevronLeft className="text-2xl" />
              </button>
            )}

            {/* Desktop/Tablet Next Button */}
            {filteredImages.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                className="hidden sm:flex fixed right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/15 hover:bg-accent text-white items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Next image"
              >
                <HiChevronRight className="text-2xl" />
              </button>
            )}

            {/* Lightbox Content */}
            <motion.div
              key={selectedImage.id}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl flex flex-col items-center"
            >
              <div className="relative rounded-2xl overflow-hidden bg-black/40 border border-white/10 shadow-2xl max-h-[68vh] sm:max-h-[76vh] flex items-center justify-center">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-[68vh] sm:max-h-[76vh] w-auto h-auto object-contain block"
                />
              </div>

              {/* Caption & Mobile Controls */}
              <div className="w-full max-w-2xl mt-4 px-2 text-center">
                <div className="inline-flex items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-accent text-white">
                    {selectedImage.category}
                  </span>
                  <span className="text-xs font-medium text-white/70">
                    {selectedIndex + 1} / {filteredImages.length}
                  </span>
                </div>

                <h3 className="text-white font-semibold text-base sm:text-lg leading-snug">
                  {selectedImage.title}
                </h3>

                {/* Mobile Prev/Next Navigation */}
                {filteredImages.length > 1 && (
                  <div className="flex sm:hidden items-center justify-center gap-3 mt-4">
                    <button
                      type="button"
                      onClick={goToPrev}
                      className="min-h-[44px] min-w-[110px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-accent text-white text-sm font-semibold transition-colors cursor-pointer"
                      aria-label="Previous image"
                    >
                      <HiChevronLeft className="text-lg" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={goToNext}
                      className="min-h-[44px] min-w-[110px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-accent text-white text-sm font-semibold transition-colors cursor-pointer"
                      aria-label="Next image"
                    >
                      <span>Next</span>
                      <HiChevronRight className="text-lg" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
