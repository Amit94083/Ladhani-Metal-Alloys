import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiZoomIn } from 'react-icons/hi';
import SectionHeading from '@/components/ui/SectionHeading';
import { galleryImages, galleryCategories } from '@/data/gallery';
import { fadeInUp, staggerContainer } from '@/animations/variants';

function Lightbox({ image, onClose }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={image.title}
      >
        <button type="button" onClick={onClose} aria-label="Close lightbox"
          className="fixed top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors z-10 cursor-pointer">
          <HiX size={20} />
        </button>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="max-w-4xl w-full max-h-[90dvh] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <img src={image.src} alt={image.title} className="w-full max-h-[68dvh] sm:max-h-[75dvh] object-cover" />
          <div className="bg-primary px-4 sm:px-6 py-3 sm:py-4">
            <h4 className="text-white font-semibold text-sm sm:text-base">{image.title}</h4>
            <p className="text-white/60 text-xs sm:text-sm mt-0.5">{image.description}</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filtered = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <section id="gallery" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8">
        <SectionHeading
          label="Gallery"
          title="Inside Our Operations"
          subtitle="A glimpse into our world-class manufacturing facility, products, and quality processes."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {galleryCategories.map((cat) => (
            <button type="button" key={cat.id} onClick={() => setActiveCategory(cat.id)}
              className={`min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-accent text-white shadow-md shadow-accent/25'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Grid — masonry on md+, simple grid on mobile */}
        <div className="block md:hidden">
          <motion.div layout className="grid grid-cols-2 gap-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((image) => (
                <motion.div key={image.id} layout
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }}
                  className="relative group overflow-hidden rounded-xl cursor-pointer border border-gray-100 aspect-square"
                  onClick={() => setLightboxImage(image)}>
                  <img src={image.src} alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <HiZoomIn className="text-white" size={22} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Masonry grid for md+ */}
        <motion.div layout className="hidden md:block columns-3 lg:columns-4 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((image, i) => (
              <motion.div key={image.id} layout
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }}
                className="relative group overflow-hidden rounded-xl cursor-pointer break-inside-avoid mb-4 border border-gray-100"
                onClick={() => setLightboxImage(image)}>
                <img src={image.src} alt={image.title}
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  style={{ aspectRatio: i % 3 === 0 ? '3/4' : '4/3' }} loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <HiZoomIn className="text-white" size={18} />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                  <p className="text-white text-xs font-medium truncate">{image.title}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {lightboxImage && <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />}
    </section>
  );
}
