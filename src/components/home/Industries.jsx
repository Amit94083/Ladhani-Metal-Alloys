import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { industries } from '@/data/industries';
import { fadeInUp, staggerContainer } from '@/animations/variants';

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
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={staggerContainer}
          className="grid grid-cols-1 min-[375px]:grid-cols-2 md:grid-cols-2 min-[1025px]:grid-cols-4 gap-3.5 sm:gap-5">
          {industries.map((industry) => (
            <motion.div key={industry.id} variants={fadeInUp}
              className="group relative bg-bg rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-200/60 hover:border-accent/40 hover:bg-white transition-all duration-400 text-center cursor-default overflow-hidden flex flex-col items-center">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-xl sm:rounded-2xl" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-3 group-hover:bg-accent group-hover:text-white group-hover:shadow-lg group-hover:shadow-accent/25 transition-all duration-300 group-hover:scale-110">
                  <industry.icon size={18} className="sm:text-[22px]" />
                </div>
                <h3 className="font-display font-semibold text-primary text-xs sm:text-sm group-hover:text-accent transition-colors leading-tight">
                  {industry.name}
                </h3>
                <p className="text-secondary text-[11px] sm:text-xs leading-relaxed mt-1.5">
                  {industry.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
