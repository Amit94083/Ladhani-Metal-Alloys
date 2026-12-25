import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { HiArrowRight, HiCheckCircle, HiExclamationCircle } from 'react-icons/hi';
import { FaPhoneAlt, FaWhatsapp, FaCertificate } from 'react-icons/fa';
import { companyInfo } from '@/data/navigation';
import { stainlessSteelGrades } from '@/data/stainlessSteelGrades';

const ENQUIRY_WHATSAPP_NUMBER = '919426877168';

const FINISH_OPTIONS = ['2B (Cold Rolled)', 'BA (Bright Annealed)', 'No. 4 (Satin Brushed)', 'No. 8 (Mirror)', 'HR No. 1 (Matte)'];

function validateIndianMobile(value) {
  const cleaned = value.replace(/[\s\-()]/g, '').replace(/^(\+?91|0)/, '');
  return /^[6-9]\d{9}$/.test(cleaned) || 'Enter a valid 10-digit Indian mobile number';
}

export default function ProductQuoteForm({
  productName = 'Stainless Steel Sheet',
  heading = 'Ready to discuss your Stainless Steel Sheet requirement?',
  relevantGradeSlugs = null,
  extraFields = null,
  isSheetForm = true,
  onScrollToForm,
}) {
  const [submitted, setSubmitted] = useState(false);
  const [popupBlockedUrl, setPopupBlockedUrl] = useState(null);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState(null);
  const resetTimerRef = useRef(null);

  const gradeOptions =
    Array.isArray(relevantGradeSlugs) && relevantGradeSlugs.length > 0
      ? stainlessSteelGrades.filter((g) => relevantGradeSlugs.includes(g.slug))
      : stainlessSteelGrades;

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      product: productName,
      grade: gradeOptions[0] ? `${gradeOptions[0].name} (${gradeOptions[0].uns})` : 'SS 304 / 304L (UNS S30400 / S30403)',
      finish: isSheetForm ? '2B (Cold Rolled)' : '',
      productForm: '',
      thickness: '',
      width: '',
      length: '',
      size: '',
      quantity: '',
      message: '',
      name: '',
      phone: '',
      email: '',
    },
  });

  useEffect(() => {
    setValue('product', productName);
    if (gradeOptions[0]) {
      setValue('grade', `${gradeOptions[0].name} (${gradeOptions[0].uns})`);
    }
  }, [productName, setValue]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const onSubmit = (data) => {
    setPopupBlockedUrl(null);

    const lines = [
      'Hello Ladhani Metal Alloys,',
      '',
      `I would like to enquire about ${data.product || productName}.`,
      '',
      'Customer Details:',
      `Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Email: ${data.email.trim()}`,
      '',
      'Product Specifications:',
      `Product: ${data.product?.trim() || productName}`,
      `Grade: ${data.grade?.trim() || 'Not specified'}`,
    ];
    if (data.productForm?.trim()) lines.push(`Type / Config: ${data.productForm.trim()}`);
    if (data.finish?.trim()) lines.push(`Surface Finish / Spec: ${data.finish.trim()}`);
    if (data.size?.trim()) lines.push(`Dimensions / Size: ${data.size.trim()}`);
    if (data.thickness?.trim()) lines.push(`Thickness / Schedule / Class: ${data.thickness.trim()}`);
    if (data.width?.trim()) lines.push(`Width: ${data.width.trim()}`);
    if (data.length?.trim()) lines.push(`Length: ${data.length.trim()}`);
    if (data.quantity?.trim()) lines.push(`Quantity: ${data.quantity.trim()}`);

    lines.push('');
    lines.push('Additional Requirements:');
    lines.push(data.message?.trim() || 'Please share pricing, availability, and MTC details.');
    lines.push('');
    lines.push('Thank you.');

    const whatsappUrl = `https://wa.me/${ENQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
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
      product: productName,
      grade: data.grade,
      finish: data.finish,
      productForm: '',
      size: '',
      thickness: '',
      width: '',
      length: '',
      quantity: '',
      message: '',
      name: '',
      phone: '',
      email: '',
    });

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      {/* Prominent Navy CTA Strip */}
      <section className="py-14 sm:py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded bg-accent text-white mb-3">
                REQUEST A QUOTE
              </span>
              <h2 className="font-display font-bold text-white text-2xl sm:text-3xl lg:text-4xl tracking-tight">
                {heading}
              </h2>
              <p className="text-white/80 text-sm sm:text-base mt-3 leading-relaxed">
                Share your stainless steel grade, thickness, width, length, finish, and quantity details with our sales team for prompt confirmation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={onScrollToForm}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <HiArrowRight size={16} />
              </button>

              <a
                href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm transition-colors"
              >
                <FaPhoneAlt className="text-white" size={13} />
                <span>{companyInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full Specification Quote Form */}
      <section id="product-enquiry" className="pt-12 pb-16 sm:pt-16 sm:pb-20 bg-bg border-b border-gray-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left contact summary */}
            <div className="lg:col-span-4 min-w-0">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-2">
                {isSheetForm ? 'SHEET ENQUIRY' : 'PRODUCT ENQUIRY'}
              </span>
              <h3 className="font-display font-bold text-primary text-2xl sm:text-3xl leading-tight">
                Get a Quote for {productName}
              </h3>
              <p className="text-secondary text-sm leading-relaxed mt-3">
                {isSheetForm
                  ? 'Specify your gauge, sheet dimensions, finish, and grade. Enquiries format automatically and open via WhatsApp (+91 94268 77168).'
                  : `Specify your ${productName} grade, dimensions, schedule/size, and quantity. Enquiries format automatically and open via WhatsApp (+91 94268 77168).`}
              </p>

              <div className="mt-6 space-y-3">
                <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-start gap-3">
                  <FaCertificate className="text-accent mt-0.5 flex-shrink-0" size={16} />
                  <div className="text-xs sm:text-sm text-secondary leading-relaxed">
                    <strong className="text-primary block">ISO 9001:2015 Certified Company</strong>
                    Originating Mill Test Certificates supplied with consignments; PMI &amp; third-party inspection arranged on request.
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
                      <div key={c.phone} className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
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

            {/* Right Interactive Sheet Specification Form */}
            <div className="lg:col-span-8 min-w-0 bg-white rounded-xl border border-gray-200 p-5 sm:p-8 shadow-xs">
              {submitted ? (
                <div className="py-10 text-center">
                  <HiCheckCircle className="text-green-600 mx-auto mb-3" size={48} />
                  <h4 className="font-display font-bold text-primary text-xl mb-2">
                    WhatsApp Enquiry Ready!
                  </h4>
                  <p className="text-secondary text-sm max-w-md mx-auto mb-5">
                    Your {productName} specifications have been formatted for WhatsApp (+91 94268 77168). Please review and send in WhatsApp.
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
                        Product
                      </label>
                      <input
                        {...register('product')}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-bg/70 font-medium outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                        Grade
                      </label>
                      <select
                        {...register('grade')}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                      >
                        {gradeOptions.map((g) => (
                          <option key={g.slug} value={`${g.name} (${g.uns})`}>
                            {g.name} ({g.uns})
                          </option>
                        ))}
                      </select>
                    </div>
                    {isSheetForm ? (
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Surface Finish
                        </label>
                        <select
                          {...register('finish')}
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                        >
                          {FINISH_OPTIONS.map((fin) => (
                            <option key={fin} value={fin}>
                              {fin}
                            </option>
                          ))}
                          <option value="Custom / Other Finish">Custom / Other Finish</option>
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Quantity &amp; Unit
                        </label>
                        <input
                          {...register('quantity')}
                          placeholder="e.g. 50 pcs / 2 MT"
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                        />
                      </div>
                    )}
                  </div>

                  {isSheetForm ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Thickness
                        </label>
                        <input
                          {...register('thickness')}
                          placeholder="e.g. 1.5 mm"
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Width
                        </label>
                        <input
                          {...register('width')}
                          placeholder="e.g. 1250 mm"
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Length
                        </label>
                        <input
                          {...register('length')}
                          placeholder="e.g. 2500 mm"
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Quantity
                        </label>
                        <input
                          {...register('quantity')}
                          placeholder="e.g. 20 sheets / 1 MT"
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                        />
                      </div>
                    </div>
                  ) : (
                    Array.isArray(extraFields) &&
                    extraFields.length > 0 && (
                      <div className="grid sm:grid-cols-3 gap-4">
                        {extraFields.slice(0, 3).map((ef) => (
                          <div key={ef.name}>
                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                              {ef.label}
                            </label>
                            <input
                              {...register(ef.name)}
                              placeholder={ef.placeholder}
                              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm text-primary bg-white outline-none transition-colors"
                            />
                          </div>
                        ))}
                      </div>
                    )
                  )}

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
                      placeholder="PVC film masking, custom shearing tolerances, MTC / PMI needs, or delivery location..."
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
    </>
  );
}
