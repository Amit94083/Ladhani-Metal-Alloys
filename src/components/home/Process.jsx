import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { processSteps } from '@/data/process';
import { fadeInUp, staggerContainer } from '@/animations/variants';

export default function Process() {
  return (
    <section id="process" className="section-padding bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8">
        <SectionHeading
          label="How We Work"
          title="Simple. Reliable. On Time."
          subtitle="From understanding your requirement to doorstep delivery — our supply process is built for speed, accuracy, and trust."
        />

        {/* Desktop: Horizontal 6-step */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
          className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-[58px] left-[8%] right-[8%] h-0.5 bg-gray-200">
            <motion.div
              initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
              viewport={{ once: true }} transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="h-full bg-gradient-to-r from-accent via-accent-dark to-accent origin-left"
            />
          </div>
          <div className="grid grid-cols-6 gap-3 relative z-10">
            {processSteps.map((step) => (
              <motion.div key={step.id} variants={fadeInUp} className="flex flex-col items-center text-center group">
                <div className="w-[116px] h-[116px] rounded-full bg-white border-2 border-gray-200 group-hover:border-accent flex items-center justify-center mb-4 shadow-premium group-hover:shadow-premium-hover transition-all duration-500 relative">
                  <step.icon size={26} className="text-accent group-hover:scale-110 transition-transform duration-300" />
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center shadow-md">
                    {step.id}
                  </span>
                </div>
                <h4 className="font-display font-semibold text-primary text-xs mb-1.5 group-hover:text-accent transition-colors">{step.title}</h4>
                <p className="text-secondary text-xs leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tablet: 2-column grid */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
          className="hidden sm:grid lg:hidden grid-cols-2 md:grid-cols-3 gap-5">
          {processSteps.map((step) => (
            <motion.div key={step.id} variants={fadeInUp}
              className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:border-accent/30 transition-all duration-300">
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-accent/10 border-2 border-accent/20 flex items-center justify-center">
                  <step.icon size={18} className="text-accent" />
                </div>
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center">
                  {step.id}
                </span>
              </div>
              <div>
                <h4 className="font-display font-semibold text-primary text-sm mb-1">{step.title}</h4>
                <p className="text-secondary text-xs leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile: Vertical stepper */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
          className="sm:hidden relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gray-200" />
          <div className="space-y-6">
            {processSteps.map((step) => (
              <motion.div key={step.id} variants={fadeInUp} className="flex items-start gap-4 relative">
                <div className="relative z-10 w-10 h-10 rounded-full bg-white border-2 border-accent flex items-center justify-center flex-shrink-0 shadow-md">
                  <step.icon size={16} className="text-accent" />
                </div>
                <div className="pt-1 pb-2 flex-1 min-w-0">
                  <h4 className="font-display font-semibold text-primary text-sm mb-1">
                    <span className="text-accent mr-1.5">0{step.id}.</span>{step.title}
                  </h4>
                  <p className="text-secondary text-xs leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
