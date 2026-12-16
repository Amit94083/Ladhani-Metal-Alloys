import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import Button from '@/components/ui/Button';

export default function CTA({ scrollTo }) {
  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) scrollTo ? scrollTo(el, { offset: -80 }) : el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1929] via-primary to-[#0d2740]" />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `radial-gradient(circle at 30% 50%, rgba(245,124,0,0.6), transparent 60%),
                            radial-gradient(circle at 70% 50%, rgba(255,152,0,0.4), transparent 60%)`,
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase rounded-full bg-accent/15 text-accent border border-accent/20">
            Need metals? We've got stock.
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white leading-tight">
            Ready Stock. Certified Quality.
            <span className="gradient-text"> Custom Sourcing.</span>
          </h2>
          <p className="mt-4 sm:mt-5 text-white/60 text-base sm:text-lg max-w-xl mx-auto">
            Join 1,000+ industrial buyers who rely on Ladhani Metal Alloys for consistent, certified supply of ferrous and non-ferrous metals.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <Button size="lg" onClick={() => handleClick('contact')}>
              Request a Quote <HiArrowRight />
            </Button>
            <Button variant="outline" size="lg" onClick={() => handleClick('products')}>
              View Products
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
