import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { industries } from '@/data/industries';
import { fadeInUp, staggerContainer } from '@/animations/variants';

const INDUSTRY_FALLBACK_IMAGE = '/gallery-assets/warehouse/warehouse-main-stock-bay.jpg';

function IndustryCard({ industry }) {
  const [imgSrc, setImgSrc] = useState(industry.image);
  const [usingFallback, setUsingFallback] = useState(false);

  const handleImageError = () => {
    if (import.meta.env.DEV) {
      console.error(`Failed to load industry image for "${industry.name}": ${imgSrc}`);
    }
    if (!usingFallback && imgSrc !== INDUSTRY_FALLBACK_IMAGE) {
      setUsingFallback(true);
      setImgSrc(INDUSTRY_FALLBACK_IMAGE);
    }
  };

  return (
    <motion.article
      variants={fadeInUp}
      className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-accent/40 overflow-hidden flex flex-col h-full transition-all duration-300"
    >
      {/* Full-width 16:9 landscape industry photograph */}
      <div className="w-full aspect-video overflow-hidden bg-gray-100 rounded-t-2xl flex-shrink-0">
        <img
          src={imgSrc}
          alt={industry.imageAlt || industry.name}
          loading="lazy"
          decoding="async"
          onError={handleImageError}
          style={{ objectPosition: industry.objectPosition || 'center' }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-primary text-base sm:text-lg group-hover:text-accent transition-colors leading-snug">
          {industry.name}
        </h3>
        <p className="text-secondary text-xs sm:text-sm leading-relaxed mt-2">
          {industry.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function Industries() {
  return (
    <section id="industries" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] rounded-full bg-accent/3 blur-[120px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 relative z-10">
        <SectionHeading
          label="Industries We Serve"
          title="Powering Diverse Sectors"
          subtitle="Our metal products drive innovation and performance across 10+ key industries."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="max-w-[800px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6"
        >
          {industries.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
