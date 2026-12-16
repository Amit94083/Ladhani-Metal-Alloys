import { motion } from 'framer-motion';
import { FaFacebook, FaLinkedinIn, FaTwitter, FaInstagram, FaYoutube, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { footerLinks, companyInfo } from '@/data/navigation';
import { fadeInUp, staggerContainer } from '@/animations/variants';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const socialIcons = [
    { icon: FaFacebook, href: companyInfo.social.facebook, label: 'Facebook' },
    { icon: FaLinkedinIn, href: companyInfo.social.linkedin, label: 'LinkedIn' },
    { icon: FaTwitter, href: companyInfo.social.twitter, label: 'Twitter' },
    { icon: FaInstagram, href: companyInfo.social.instagram, label: 'Instagram' },
    { icon: FaYoutube, href: companyInfo.social.youtube, label: 'YouTube' },
  ];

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
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center font-display font-bold text-sm">
                LM
              </div>
              <div>
                <span className="block text-sm font-display font-bold tracking-wide">LADHANI</span>
                <span className="block text-[10px] tracking-[0.25em] uppercase text-white/50">Metal Alloys</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Stockists &amp; suppliers of all types of ferrous and non-ferrous metals. Quality sourcing, certified grades, pan-India delivery.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {socialIcons.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-11 h-11 rounded-lg bg-white/8 hover:bg-accent border border-white/10 hover:border-accent flex items-center justify-center text-white/60 hover:text-white transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp}>
            <h4 className="font-display font-semibold text-sm tracking-wide mb-5">Quick Links</h4>
            <ul className="space-y-1.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/55 hover:text-accent text-sm transition-colors duration-200 hover:translate-x-1 inline-block py-1">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Products */}
          <motion.div variants={fadeInUp}>
            <h4 className="font-display font-semibold text-sm tracking-wide mb-5">Our Products</h4>
            <ul className="space-y-1.5">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/55 hover:text-accent text-sm transition-colors duration-200 hover:translate-x-1 inline-block py-1">
                    {link.label}
                  </a>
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
              <a href="mailto:ladhanimetalalloys@gmail.com" className="flex items-start gap-3 text-white/55 hover:text-accent transition-colors group">
                <FaEnvelope className="mt-1 text-accent/70 group-hover:text-accent flex-shrink-0" size={13} />
                <span className="text-sm break-all">ladhanimetalalloys@gmail.com</span>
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
            <a href="#" className="text-white/40 hover:text-white/70 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-white/70 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
