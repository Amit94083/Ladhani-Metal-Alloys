import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import { footerLinks, companyInfo } from '@/data/navigation';
import { fadeInUp, staggerContainer } from '@/animations/variants';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const emailHref = `mailto:${companyInfo.email}`;

  return (
    <footer className="bg-primary text-white relative overflow-hidden">
      {/* Wave Divider */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[99%]">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 80L60 73.3C120 66.7 240 53.3 360 46.7C480 40 600 40 720 46.7C840 53.3 960 66.7 1080 66.7C1200 66.7 1320 53.3 1380 46.7L1440 40V80H0Z" fill="#0B1F33"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8"
        >
          {/* Brand Column */}
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center font-display font-bold text-sm flex-shrink-0">
                LM
              </div>
              <div>
                <span className="block text-sm font-display font-bold tracking-wide">LADHANI</span>
                <span className="block text-[10px] tracking-[0.25em] uppercase text-white/50">Metal Alloys</span>
              </div>
            </div>

            <h3 className="font-display font-semibold text-white text-sm tracking-wide mb-2">
              Ladhani Metal Alloys
            </h3>

            <p className="text-white/70 text-sm leading-relaxed">
              Established in 1986, Ladhani Metal Alloys deals in ferrous and non-ferrous metals, including steel, brass, copper and aluminium.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp}>
            <h4 className="font-display font-semibold text-sm tracking-wide mb-5">Quick Links</h4>
            <ul className="space-y-1.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  {link.href === '#products' ? (
                    <Link to="/products" className="text-white/55 hover:text-accent text-sm transition-colors duration-200 hover:translate-x-1 inline-block py-1">
                      {link.label}
                    </Link>
                  ) : (
                    <a href={`/${link.href}`} className="text-white/55 hover:text-accent text-sm transition-colors duration-200 hover:translate-x-1 inline-block py-1">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
              <li>
                <Link to="/metal-weight-calculator" className="text-white/55 hover:text-accent text-sm transition-colors duration-200 hover:translate-x-1 inline-block py-1">
                  Metal Weight Calculator
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Products */}
          <motion.div variants={fadeInUp}>
            <h4 className="font-display font-semibold text-sm tracking-wide mb-5">Our Products</h4>
            <ul className="space-y-1.5">
              {[
                { label: 'All Products Catalogue', to: '/products' },
                { label: 'Stainless Steel', to: '/products/stainless-steel' },
                { label: 'Mild Steel', to: '/products/mild-steel' },
                { label: 'Alloy Steel', to: '/products/alloy-steel' },
                { label: 'Brass & Copper', to: '/products/brass' },
                { label: 'Aluminium', to: '/products/aluminium' },
                { label: 'GP / GI / Hot Dip', to: '/products/gp-gi-products' },
                { label: 'Roofing Sheets', to: '/products/roofing-sheets' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-white/55 hover:text-accent text-sm transition-colors duration-200 hover:translate-x-1 inline-block py-1">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h4 className="font-display font-semibold text-sm tracking-wide mb-5">Contact Info</h4>
            <div className="space-y-4">
              {/* Bhanwarlal Choudhary */}
              <a href="tel:+919426877168" className="flex items-start gap-3 text-white/55 hover:text-accent transition-colors group">
                <FaPhoneAlt className="mt-1 text-accent/70 group-hover:text-accent flex-shrink-0" size={13} />
                <span className="text-sm">
                  <span className="block text-white/40 text-[10px] mb-0.5">Bhanwarlal Choudhary</span>
                  +91 94268 77168
                </span>
              </a>
              {/* Kishor Bokadia */}
              <a href="tel:+919426888896" className="flex items-start gap-3 text-white/55 hover:text-accent transition-colors group">
                <FaPhoneAlt className="mt-1 text-accent/70 group-hover:text-accent flex-shrink-0" size={13} />
                <span className="text-sm">
                  <span className="block text-white/40 text-[10px] mb-0.5">Kishor Bokadia</span>
                  +91 94268 88896
                </span>
              </a>
              <a href={emailHref} className="flex items-start gap-3 text-white/55 hover:text-accent transition-colors group">
                <FaEnvelope className="mt-1 text-accent/70 group-hover:text-accent flex-shrink-0" size={13} />
                <span className="text-sm break-all">{companyInfo.email}</span>
              </a>
              <a
                href={`https://wa.me/${companyInfo.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Ladhani Metal Alloys, I would like to enquire about your metal products.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/55 hover:text-accent transition-colors group"
              >
                <FaWhatsapp className="mt-1 text-accent/70 group-hover:text-accent flex-shrink-0" size={14} />
                <span className="text-sm">WhatsApp: +91 94268 77168</span>
              </a>
              <a href="https://www.google.com/maps?q=20.76610638966912,72.99884876215177" target="_blank" rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/55 hover:text-accent transition-colors group">
                <FaMapMarkerAlt className="mt-1 text-accent/70 group-hover:text-accent flex-shrink-0" size={13} />
                <span className="text-sm leading-relaxed">Plot No. 28, Mira Cycle, G.I.D.C., Antalia-396325, Bilimora, Gujarat</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {currentYear} {companyInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="text-white/40 hover:text-white/70 text-xs transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-white/40 hover:text-white/70 text-xs transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
