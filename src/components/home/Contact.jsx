import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp, FaExternalLinkAlt } from 'react-icons/fa';
import { HiArrowRight, HiCheckCircle, HiExclamationCircle } from 'react-icons/hi';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { companyInfo } from '@/data/navigation';
import { fadeInLeft, fadeInRight, fadeInUp, staggerContainer } from '@/animations/variants';

const ENQUIRY_WHATSAPP_NUMBER = '919426877168';

function validateIndianMobile(value) {
  const cleaned = value.replace(/[\s\-()]/g, '').replace(/^(\+?91|0)/, '');
  return /^[6-9]\d{9}$/.test(cleaned) || 'Enter a valid 10-digit Indian mobile number';
}

function buildWhatsAppMessage({ name, phone, email, product, message }) {
  const selectedProduct = product?.trim() || 'General Enquiry';
  const enquiryDetails = message?.trim() || 'Please share pricing and availability details.';

  return [
    'Hello Ladhani Metal Alloys,',
    '',
    'I would like to enquire about your products.',
    '',
    'Customer Details:',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Email: ${email.trim()}`,
    `Product Interest: ${selectedProduct}`,
    '',
    'Enquiry Details:',
    enquiryDetails,
    '',
    'Please contact me regarding pricing, availability and further details.',
    '',
    'Thank you.',
  ].join('\n');
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [popupBlockedUrl, setPopupBlockedUrl] = useState(null);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState(null);
  const resetTimerRef = useRef(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const onSubmit = (data) => {
    setPopupBlockedUrl(null);
    const formattedMessage = buildWhatsAppMessage(data);
    const whatsappUrl = `https://wa.me/${ENQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedMessage)}`;

    const whatsappWindow = window.open(whatsappUrl, '_blank');
    const wasBlocked =
      !whatsappWindow ||
      whatsappWindow.closed ||
      typeof whatsappWindow.closed === 'undefined';

    if (wasBlocked) {
      setPopupBlockedUrl(whatsappUrl);
      return;
    }

    whatsappWindow.opener = null;
    setLastWhatsappUrl(whatsappUrl);
    setSubmitted(true);
    reset();

    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-accent/4 blur-[120px] translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 relative z-10">
        <SectionHeading
          label="Get In Touch"
          title="Let's Start a Conversation"
          subtitle="Ready to discuss your metal requirements? Our team is here to help you find the right material at the right price."
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left — Contact Info */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer} className="lg:col-span-2 min-w-0 space-y-4">

            {/* --- Named Contacts --- */}
            {companyInfo.contacts.map((contact) => (
              <motion.div key={contact.name} variants={fadeInUp}
                className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-bg border border-gray-200/60 hover:border-accent/30 hover:shadow-premium transition-all duration-300 group">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <FaPhoneAlt size={14} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{contact.name}</div>
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    className="text-primary text-sm font-semibold hover:text-accent transition-colors block">
                    {contact.phone}
                  </a>
                  <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-1 text-[11px] text-green-600 font-medium hover:text-green-700 transition-colors">
                    <FaWhatsapp size={11} /> WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}

            {/* Email */}
            <motion.div variants={fadeInUp}>
              <a href={`mailto:${companyInfo.email}`}
                className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-bg border border-gray-200/60 hover:border-accent/30 hover:shadow-premium transition-all duration-300 group">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <FaEnvelope size={14} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Email Us</div>
                  <div className="text-primary text-xs sm:text-sm font-medium break-all">{companyInfo.email}</div>
                </div>
              </a>
            </motion.div>

            {/* Address */}
            <motion.div variants={fadeInUp}>
              <a href={companyInfo.mapsUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-bg border border-gray-200/60 hover:border-accent/30 hover:shadow-premium transition-all duration-300 group">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <FaMapMarkerAlt size={14} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Our Location</div>
                  <div className="text-primary text-xs sm:text-sm font-medium">{companyInfo.address}</div>
                  <div className="inline-flex items-center gap-1 mt-1 text-[11px] text-accent font-medium">
                    <FaExternalLinkAlt size={9} /> Open in Google Maps
                  </div>
                </div>
              </a>
            </motion.div>

            {/* Working Hours */}
            <motion.div variants={fadeInUp}>
              <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-bg border border-gray-200/60">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                  <FaClock size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Working Hours</div>
                  <div className="space-y-2">
                    {companyInfo.workingHours.map((schedule) => (
                      <div key={schedule.days} className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                        <div className="min-w-0">
                          <span className="text-xs font-medium text-primary block">{schedule.days}</span>
                          {schedule.note && (
                            <span className="text-[11px] text-gray-500 block leading-snug">{schedule.note}</span>
                          )}
                        </div>
                        <span className="text-xs text-accent font-semibold bg-accent/8 px-2.5 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">
                          {schedule.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map — clicking opens Google Maps directly to Ladhani Metal Alloys */}
            <motion.div variants={fadeInUp}>
              <a href={companyInfo.mapsUrl} target="_blank" rel="noopener noreferrer"
                className="block rounded-xl sm:rounded-2xl overflow-hidden border border-gray-200/60 h-44 sm:h-52 relative group">
                <iframe
                  src={companyInfo.mapEmbed}
                  width="100%" height="100%" style={{ border: 0, pointerEvents: 'none' }}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  title="Ladhani Metal Alloys Location — Plot 28, Mira Cycle GIDC, Antalia, Bilimora" />
                {/* Overlay to capture click and open maps */}
                <div className="absolute inset-0 bg-transparent group-hover:bg-accent/5 transition-colors duration-300 flex items-end justify-end p-3">
                  <span className="bg-white/90 backdrop-blur-sm text-primary text-xs font-semibold px-3 py-1.5 rounded-full shadow flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <FaExternalLinkAlt size={9} /> Open in Maps
                  </span>
                </div>
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight} className="lg:col-span-3 min-w-0">
            <div className="bg-bg rounded-2xl p-5 sm:p-8 border border-gray-200/60">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 sm:py-16 text-center">
                  <HiCheckCircle className="text-green-600 mb-4" size={52} />
                  <h3 className="font-display font-bold text-primary text-lg sm:text-xl mb-2">WhatsApp Opened!</h3>
                  <p className="text-secondary text-sm max-w-md mb-5">
                    Your enquiry has been formatted for WhatsApp (+91 94268 77168). Please review and send the message in the WhatsApp window.
                  </p>
                  {lastWhatsappUrl && (
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <FaWhatsapp size={15} />
                      <span>Open WhatsApp Again</span>
                    </a>
                  )}
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 sm:space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Full Name *</label>
                      <input {...register('name', {
                        required: 'Full Name is required',
                        validate: (v) => v.trim().length > 0 || 'Full Name is required',
                      })}
                        placeholder="Your Name"
                        className={`w-full min-h-[44px] scroll-mt-24 px-4 py-3 rounded-xl border text-sm bg-white text-primary placeholder:text-gray-400 outline-none transition-colors ${errors.name ? 'border-red-400' : 'border-gray-200 focus:border-accent'}`} />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Phone *</label>
                      <input {...register('phone', {
                        required: 'Phone number is required',
                        validate: validateIndianMobile,
                      })}
                        placeholder="+91 99999 00000" type="tel"
                        className={`w-full min-h-[44px] scroll-mt-24 px-4 py-3 rounded-xl border text-sm bg-white text-primary placeholder:text-gray-400 outline-none transition-colors ${errors.phone ? 'border-red-400' : 'border-gray-200 focus:border-accent'}`} />
                      {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Email Address *</label>
                    <input {...register('email', {
                      required: 'Email address is required',
                      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address',
                    })}
                      placeholder="you@company.com" type="email"
                      className={`w-full min-h-[44px] scroll-mt-24 px-4 py-3 rounded-xl border text-sm bg-white text-primary placeholder:text-gray-400 outline-none transition-colors ${errors.email ? 'border-red-400' : 'border-gray-200 focus:border-accent'}`} />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Product Interest</label>
                    <select {...register('product')}
                      className="w-full min-h-[44px] scroll-mt-24 px-4 py-3 rounded-xl border border-gray-200 focus:border-accent text-sm bg-white text-primary outline-none transition-colors">
                      <option value="">Select a product...</option>
                      <option>Aluminium Ingots</option>
                      <option>Aluminium Cubes</option>
                      <option>Aluminium Shots</option>
                      <option>Zinc Ingots</option>
                      <option>Copper Ingots</option>
                      <option>Lead Ingots</option>
                      <option>Steel & Iron</option>
                      <option>Metal Alloys</option>
                      <option>Other / Multiple</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Message</label>
                    <textarea {...register('message')} rows={4}
                      placeholder="Tell us about your requirements — grade, quantity, delivery location..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent text-sm bg-white text-primary placeholder:text-gray-400 outline-none transition-colors resize-none" />
                  </div>
                  {popupBlockedUrl && (
                    <div
                      role="alert"
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900"
                    >
                      <div className="flex items-start gap-2.5 text-xs leading-relaxed">
                        <HiExclamationCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={16} />
                        <span>
                          Your browser blocked the WhatsApp popup. Your entered details have been kept—click below to open WhatsApp directly.
                        </span>
                      </div>
                      <a
                        href={popupBlockedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setLastWhatsappUrl(popupBlockedUrl);
                          setPopupBlockedUrl(null);
                          setSubmitted(true);
                          reset();
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-semibold whitespace-nowrap transition-colors flex-shrink-0"
                      >
                        <FaWhatsapp size={14} />
                        <span>Open WhatsApp</span>
                      </a>
                    </div>
                  )}
                  <Button type="submit" size="lg" className="w-full min-h-[48px]" disabled={isSubmitting}>
                    {isSubmitting ? 'Opening WhatsApp...' : 'Send Enquiry'}
                    {!isSubmitting && <HiArrowRight />}
                  </Button>
                  <div className="pt-1 text-center">
                    <p className="text-xs text-gray-500 font-medium mb-2">Or call directly:</p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4">
                      {companyInfo.contacts.map((contact) => {
                        const telHref = `tel:${contact.phone.replace(/\s/g, '')}`;
                        const waNumber = contact.whatsapp.replace(/\D/g, '');
                        return (
                          <div
                            key={contact.phone}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3 py-1.5 min-h-[44px] rounded-xl bg-white border border-gray-200/80 shadow-xs"
                          >
                            <a
                              href={telHref}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent transition-colors py-1"
                            >
                              <FaPhoneAlt className="text-accent" size={11} />
                              <span>{contact.phone}</span>
                            </a>
                            <span className="h-4 w-px bg-gray-200" aria-hidden="true" />
                            <a
                              href={`https://wa.me/${waNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`WhatsApp ${contact.phone}`}
                              title={`WhatsApp ${contact.name}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-green-600 hover:text-green-700 hover:bg-green-50 transition-all"
                            >
                              <FaWhatsapp size={15} />
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
