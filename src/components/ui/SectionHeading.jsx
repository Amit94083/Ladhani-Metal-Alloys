import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/variants';

export default function SectionHeading({ label, title, subtitle, center = true, light = false }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
      }}
      className={`mb-14 md:mb-20 ${center ? 'text-center' : 'text-left'}`}
    >
      {label && (
        <motion.span
          variants={fadeInUp}
          className={`inline-block mb-4 px-5 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase rounded-full ${
            light
              ? 'bg-white/10 text-white/80 border border-white/15'
              : 'bg-accent/10 text-accent border border-accent/20'
          }`}
        >
          {label}
        </motion.span>
      )}
      <motion.h2
        variants={fadeInUp}
        className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight ${
          light ? 'text-white' : 'text-primary'
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeInUp}
          className={`mt-5 text-base md:text-lg max-w-2xl leading-relaxed ${
            center ? 'mx-auto' : ''
          } ${light ? 'text-white/70' : 'text-secondary'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
