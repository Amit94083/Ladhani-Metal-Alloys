import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { HiArrowRight, HiCheckCircle, HiExclamationCircle } from 'react-icons/hi';
import { FaPhoneAlt, FaWhatsapp, FaCertificate } from 'react-icons/fa';
import { companyInfo } from '@/data/navigation';

const ENQUIRY_WHATSAPP_NUMBER = '919426877168';

function validateIndianMobile(value) {
  const cleaned = value.replace(/[\s\-()]/g, '').replace(/^(\+?91|0)/, '');
  return /^[6-9]\d{9}$/.test(cleaned) || 'Enter a valid 10-digit Indian mobile number';
}

function buildProductWhatsAppMessage({
  name,
  phone,
  email,
  material,
  grade,
  productForm,
  size,
  thickness,
  quantity,
  message,
}) {
  const detailsLines = [
    'Hello Ladhani Metal Alloys,',
    '',
    'I would like to enquire about your products.',
    '',
    'Customer Details:',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Email: ${email.trim()}`,
    `Material: ${material?.trim() || 'Stainless Steel'}`,
  ];

  if (grade?.trim()) detailsLines.push(`Grade: ${grade.trim()}`);
  if (productForm?.trim()) detailsLines.push(`Product Form: ${productForm.trim()}`);
  if (size?.trim()) detailsLines.push(`Size / Dimensions: ${size.trim()}`);
  if (thickness?.trim()) detailsLines.push(`Thickness: ${thickness.trim()}`);
  if (quantity?.trim()) detailsLines.push(`Quantity: ${quantity.trim()}`);

  detailsLines.push('');
  detailsLines.push('Enquiry Details:');
  detailsLines.push(message?.trim() || 'Please share availability, pricing, and technical details.');
  detailsLines.push('');
  detailsLines.push('Thank you.');

  return detailsLines.join('\n');
}

export default function ProductEnquiry({
  preselectedProduct = '',
  preselectedMaterial = '',
  preselectedGrade = '',
  preselectedForm = '',
  preselectedSize = '',
  preselectedQuantity = '',
  preselectedMessage = '',
  availableForms = null,
  heading = 'Request a Quote',
  subheading = 'Share your grade, form, size and quantity requirements. Our team will help you with product information and quotation details.',
}) {
  const initialMaterial = preselectedMaterial || preselectedProduct || '';
  const [submitted, setSubmitted] = useState(false);
  const [popupBlockedUrl, setPopupBlockedUrl] = useState(null);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState(null);
  const resetTimerRef = useRef(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      material: initialMaterial,
      grade: preselectedGrade,
      productForm: preselectedForm,
      size: preselectedSize,
      thickness: '',
      quantity: preselectedQuantity,
      message: preselectedMessage,
    },
  });

  useEffect(() => {
    const matVal = preselectedMaterial || preselectedProduct || '';
    if (matVal) setValue('material', matVal);
  }, [preselectedMaterial, preselectedProduct, setValue]);

  useEffect(() => {
    if (preselectedGrade) setValue('grade', preselectedGrade);
  }, [preselectedGrade, setValue]);

  useEffect(() => {
    if (preselectedForm) setValue('productForm', preselectedForm);
  }, [preselectedForm, setValue]);

  useEffect(() => {
    if (preselectedSize) setValue('size', preselectedSize);
  }, [preselectedSize, setValue]);

  useEffect(() => {
    if (preselectedQuantity) setValue('quantity', preselectedQuantity);
  }, [preselectedQuantity, setValue]);

  useEffect(() => {
    if (preselectedMessage) setValue('message', preselectedMessage);
  }, [preselectedMessage, setValue]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const onSubmit = (data) => {
    setPopupBlockedUrl(null);
    const formatted = buildProductWhatsAppMessage(data);
    const whatsappUrl = `https://wa.me/${ENQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(formatted)}`;

    const win = window.open(whatsappUrl, '_blank');
    const wasBlocked = !win || win.closed || typeof win.closed === 'undefined';

    if (wasBlocked) {
      setPopupBlockedUrl(whatsappUrl);
      return;
    }

    win.opener = null;
    setLastWhatsappUrl(whatsappUrl);
    setSubmitted(true);
    reset({
      name: '',
      phone: '',
      email: '',
      material: preselectedMaterial || preselectedProduct || '',
      grade: preselectedGrade || '',
      productForm: preselectedForm || '',
      size: '',
      thickness: '',
      quantity: '',
      message: '',
    });

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="product-enquiry" className="pt-12 pb-16 sm:pt-16 sm:pb-20 bg-bg border-b border-gray-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left contact & quality summary */}
          <div className="lg:col-span-4 min-w-0">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
              ENQUIRY FORM
            </span>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl leading-tight">
              {heading}
            </h2>
            <p className="text-secondary text-sm leading-relaxed mt-3">
              {subheading}
            </p>

            <div className="mt-6 space-y-3">
              <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-start gap-3">
                <FaCertificate className="text-accent mt-0.5 flex-shrink-0" size={16} />
                <div className="text-xs sm:text-sm text-secondary leading-relaxed">
                  <strong className="text-primary block">ISO 9001:2015 Certified Company</strong>
                  Mill Test Certificates (MTC) supplied with consignments; third-party testing available on request.
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Direct Sales Desk
                </div>
                {companyInfo.contacts.map((c) => {
                  const telHref = `tel:${c.phone.replace(/\s/g, '')}`;
                  const waDigits = c.whatsapp.replace(/\D/g, '');
                  return (
                    <div
                      key={c.phone}
                      className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
                    >
                      <a
                        href={telHref}
                        className="inline-flex items-center gap-2 font-semibold text-primary hover:text-accent transition-colors py-1"
                      >
                        <FaPhoneAlt className="text-accent" size={12} />
                        <span>{c.phone}</span>
                        <span className="text-xs font-normal text-secondary">({c.name})</span>
                      </a>
                      <a
                        href={`https://wa.me/${waDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 text-xs font-semibold transition-colors"
                      >
                        <FaWhatsapp size={13} />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-8 min-w-0 bg-white rounded-xl border border-gray-200 p-5 sm:p-8 shadow-xs">
            {submitted ? (
              <div className="py-10 text-center">
                <HiCheckCircle className="text-green-600 mx-auto mb-3" size={48} />
                <h3 className="font-display font-bold text-primary text-xl mb-2">
                  WhatsApp Enquiry Ready!
                </h3>
                <p className="text-secondary text-sm max-w-md mx-auto mb-5">
                  Your specifications have been formatted for WhatsApp (+91 94268 77168). Please review and send the message in WhatsApp.
                </p>
                {lastWhatsappUrl && (
                  <a
                    href={lastWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-colors"
                  >
                    <FaWhatsapp size={16} />
                    <span>Open WhatsApp Again</span>
                  </a>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      Material
                    </label>
                    <input
                      {...register('material')}
                      placeholder="e.g. Stainless Steel"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-bg/60 font-medium outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      Grade
                    </label>
                    <input
                      {...register('grade')}
                      placeholder="e.g. SS 304 / SS 316"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      Product Form
                    </label>
                    {Array.isArray(availableForms) && availableForms.length > 0 ? (
                      <select
                        {...register('productForm')}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                      >
                        <option value="">Select Product Form</option>
                        {availableForms.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                        <option value="Other / Custom Profile">Other / Custom Profile</option>
                      </select>
                    ) : (
                      <input
                        {...register('productForm')}
                        placeholder="e.g. SS Sheet / Round Bar"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                      />
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      Size / Dimensions
                    </label>
                    <input
                      {...register('size')}
                      placeholder="e.g. 1250 × 2500 mm / Ø 50 mm"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      Thickness / Wall
                    </label>
                    <input
                      {...register('thickness')}
                      placeholder="e.g. 2 mm / Sch 40"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      Quantity
                    </label>
                    <input
                      {...register('quantity')}
                      placeholder="e.g. 2 MT / 50 pcs"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      {...register('name', {
                        required: 'Full Name is required',
                        validate: (v) => v.trim().length > 0 || 'Full Name is required',
                      })}
                      placeholder="Your Name / Company"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-primary bg-white outline-none transition-colors ${
                        errors.name ? 'border-red-400' : 'border-gray-300 focus:border-accent'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      {...register('phone', {
                        required: 'Phone number is required',
                        validate: validateIndianMobile,
                      })}
                      type="tel"
                      placeholder="+91 99999 00000"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-primary bg-white outline-none transition-colors ${
                        errors.phone ? 'border-red-400' : 'border-gray-300 focus:border-accent'
                      }`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      {...register('email', {
                        required: 'Email address is required',
                        validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address',
                      })}
                      type="email"
                      placeholder="you@company.com"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-primary bg-white outline-none transition-colors ${
                        errors.email ? 'border-red-400' : 'border-gray-300 focus:border-accent'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                    Additional Requirements
                  </label>
                  <textarea
                    {...register('message')}
                    rows={3}
                    placeholder="Finish requirement, tolerances, testing notes, or delivery location..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors resize-none"
                  />
                </div>

                {popupBlockedUrl && (
                  <div
                    role="alert"
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-lg bg-accent-light border border-accent/25 text-primary"
                  >
                    <div className="flex items-start gap-2 text-xs">
                      <HiExclamationCircle className="text-accent flex-shrink-0 mt-0.5" size={16} />
                      <span>
                        Browser blocked the WhatsApp popup. Click below to open WhatsApp directly with your details intact.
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
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-semibold whitespace-nowrap"
                    >
                      <FaWhatsapp size={14} />
                      <span>Open WhatsApp</span>
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  <span>{isSubmitting ? 'Opening WhatsApp...' : 'Send Enquiry via WhatsApp'}</span>
                  {!isSubmitting && <HiArrowRight size={16} />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
