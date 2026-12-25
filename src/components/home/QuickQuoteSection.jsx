import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaLayerGroup,
  FaUpload,
  FaFileAlt,
  FaTimes,
  FaCheckCircle,
  FaExclamationCircle,
} from 'react-icons/fa';
import { HiChevronDown } from 'react-icons/hi2';

const ENQUIRY_WHATSAPP_NUMBER = '919426877168';
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB client-side validation limit
const ACCEPTED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];
const ACCEPTED_MIME_TYPES = new Set(['application/pdf', 'image/jpeg', 'image/png']);

const REQUIREMENT_OPTIONS = [
  'Stainless Steel',
  'Mild Steel',
  'Carbon Steel',
  'Alloy Steel',
  'GP / GI / Hot Dip Products',
  'Sheets & Coils',
  'Roofing Sheets',
  'Brass',
  'Copper',
  'Aluminium',
  'Bronze & Gun Metal',
  'Other Requirements',
];

function validateIndianMobile(value) {
  const cleaned = value.replace(/[\s\-()]/g, '').replace(/^(\+?91|0)/, '');
  return /^[6-9]\d{9}$/.test(cleaned) || 'Enter a valid 10-digit Indian mobile number';
}

function validateDrawingFile(file) {
  if (!file) return null;
  const lowerName = file.name.toLowerCase();
  const hasValidExt = ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasValidMime = !file.type || ACCEPTED_MIME_TYPES.has(file.type);
  if (!hasValidExt || !hasValidMime) {
    return 'Unsupported file format. Please upload PDF, JPG, JPEG, or PNG.';
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'File exceeds the 5 MB maximum size limit.';
  }
  return null;
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function buildQuickQuoteMessage({ name, phone, email, requirement, file }) {
  const lines = [
    'Hello Ladhani Metal Alloys,',
    '',
    'Quick Quote Request (Homepage):',
    `Name: ${name.trim()}`,
    `Mobile Number: ${phone.trim()}`,
    `Email Address: ${email.trim()}`,
    `Requirement: ${requirement}`,
  ];

  if (file) {
    lines.push(
      `Drawing / RFQ File: ${file.name} (${formatFileSize(file.size)}) — customer will attach file directly in chat`
    );
  }

  lines.push('');
  lines.push('Please contact me with pricing, availability, and lead time details.');
  lines.push('');
  lines.push('Thank you.');
  return lines.join('\n');
}

const CARD_THEMES = {
  light: {
    card: 'bg-[#F8F9FA] border border-gray-200 shadow-[0_16px_42px_-12px_rgba(11,31,51,0.14)]',
    heading: 'text-primary',
    subtitle: 'text-secondary',
    inputBase: 'bg-white text-primary placeholder:text-gray-400 focus-visible:ring-primary/15',
    inputError: 'border-accent bg-accent-light/30',
    inputIdle: 'border-gray-200 focus:border-primary',
    selectBase: 'bg-white text-primary focus-visible:ring-primary/15',
    selectIdle: 'border-gray-200 focus:border-primary',
    optionPlaceholder: 'bg-white text-gray-500',
    optionItem: 'bg-white text-primary',
    chevron: 'text-secondary',
    uploadLabel:
      'border-gray-300 hover:border-accent/60 bg-white hover:bg-accent-light/20 focus-within:ring-primary/20',
    uploadTitle: 'text-primary',
    uploadHint: 'text-gray-500',
    fileCard: 'bg-white border-gray-200',
    fileName: 'text-primary',
    fileMeta: 'text-gray-500',
    fileRemove: 'bg-gray-100 hover:bg-accent text-gray-600 hover:text-white',
    fieldError: 'text-accent',
    errorBanner: 'bg-accent-light border-accent/30 text-accent',
    errorBannerIcon: 'text-accent',
    successBanner: 'bg-white border-gray-200 text-primary',
    successBannerIcon: 'text-accent',
    submitRing: 'focus-visible:ring-primary focus-visible:ring-offset-white',
  },
  dark: {
    card: 'bg-[#0B1F33]/88 backdrop-blur-md border border-white/20 shadow-2xl',
    heading: 'text-white',
    subtitle: 'text-white/75',
    inputBase: 'bg-white/10 text-white placeholder:text-white/60 focus-visible:ring-white/40',
    inputError: 'border-accent bg-accent/10',
    inputIdle: 'border-white/20 focus:border-white/60',
    selectBase: 'bg-[#132d47] text-white focus-visible:ring-white/40',
    selectIdle: 'border-white/20 focus:border-white/60',
    optionPlaceholder: 'bg-[#0B1F33] text-white/75',
    optionItem: 'bg-[#0B1F33] text-white',
    chevron: 'text-white/65',
    uploadLabel:
      'border-white/30 hover:border-white/60 bg-white/5 hover:bg-white/8 focus-within:ring-white/40',
    uploadTitle: 'text-white',
    uploadHint: 'text-white/60',
    fileCard: 'bg-white/10 border-white/20',
    fileName: 'text-white',
    fileMeta: 'text-white/65',
    fileRemove: 'bg-white/10 hover:bg-accent text-white/80 hover:text-white',
    fieldError: 'text-red-300',
    errorBanner: 'bg-accent/20 border-accent/60 text-white',
    errorBannerIcon: 'text-red-300',
    successBanner: 'bg-white/12 border-white/30 text-white',
    successBannerIcon: 'text-white',
    submitRing: 'focus-visible:ring-white focus-visible:ring-offset-[#0B1F33]',
  },
};

export function QuickQuoteCard({ idPrefix = 'quick-quote', variant = 'dark', className = '' }) {
  const theme = CARD_THEMES[variant] || CARD_THEMES.dark;
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [submitStatus, setSubmitStatus] = useState({ type: 'idle', message: '' });
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);
  const statusTimerRef = useRef(null);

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
      requirement: '',
    },
  });

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;

    const validationErr = validateDrawingFile(file);
    if (validationErr) {
      setFileError(validationErr);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setFileError('');
    setSelectedFile(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFileError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const onSubmit = (data) => {
    if (isProcessing) return;

    const currentFileErr = validateDrawingFile(selectedFile);
    if (currentFileErr) {
      setFileError(currentFileErr);
      return;
    }

    setIsProcessing(true);
    setSubmitStatus({ type: 'idle', message: '' });

    try {
      const formattedMessage = buildQuickQuoteMessage({
        ...data,
        file: selectedFile,
      });
      const whatsappUrl = `https://wa.me/${ENQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(
        formattedMessage
      )}`;

      const openedWindow = window.open(whatsappUrl, '_blank');
      const wasBlocked =
        !openedWindow ||
        openedWindow.closed ||
        typeof openedWindow.closed === 'undefined';

      if (wasBlocked) {
        setSubmitStatus({
          type: 'error',
          message:
            'Your browser blocked opening the enquiry window. Please allow popups for this site and click Submit Enquiry again.',
        });
        setIsProcessing(false);
        return;
      }

      openedWindow.opener = null;
      const attachedName = selectedFile?.name || '';

      reset({
        name: '',
        phone: '',
        email: '',
        requirement: '',
      });
      handleRemoveFile();

      setSubmitStatus({
        type: 'success',
        message: attachedName
          ? `Enquiry prepared and opened for +91 94268 77168. Please attach "${attachedName}" directly in the opened chat to send your drawing.`
          : 'Enquiry prepared and opened for +91 94268 77168. Please send the pre-filled message to complete your request.',
      });

      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
      statusTimerRef.current = setTimeout(() => {
        setSubmitStatus({ type: 'idle', message: '' });
      }, 7000);
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Unable to initiate enquiry submission. Please verify your details and try again.',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div
      className={`rounded-[18px] p-6 sm:p-7 ${theme.card} ${className}`}
    >
      <div className="text-center mb-5">
        <h2
          id={`${idPrefix}-heading`}
          className={`font-display font-bold uppercase text-xl sm:text-2xl tracking-wider leading-tight ${theme.heading}`}
        >
          GET A QUICK QUOTE
        </h2>
        <p className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${theme.subtitle}`}>
          Share your requirements and our team will get in touch.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
        {/* Field 1: Your Name */}
        <div>
          <label htmlFor={`${idPrefix}-name`} className="sr-only">
            Your Name
          </label>
          <div className="relative">
            <span
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-accent pointer-events-none"
              aria-hidden="true"
            >
              <FaUser size={13} />
            </span>
            <input
              id={`${idPrefix}-name`}
              type="text"
              autoComplete="name"
              placeholder="Your Name"
              aria-invalid={errors.name ? 'true' : 'false'}
              {...register('name', {
                required: 'Please enter your name',
                validate: (v) => v.trim().length > 0 || 'Please enter your name',
              })}
              className={`w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl text-sm border outline-none transition-colors focus-visible:ring-2 ${theme.inputBase} ${
                errors.name ? theme.inputError : theme.inputIdle
              }`}
            />
          </div>
          {errors.name && (
            <p role="alert" className={`mt-1 text-xs font-medium ${theme.fieldError}`}>
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Field 2: Mobile Number */}
        <div>
          <label htmlFor={`${idPrefix}-phone`} className="sr-only">
            Mobile Number
          </label>
          <div className="relative">
            <span
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-accent pointer-events-none"
              aria-hidden="true"
            >
              <FaPhoneAlt size={13} />
            </span>
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              autoComplete="tel"
              placeholder="Mobile Number"
              aria-invalid={errors.phone ? 'true' : 'false'}
              {...register('phone', {
                required: 'Please enter your mobile number',
                validate: validateIndianMobile,
              })}
              className={`w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl text-sm border outline-none transition-colors focus-visible:ring-2 ${theme.inputBase} ${
                errors.phone ? theme.inputError : theme.inputIdle
              }`}
            />
          </div>
          {errors.phone && (
            <p role="alert" className={`mt-1 text-xs font-medium ${theme.fieldError}`}>
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Field 3: Email Address */}
        <div>
          <label htmlFor={`${idPrefix}-email`} className="sr-only">
            Email Address
          </label>
          <div className="relative">
            <span
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-accent pointer-events-none"
              aria-hidden="true"
            >
              <FaEnvelope size={13} />
            </span>
            <input
              id={`${idPrefix}-email`}
              type="email"
              autoComplete="email"
              placeholder="Email Address"
              aria-invalid={errors.email ? 'true' : 'false'}
              {...register('email', {
                required: 'Please enter your email address',
                validate: (v) =>
                  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ||
                  'Enter a valid email address',
              })}
              className={`w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl text-sm border outline-none transition-colors focus-visible:ring-2 ${theme.inputBase} ${
                errors.email ? theme.inputError : theme.inputIdle
              }`}
            />
          </div>
          {errors.email && (
            <p role="alert" className={`mt-1 text-xs font-medium ${theme.fieldError}`}>
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Field 4: Select Requirement */}
        <div>
          <label htmlFor={`${idPrefix}-requirement`} className="sr-only">
            Select Requirement
          </label>
          <div className="relative">
            <span
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-accent pointer-events-none"
              aria-hidden="true"
            >
              <FaLayerGroup size={13} />
            </span>
            <select
              id={`${idPrefix}-requirement`}
              aria-invalid={errors.requirement ? 'true' : 'false'}
              {...register('requirement', {
                required: 'Please select a requirement category',
              })}
              className={`w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl text-sm border outline-none appearance-none transition-colors cursor-pointer focus-visible:ring-2 ${theme.selectBase} ${
                errors.requirement ? 'border-accent' : theme.selectIdle
              }`}
            >
              <option value="" className={theme.optionPlaceholder}>
                Select Requirement
              </option>
              {REQUIREMENT_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className={theme.optionItem}>
                  {opt}
                </option>
              ))}
            </select>
            <span
              className={`absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${theme.chevron}`}
              aria-hidden="true"
            >
              <HiChevronDown size={16} />
            </span>
          </div>
          {errors.requirement && (
            <p role="alert" className={`mt-1 text-xs font-medium ${theme.fieldError}`}>
              {errors.requirement.message}
            </p>
          )}
        </div>

        {/* Field 5: Upload Drawing / RFQ (Optional) */}
        <div>
          <label
            htmlFor={`${idPrefix}-drawing`}
            className={`flex flex-col items-center justify-center gap-1 w-full rounded-xl border border-dashed px-4 py-3 text-center transition-colors cursor-pointer focus-within:ring-2 ${theme.uploadLabel}`}
          >
            <div className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium ${theme.uploadTitle}`}>
              <FaUpload size={13} className="text-accent flex-shrink-0" aria-hidden="true" />
              <span>Upload Drawing / RFQ (Optional)</span>
            </div>
            <span className={`text-[11px] ${theme.uploadHint}`}>
              PDF, JPG, JPEG or PNG (Max 5 MB)
            </span>
            <input
              ref={fileInputRef}
              id={`${idPrefix}-drawing`}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          {selectedFile && (
            <div className={`mt-2 rounded-xl border px-3.5 py-2 flex items-center justify-between gap-2.5 ${theme.fileCard}`}>
              <div className="flex items-center gap-2 min-w-0">
                <FaFileAlt size={13} className="text-accent flex-shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className={`text-xs font-medium truncate ${theme.fileName}`}>
                    {selectedFile.name}
                  </p>
                  <p className={`text-[10px] ${theme.fileMeta}`}>
                    {formatFileSize(selectedFile.size)} — click upload box to replace
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRemoveFile}
                aria-label={`Remove uploaded file ${selectedFile.name}`}
                className={`min-w-[32px] min-h-[32px] rounded-lg flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer ${theme.fileRemove}`}
              >
                <FaTimes size={12} aria-hidden="true" />
              </button>
            </div>
          )}

          {fileError && (
            <p role="alert" className={`mt-1 text-xs font-medium ${theme.fieldError}`}>
              {fileError}
            </p>
          )}
        </div>

        {/* Status Feedback */}
        {submitStatus.type === 'error' && (
          <div
            role="alert"
            className={`rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5 text-xs leading-relaxed ${theme.errorBanner}`}
          >
            <FaExclamationCircle size={15} className={`flex-shrink-0 mt-0.5 ${theme.errorBannerIcon}`} aria-hidden="true" />
            <span>{submitStatus.message}</span>
          </div>
        )}

        {submitStatus.type === 'success' && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5 text-xs leading-relaxed ${theme.successBanner}`}
          >
            <FaCheckCircle size={15} className={`flex-shrink-0 mt-0.5 ${theme.successBannerIcon}`} aria-hidden="true" />
            <span>{submitStatus.message}</span>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isProcessing}
          className={`w-full min-h-[48px] px-6 py-3 rounded-xl bg-accent hover:bg-accent-dark active:scale-[0.99] text-white font-display font-bold uppercase tracking-wider text-sm shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${theme.submitRing}`}
        >
          {isProcessing ? 'SUBMITTING...' : 'SUBMIT ENQUIRY'}
        </button>
      </form>
    </div>
  );
}

export default function QuickQuoteSection() {
  return (
    <section
      id="quick-quote"
      aria-labelledby="quick-quote-heading"
      className="relative w-full overflow-hidden pt-16 sm:pt-20 pb-24 sm:pb-28 bg-primary"
    >
      <img
        src="/gallery-assets/warehouse/warehouse-multi-tier-racks.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,31,51,0.82) 0%, rgba(11,31,51,0.74) 50%, rgba(11,31,51,0.88) 100%)',
        }}
      />
      <div className="relative z-10 w-[calc(100%-32px)] sm:w-full max-w-[520px] mx-auto">
        <QuickQuoteCard />
      </div>
    </section>
  );
}
