import { motion } from 'framer-motion';
import { FaMedal, FaFlask, FaCheckDouble, FaCertificate } from 'react-icons/fa';
import SectionHeading from '@/components/ui/SectionHeading';
import { fadeInLeft, fadeInUp, staggerContainer } from '@/animations/variants';
import qualityControlLabImg from '@/assets/quality-control-lab.jpg';

const qualityPoints = [
  'Mill Test Certificates (MTC) with every lot',
  'Third-party lab testing available on request',
  'Grade and chemistry verification before dispatch',
  'Traceability from source mill to delivery',
  'Only reputed, certified producers in our supply chain',
];

const certifications = [
  { icon: FaCertificate, title: 'MTC Provided', desc: 'Every consignment' },
  { icon: FaMedal, title: 'BIS Grades', desc: 'Indian Standards' },
  { icon: FaCheckDouble, title: '100% Verified', desc: 'Before dispatch' },
  { icon: FaFlask, title: 'Lab Reports', desc: 'Available on request' },
];

export default function QualityAssurance() {
  return (
    <section id="quality" className="section-padding bg-bg relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/4 blur-[150px] translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 relative z-10">
        <SectionHeading
          label="Quality Assurance"
          title="Every Lot. Verified. Certified."
          subtitle="Quality is non-negotiable. Every metal we supply is backed by documentation and grade verification."
        />

        {/* ISO 9001:2015 Certification Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/80 shadow-sm hover:border-accent/30 hover:shadow-premium transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
              <FaCertificate size={20} />
            </div>
            <div className="min-w-0">
              <div className="inline-flex flex-wrap items-center gap-2">
                <h3 className="font-display font-bold text-primary text-sm sm:text-base">
                  ISO 9001:2015 Certified
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary text-white">
                  Quality Management System
                </span>
              </div>
              <p className="text-secondary text-xs sm:text-sm leading-relaxed mt-1">
                Quality management backed by established processes and a commitment to consistent product and service quality.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left - Image with floating badges */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInLeft} className="relative min-w-0">
            <div className="rounded-2xl overflow-hidden shadow-premium aspect-[4/3]">
              <img
                src={qualityControlLabImg}
                alt="Ladhani Metal Alloys Quality Control Lab"
                className="w-full h-full object-cover object-center"
              />
            </div>
            {/* Floating cert badges */}
            <div className="grid grid-cols-2 gap-2.5 mt-4 sm:absolute sm:right-3 sm:bottom-3 lg:-right-4 lg:-bottom-4 sm:mt-0 sm:gap-2">
              {certifications.map((cert) => (
                <div key={cert.title}
                  className="bg-white rounded-xl p-3 shadow-premium border border-gray-100 text-center">
                  <cert.icon className="text-accent mx-auto mb-1" size={15} />
                  <div className="text-primary font-bold text-xs">{cert.title}</div>
                  <div className="text-gray-400 text-[10px]">{cert.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="min-w-0 sm:mt-4 lg:mt-0">
            <motion.p variants={fadeInUp} className="text-secondary leading-relaxed text-sm sm:text-base mb-5">
              At Ladhani Metal Alloys, quality is not an afterthought — it is the foundation of our supply chain.
              We source only from reputed mills, smelters, and certified producers. Every consignment is
              accompanied by mill test certificates and, where required, independent third-party lab reports
              — giving you total confidence in every order you place with us.
            </motion.p>
            <motion.div variants={fadeInUp} className="space-y-2.5 mb-7">
              {qualityPoints.map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-accent/15 text-accent flex items-center justify-center">
                    <FaCheckDouble size={8} />
                  </span>
                  <span className="text-gray-700 text-sm">{point}</span>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeInUp} className="space-y-4">
              {[
                { label: 'On-Grade Accuracy', value: 99 },
                { label: 'On-Time Delivery', value: 97 },
                { label: 'Client Retention Rate', value: 95 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-primary">{item.label}</span>
                    <span className="text-accent font-semibold">{item.value}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }} whileInView={{ width: `${item.value}%` }}
                      viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-accent to-accent-dark rounded-full"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
