import { motion } from 'framer-motion';
import { FaCheckCircle, FaBullseye, FaHandshake, FaLeaf } from 'react-icons/fa';
import SectionHeading from '@/components/ui/SectionHeading';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '@/animations/variants';
import { foundingYear, yearsOfExperience } from '@/data/navigation';
import warehouseFacilityImg from '@/assets/warehouse-facility.jpg';

const values = [
  { icon: FaBullseye, title: 'Our Mission', text: 'To be the most reliable stockist and supplier of ferrous and non-ferrous metals, offering guaranteed quality, transparent pricing, and dependable delivery to every client.' },
  { icon: FaHandshake, title: 'Our Vision', text: 'To be the preferred metal supply partner across India, trusted for our consistency, expertise, and commitment to building long-term client relationships.' },
  { icon: FaLeaf, title: 'Our Values', text: 'Integrity in pricing, transparency in documentation, and reliability in delivery — these three pillars define every interaction at Ladhani Metal Alloys.' },
];

const currentYear = new Date().getFullYear();

const milestones = [
  {
    year: String(foundingYear),
    title: 'Founded',
    badge: 'Founded',
    variant: 'founding',
    text: 'Established as a metal stockist and trader in Bilimora, Gujarat.',
  },
  {
    year: '1990',
    title: 'Early Growth',
    text: 'Continued developing the metal trading business.',
  },
  {
    year: '1995',
    title: 'Business Development',
    text: 'Strengthened customer relationships and business operations.',
  },
  {
    year: '2000',
    title: 'Expansion Phase',
    text: "Continued developing the company's metal supply portfolio.",
  },
  {
    year: '2005',
    title: 'Product Development',
    text: 'Strengthened the ferrous and non-ferrous product range.',
  },
  {
    year: '2008',
    title: 'Product Portfolio',
    text: 'Expanded product range to include a broader ferrous and non-ferrous portfolio.',
  },
  {
    year: '2013',
    title: 'Customer Growth',
    text: 'Reached 500+ active clients across Gujarat.',
  },
  {
    year: '2018',
    title: 'Business Development',
    text: 'Continued strengthening supply operations.',
  },
  {
    year: '2023',
    title: 'Business Achievement',
    text: 'Crossed 1,000+ satisfied clients and 5,000+ MT monthly supply volume.',
  },
  {
    year: String(currentYear),
    title: `${yearsOfExperience} Years`,
    badge: `${yearsOfExperience} Years Anniversary`,
    variant: 'anniversary',
    text: `Celebrating ${yearsOfExperience} years of industry experience.`,
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/3 blur-[150px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 relative z-10">
        <SectionHeading
          label="About Us"
          title="Your Trusted Metal Supply Partner"
          subtitle={`${yearsOfExperience}+ years of connecting Indian industry with certified, ready-stock ferrous and non-ferrous metals — reliably, transparently, on time.`}
        />

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mt-4">
          {/* Image */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInLeft} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-premium aspect-[4/3]">
              <img
                src={warehouseFacilityImg}
                alt="Ladhani Metal Alloys Warehouse Facility"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 glass rounded-xl px-4 py-3">
                <div className="text-2xl font-display font-bold text-white">{yearsOfExperience}+</div>
                <div className="text-xs text-white/70 tracking-wide">Years of Excellence</div>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-5 w-28 h-28 border-2 border-accent/20 rounded-2xl -z-10 hidden sm:block" />
          </motion.div>

          {/* Text */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer}>
            <motion.p variants={fadeInUp} className="text-secondary leading-relaxed text-sm sm:text-base">
              <span className="text-primary font-semibold">Ladhani Metal Alloys</span> is a
              leading stockist and supplier of ferrous and non-ferrous metals, based in GIDC Bilimora,
              Gujarat. With over {yearsOfExperience} years in the trade, we maintain ready stock of aluminium, zinc,
              copper, lead, steel, and specialty alloys — always available, always certified.
            </motion.p>
            <motion.p variants={fadeInUp} className="mt-4 text-secondary leading-relaxed text-sm sm:text-base">
              We serve 1,000+ industrial clients across the automobile, electrical, construction,
              and engineering sectors. Every lot we supply comes with proper mill test certificates
              and grade verification, giving our clients full confidence in every order.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {['Ready Stock Available', 'Mill Test Certificates', 'Pan-India Delivery', 'Competitive Pricing'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <FaCheckCircle className="text-accent flex-shrink-0" size={13} />
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Values Cards */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer}
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mt-16">
          {values.map((val) => (
            <motion.div key={val.title} variants={fadeInUp}
              className="group bg-bg rounded-2xl p-6 sm:p-8 border border-gray-200/60 hover:border-accent/30 hover:shadow-premium transition-all duration-500">
              <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <val.icon size={20} />
              </div>
              <h3 className="font-display font-semibold text-base sm:text-lg text-primary mb-2">{val.title}</h3>
              <p className="text-secondary text-sm leading-relaxed">{val.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <h3 className="font-display font-semibold text-xl sm:text-2xl text-primary">Our Journey</h3>
            <p className="text-secondary text-xs sm:text-sm mt-1">
              From our founding in {foundingYear} to {yearsOfExperience}+ years of trusted metal supply
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            {/* Continuous vertical connecting line */}
            <div className="absolute left-[15px] sm:left-[23px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-accent via-gray-200 to-accent" />

            <div className="space-y-4 sm:space-y-5">
              {milestones.map((m, i) => {
                const isFounding = m.variant === 'founding';
                const isAnniversary = m.variant === 'anniversary';

                return (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex items-start gap-4 sm:gap-6 pl-10 sm:pl-14"
                  >
                    {/* Red circular marker */}
                    <span
                      className={`absolute top-5 z-10 rounded-full bg-accent border-[3px] border-white shadow-md ${
                        isFounding || isAnniversary
                          ? 'left-[7px] sm:left-[15px] w-[18px] h-[18px] ring-4 ring-accent/20'
                          : 'left-[8px] sm:left-[16px] w-4 h-4'
                      }`}
                    />

                    {/* Milestone card */}
                    <div
                      className={`w-full bg-white rounded-2xl p-4 sm:p-5 transition-all duration-300 ${
                        isAnniversary
                          ? 'border-2 border-accent/40 shadow-md shadow-accent/10 bg-gradient-to-r from-white via-white to-accent-light/40'
                          : isFounding
                            ? 'border border-accent/30 border-l-4 border-l-accent shadow-sm'
                            : 'border border-gray-100 shadow-sm hover:border-gray-200 hover:shadow-md'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-accent font-display font-bold text-lg sm:text-xl leading-none">
                            {m.year}
                          </span>
                          <span className="text-primary font-display font-semibold text-xs sm:text-sm">
                            {m.title}
                          </span>
                        </div>
                        {m.badge && (
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide ${
                              isAnniversary
                                ? 'bg-accent text-white shadow-sm'
                                : 'bg-accent/10 text-accent border border-accent/20'
                            }`}
                          >
                            {m.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-primary/85 text-xs sm:text-sm leading-relaxed">
                        {m.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
