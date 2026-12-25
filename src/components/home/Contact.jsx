import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaExternalLinkAlt,
  FaFileAlt,
} from 'react-icons/fa';
import {
  HiArrowRight,
  HiArrowUp,
  HiCheckCircle,
  HiExclamationCircle,
  HiXMark,
} from 'react-icons/hi2';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { companyInfo } from '@/data/navigation';
import { fadeInRight, fadeInUp, staggerContainer } from '@/animations/variants';

const PRODUCT_INTEREST_OPTIONS = [
  'Stainless Steel',
  'Mild Steel',
  'Carbon Steel',
  'Alloy Steel',
  'GI / GP Products',
  'Roofing Sheets',
  'Brass',
  'Copper',
  'Aluminium',
  'Bronze & Gun Metal',
  'Other Requirements',
];

const MAX_FILES = 5;
const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.dwg', '.xls', '.xlsx', '.png', '.jpg', '.jpeg'];
const EXPLICIT_ALLOWED_MIME_BY_EXT = {
  '.pdf': new Set(['application/pdf']),
  '.png': new Set(['image/png']),
  '.jpg': new Set(['image/jpeg', 'image/pjpeg']),
  '.jpeg': new Set(['image/jpeg', 'image/pjpeg']),
  '.xls': new Set([
    'application/vnd.ms-excel',
    'application/msexcel',
    'application/x-msexcel',
    'application/x-ms-excel',
    'application/octet-stream',
    '',
  ]),
  '.xlsx': new Set([
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/octet-stream',
    '',
  ]),
  '.dwg': new Set([
    'application/acad',
    'application/x-acad',
    'application/autocad_dwg',
    'application/dwg',
    'application/x-dwg',
    'image/vnd.dwg',
    'image/x-dwg',
    'application/octet-stream',
    '',
  ]),
};

function getFileExtension(filename = '') {
  const idx = filename.lastIndexOf('.');
  return idx >= 0 ? filename.slice(idx).toLowerCase() : '';
}

function validateAttachmentFile(file) {
  if (!file) return 'Invalid file selected.';
  const ext = getFileExtension(file.name);
  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return `"${file.name}" is not a supported format. Allowed: PDF, DWG, XLS, XLSX, PNG, JPG, JPEG.`;
  }
  const allowedMimes = EXPLICIT_ALLOWED_MIME_BY_EXT[ext];
  const fileMime = (file.type || '').toLowerCase();
  if (allowedMimes && !allowedMimes.has(fileMime)) {
    return `"${file.name}" has an unrecognized MIME type (${fileMime}). Please upload a valid file.`;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `"${file.name}" exceeds the 25 MB maximum size limit.`;
  }
  return null;
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validateIndianMobile(value) {
  const cleaned = value.replace(/[\s\-()]/g, '').replace(/^(\+?91|0)/, '');
  return /^[6-9]\d{9}$/.test(cleaned) || 'Enter a valid 10-digit Indian mobile number';
}

export default function Contact() {
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [attachments, setAttachments] = useState([]);
  const [fileError, setFileError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);
  const resetTimerRef = useRef(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      product: '',
      requirements: '',
    },
  });

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const addSelectedFiles = (incomingFileList) => {
    const incoming = Array.from(incomingFileList || []);
    if (!incoming.length) return;

    const messages = [];
    setAttachments((prev) => {
      const next = [...prev];
      for (const file of incoming) {
        if (next.length >= MAX_FILES) {
          messages.push(`Maximum ${MAX_FILES} files allowed per enquiry.`);
          break;
        }
        const isDuplicate = next.some(
          (existing) =>
            existing.name === file.name &&
            existing.size === file.size &&
            existing.lastModified === file.lastModified
        );
        if (isDuplicate) {
          messages.push(`"${file.name}" is already attached.`);
          continue;
        }
        const err = validateAttachmentFile(file);
        if (err) {
          messages.push(err);
          continue;
        }
        next.push(file);
      }
      return next;
    });

    setFileError(messages[0] || '');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileInputChange = (e) => {
    addSelectedFiles(e.target.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    addSelectedFiles(e.dataTransfer?.files);
  };

  const handleRemoveFile = (idxToRemove) => {
    setAttachments((prev) => prev.filter((_, idx) => idx !== idxToRemove));
    setFileError('');
  };

  const onSubmit = async (data) => {
    if (isSubmitting) return;

    for (const file of attachments) {
      const err = validateAttachmentFile(file);
      if (err) {
        setFileError(err);
        return;
      }
    }

    setSubmitError('');
    setFileError('');
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('name', data.name.trim());
      formData.append('phone', data.phone.trim());
      formData.append('email', data.email.trim());
      formData.append('product', data.product);
      formData.append('requirements', data.requirements.trim());
      attachments.forEach((file) => {
        formData.append('files', file);
      });

      const response = await fetch('/api/enquiry', {
        method: 'POST',
        body: formData,
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.ok) {
        const isHtmlFallback =
          !payload && !(response.headers.get('content-type') || '').includes('application/json');
        const msg =
          response.status === 413
            ? 'Total upload size exceeded the server request limit. Please reduce attachment sizes or use our direct phone/WhatsApp options below.'
            : isHtmlFallback
              ? 'Server enquiry API is unavailable in local preview mode. On Vercel deployment, configure RESEND_API_KEY, or contact us directly by Phone or WhatsApp below.'
              : payload?.error ||
                `Enquiry submission could not be completed (HTTP ${response.status}). Please try again or contact us directly below.`;
        setSubmitError(msg);
        return;
      }

      const confirmedAttachmentCount =
        typeof payload.attachmentCount === 'number'
          ? payload.attachmentCount
          : attachments.length;

      reset({
        name: '',
        phone: '',
        email: '',
        product: '',
        requirements: '',
      });
      setAttachments([]);
      if (fileInputRef.current) fileInputRef.current.value = '';

      setSubmittedInfo({
        product: data.product,
        attachmentCount: confirmedAttachmentCount,
      });

      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = setTimeout(() => {
        setSubmittedInfo(null);
      }, 7000);
    } catch {
      setSubmitError(
        'Unable to reach the enquiry service. Please check your connection or contact our sales desk directly using the Phone or WhatsApp options below.'
      );
    } finally {
      setIsSubmitting(false);
    }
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
          {/* Left — Contact Info (preserved) */}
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

            {/* Map */}
            <motion.div variants={fadeInUp}>
              <a href={companyInfo.mapsUrl} target="_blank" rel="noopener noreferrer"
                className="block rounded-xl sm:rounded-2xl overflow-hidden border border-gray-200/60 h-44 sm:h-52 relative group">
                <iframe
                  src={companyInfo.mapEmbed}
                  width="100%" height="100%" style={{ border: 0, pointerEvents: 'none' }}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  title="Ladhani Metal Alloys Location — Plot 28, Mira Cycle GIDC, Antalia, Bilimora" />
                <div className="absolute inset-0 bg-transparent group-hover:bg-accent/5 transition-colors duration-300 flex items-end justify-end p-3">
                  <span className="bg-white/90 backdrop-blur-sm text-primary text-xs font-semibold px-3 py-1.5 rounded-full shadow flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <FaExternalLinkAlt size={9} /> Open in Maps
                  </span>
                </div>
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Upgraded Enquiry Form */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
            variants={fadeInRight} className="lg:col-span-3 min-w-0">
            <div className="bg-bg rounded-2xl p-5 sm:p-8 border border-gray-200/60">
              {submittedInfo ? (
                <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
                  role="status" aria-live="polite"
                  className="flex flex-col items-center justify-center py-12 sm:py-16 text-center">
                  <HiCheckCircle className="text-accent mb-4" size={52} />
                  <h3 className="font-display font-bold text-primary text-lg sm:text-xl mb-2">
                    Enquiry Submitted Successfully
                  </h3>
                  <p className="text-secondary text-sm max-w-md mb-5 leading-relaxed">
                    Thank you. Your enquiry for <strong className="text-primary">{submittedInfo.product}</strong>
                    {submittedInfo.attachmentCount > 0
                      ? ` along with ${submittedInfo.attachmentCount} attachment${submittedInfo.attachmentCount === 1 ? '' : 's'}`
                      : ''}{' '}
                    has been received by our sales team.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedInfo(null)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-primary hover:bg-primary-light text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 sm:space-y-5">
                  {/* Row 1: Full Name & Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-full-name" className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-full-name"
                        {...register('name', {
                          required: 'Full Name is required',
                          validate: (v) => v.trim().length > 0 || 'Full Name is required',
                        })}
                        placeholder="Your Name"
                        aria-invalid={errors.name ? 'true' : 'false'}
                        className={`w-full min-h-[44px] scroll-mt-24 px-4 py-3 rounded-xl border text-sm bg-white text-primary placeholder:text-gray-400 outline-none transition-colors ${
                          errors.name ? 'border-accent' : 'border-gray-200 focus:border-accent'
                        }`}
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs text-accent font-medium">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Phone *
                      </label>
                      <input
                        id="contact-phone"
                        {...register('phone', {
                          required: 'Phone number is required',
                          validate: validateIndianMobile,
                        })}
                        placeholder="+91 99999 00000"
                        type="tel"
                        aria-invalid={errors.phone ? 'true' : 'false'}
                        className={`w-full min-h-[44px] scroll-mt-24 px-4 py-3 rounded-xl border text-sm bg-white text-primary placeholder:text-gray-400 outline-none transition-colors ${
                          errors.phone ? 'border-accent' : 'border-gray-200 focus:border-accent'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs text-accent font-medium">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Email Address */}
                  <div>
                    <label htmlFor="contact-email" className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      {...register('email', {
                        required: 'Email address is required',
                        validate: (v) =>
                          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address',
                      })}
                      placeholder="you@company.com"
                      type="email"
                      aria-invalid={errors.email ? 'true' : 'false'}
                      className={`w-full min-h-[44px] scroll-mt-24 px-4 py-3 rounded-xl border text-sm bg-white text-primary placeholder:text-gray-400 outline-none transition-colors ${
                        errors.email ? 'border-accent' : 'border-gray-200 focus:border-accent'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-accent font-medium">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Row 3: Product Interest */}
                  <div>
                    <label htmlFor="contact-product" className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Product Interest *
                    </label>
                    <select
                      id="contact-product"
                      {...register('product', {
                        required: 'Please select a product interest',
                      })}
                      aria-invalid={errors.product ? 'true' : 'false'}
                      className={`w-full min-h-[44px] scroll-mt-24 px-4 py-3 rounded-xl border text-sm bg-white text-primary outline-none transition-colors cursor-pointer ${
                        errors.product ? 'border-accent' : 'border-gray-200 focus:border-accent'
                      }`}
                    >
                      <option value="">Select a product...</option>
                      {PRODUCT_INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.product && (
                      <p role="alert" className="mt-1 text-xs text-accent font-medium">{errors.product.message}</p>
                    )}
                  </div>

                  {/* Row 4: Requirements (replaces Message) */}
                  <div>
                    <label htmlFor="contact-requirements" className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Requirements *
                    </label>
                    <textarea
                      id="contact-requirements"
                      {...register('requirements', {
                        required: 'Please describe your material requirements',
                        validate: (v) =>
                          v.trim().length > 0 || 'Please describe your material requirements',
                      })}
                      rows={5}
                      placeholder="Describe your requirements – material grade, dimensions, thickness, quantity, finish and other specifications..."
                      aria-invalid={errors.requirements ? 'true' : 'false'}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-white text-primary placeholder:text-gray-400 outline-none transition-colors resize-y min-h-[120px] ${
                        errors.requirements ? 'border-accent' : 'border-gray-200 focus:border-accent'
                      }`}
                    />
                    {errors.requirements && (
                      <p role="alert" className="mt-1 text-xs text-accent font-medium">{errors.requirements.message}</p>
                    )}
                  </div>

                  {/* Row 5: Multiple File Upload */}
                  <div>
                    <label htmlFor="contact-attachments" className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Attach Drawings / BOM / MTC (Optional)
                    </label>

                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`rounded-xl border-2 border-dashed transition-colors ${
                        isDragging
                          ? 'border-accent bg-accent/5'
                          : 'border-gray-300 bg-white hover:border-accent/60'
                      }`}
                    >
                      <label
                        htmlFor="contact-attachments"
                        className="flex flex-col items-center justify-center gap-1.5 px-4 py-5 text-center cursor-pointer"
                      >
                        <span
                          className="w-9 h-9 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-0.5"
                          aria-hidden="true"
                        >
                          <HiArrowUp size={17} />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-primary">
                          Click to upload, PDF, DWG, XLS, PNG
                        </span>
                        <span className="text-[11px] text-secondary">
                          Up to 5 files, 25 MB each
                        </span>
                        <input
                          ref={fileInputRef}
                          id="contact-attachments"
                          type="file"
                          multiple
                          accept=".pdf,.dwg,.xls,.xlsx,.png,.jpg,.jpeg"
                          onChange={handleFileInputChange}
                          className="sr-only"
                        />
                      </label>
                    </div>

                    <p className="mt-1.5 text-[11px] text-secondary">
                      Your files go to our sales team with this enquiry.
                    </p>

                    {fileError && (
                      <p role="alert" className="mt-1.5 text-xs text-accent font-medium">
                        {fileError}
                      </p>
                    )}

                    {attachments.length > 0 && (
                      <ul className="mt-3 space-y-2" aria-label="Attached files">
                        {attachments.map((file, idx) => (
                          <li
                            key={`${file.name}-${file.size}-${file.lastModified}`}
                            className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-gray-200"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <FaFileAlt className="text-accent flex-shrink-0" size={14} aria-hidden="true" />
                              <div className="min-w-0">
                                <span className="block text-xs font-semibold text-primary truncate">
                                  {file.name}
                                </span>
                                <span className="block text-[11px] text-gray-500">
                                  {formatFileSize(file.size)}
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveFile(idx)}
                              aria-label={`Remove ${file.name}`}
                              className="min-w-[32px] min-h-[32px] rounded-lg text-gray-500 hover:text-white hover:bg-accent flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer"
                            >
                              <HiXMark size={16} aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-accent-light border border-accent/30 text-primary text-xs leading-relaxed"
                    >
                      <HiExclamationCircle className="text-accent flex-shrink-0 mt-0.5" size={17} aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <Button type="submit" size="lg" className="w-full min-h-[48px]" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending Enquiry...' : 'Send Enquiry'}
                    {!isSubmitting && <HiArrowRight />}
                  </Button>

                  {/* Direct Contact Options */}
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
                              <FaPhoneAlt className="text-accent" size={11} aria-hidden="true" />
                              <span>{contact.phone}</span>
                            </a>
                            <span className="h-4 w-px bg-gray-200" aria-hidden="true" />
                            <a
                              href={`https://wa.me/${waNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`WhatsApp ${contact.phone}`}
                              title={`WhatsApp ${contact.name}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-primary hover:text-accent hover:bg-accent/10 transition-all"
                            >
                              <FaWhatsapp size={15} aria-hidden="true" />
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
