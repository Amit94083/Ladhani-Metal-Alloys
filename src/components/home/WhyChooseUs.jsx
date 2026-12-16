import { motion } from 'framer-motion';
import { FaAward, FaCogs, FaUsers, FaTruck, FaTags, FaSmile } from 'react-icons/fa';
import SectionHeading from '@/components/ui/SectionHeading';
import { fadeInUp, staggerContainer } from '@/animations/variants';
import { yearsOfExperience } from '@/data/navigation';

const features = [
  { icon: FaAward, title: 'Certified Quality', description: 'Every lot supplied comes with mill test certificates or third-party lab reports, guaranteeing the grade and purity you specify in your order.' },
  { icon: FaCogs, title: 'Vast Product Range', description: 'Ferrous and non-ferrous metals under one roof — aluminium, zinc, copper, lead, steel, and specialty alloys across multiple grades.' },
  { icon: FaUsers, title: 'Expert Trade Team', description: `${yearsOfExperience}+ years of metals trading expertise. Our team helps you select the right grade, source at the best price, and plan your supply efficiently.` },
  { icon: FaTruck, title: 'Pan-India Delivery', description: 'Reliable logistics network covering all major industrial hubs across India — doorstep delivery with real-time shipment tracking.' },
  { icon: FaTags, title: 'Competitive Pricing', description: 'Direct sourcing from mills and smelters lets us offer market-competitive prices without compromising on quality or documentation.' },
  { icon: FaSmile, title: 'Ready Stock Always', description: 'We maintain strategic inventory so you are never caught short. Bulk or spot orders fulfilled quickly from our warehouse.' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-bg relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/3 blur-[120px] translate-y-1/2 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        <SectionHeading
          label="Why Choose Us"
          title="The Ladhani Advantage"
          subtitle="Six reasons why 1,000+ industrial buyers choose Ladhani Metal Alloys as their trusted ferrous and non-ferrous metals supplier."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={fadeInUp}
              className="group relative bg-white rounded-2xl p-8 border border-gray-200/60 hover:border-accent/30 transition-all duration-500 tilt-card overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-accent/5 via-transparent to-accent/3" />

              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-dark to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-2xl" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white group-hover:shadow-lg group-hover:shadow-accent/25 transition-all duration-300">
                  <feature.icon size={22} />
                </div>
                <h3 className="font-display font-semibold text-lg text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
