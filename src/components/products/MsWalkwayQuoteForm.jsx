import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { HiArrowRight, HiCheckCircle, HiExclamationCircle, HiPaperClip } from 'react-icons/hi';
import { FaPhoneAlt, FaWhatsapp, FaCertificate } from 'react-icons/fa';
import { companyInfo } from '@/data/navigation';

const ENQUIRY_WHATSAPP_NUMBER = '919426877168';

const WALKWAY_GRATING_TYPES = [
  'Plain MS Walkway Gratings',
  'Serrated MS Walkway Gratings',
  'Heavy-Duty Walkway Gratings',
  'Galvanized MS Walkway Gratings',
  'Painted MS Walkway Gratings',
  'Custom Walkway Grating Panels',
];

const MATERIAL_GRADES = [
  'IS 2062 E250',
  'IS 2062 E275',
  'IS 2062 E350',
  'ASTM A36 / Equivalent',
  'As per project requirement',
];

const BEARING_BAR_PITCHES = ['30 mm', '40 mm', '50 mm', 'Custom / As specified'];
const CROSS_BAR_SPACINGS = ['50 mm', '100 mm', 'Custom / As specified'];
const SURFACE_FINISHES = [
  'Black / Uncoated',
  'Painted',
  'Hot-Dip Galvanized (IS 4759 / ASTM A123)',
  'Subject to Confirmation',
];

function validateIndianMobile(value) {
  const cleaned = value.replace(/[\s\-()]/g, '').replace(/^(\+?91|0)/, '');
  return /^[6-9]\d{9}$/.test(cleaned) || 'Enter a valid 10-digit Indian mobile number';
}

const inputBaseClass =
  'w-full px-3.5 py-2.5 rounded-lg border border-[#E2E5E9] bg-white text-[#10243A] text-sm focus:outline-none focus:border-[#C91820] focus:ring-2 focus:ring-[#C91820]/15 transition-colors';

const labelBaseClass = 'block text-xs font-semibold text-[#10243A] mb-1.5';

export default function MsWalkwayQuoteForm({ selectedGratingType = 'Plain MS Walkway Gratings' }) {
  const [submitted, setSubmitted] = useState(false);
  const [popupBlockedUrl, setPopupBlockedUrl] = useState(null);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState(null);
  const [drawingName, setDrawingName] = useState('');
  const resetTimerRef = useRef(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      companyName: '',
      phone: '',
      email: '',
      gratingType: selectedGratingType || WALKWAY_GRATING_TYPES[0],
      materialGrade: 'IS 2062 E250',
      bearingBarSize: '',
      bearingBarPitch: '30 mm',
      crossBarSpacing: '100 mm',
      panelWidth: '',
      panelLength: '',
      surfaceFinish: 'Hot-Dip Galvanized (IS 4759 / ASTM A123)',
      quantity: '',
      projectLocation: '',
      application: '',
      additionalRequirements: '',
    },
  });

  useEffect(() => {
    if (selectedGratingType) {
      setValue('gratingType', selectedGratingType);
    }
  }, [selectedGratingType, setValue]);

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
      'I would like to request a quote for MS Gratings – Walkway Panels.',
      '',
      'Customer Details:',
      `Full Name: ${data.fullName.trim()}`,
      `Company Name: ${data.companyName?.trim() || 'Not specified'}`,
      `Phone Number: ${data.phone.trim()}`,
      `Email Address: ${data.email.trim()}`,
      `Project Location: ${data.projectLocation?.trim() || 'Not specified'}`,
      '',
      'Walkway Grating Specifications:',
      `Grating Type: ${data.gratingType}`,
      `Material Grade: ${data.materialGrade}`,
      `Bearing Bar Size: ${data.bearingBarSize?.trim() || 'As per requirement'}`,
      `Bearing Bar Pitch: ${data.bearingBarPitch}`,
      `Cross Bar Spacing: ${data.crossBarSpacing}`,
      `Panel Width: ${data.panelWidth?.trim() || 'As per requirement'}`,
      `Panel Length: ${data.panelLength?.trim() || 'As per requirement'}`,
      `Surface Finish: ${data.surfaceFinish}`,
      `Required Quantity: ${data.quantity?.trim() || 'Subject to confirmation'}`,
      `Application: ${data.application?.trim() || 'Industrial Walkway'}`,
    ];

    if (drawingName) {
      lines.push(`Drawing / File Attached by Customer: ${drawingName} (will share file directly in chat)`);
    }

    lines.push('');
    lines.push('Additional Requirements:');
    lines.push(
      data.additionalRequirements?.trim() ||
        'Please share pricing, availability, and MTC documentation details.'
    );
    lines.push('');
    lines.push('Thank you.');

    const whatsappUrl = `https://wa.me/${ENQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    const win = window.open(whatsappUrl, '_blank');
    const wasBlocked = !win || win.closed || typeof win.closed === 'undefined';

    if (wasBlocked) {
      setPopupBlockedUrl(whatsappUrl);
      return;
    }

    win.opener = null;
    setLastWhatsappUrl(whatsappUrl);
    setSubmitted(true);
    setDrawingName('');
    reset({
      fullName: '',
      companyName: '',
      phone: '',
      email: '',
      gratingType: data.gratingType,
      materialGrade: data.materialGrade,
      bearingBarSize: '',
      bearingBarPitch: data.bearingBarPitch,
      crossBarSpacing: data.crossBarSpacing,
      panelWidth: '',
      panelLength: '',
      surfaceFinish: data.surfaceFinish,
      quantity: '',
      projectLocation: '',
      application: '',
      additionalRequirements: '',
    });

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section
      id="walkway-enquiry"
      className="py-14 sm:py-18 bg-[#F5F6F8] border-y border-[#E2E5E9] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
                PROJECT ENQUIRY
              </span>
              <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight leading-tight mb-3">
                Get a Quote for MS Walkway Gratings
              </h2>
              <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
                Share your clear span, loading requirements, bar configuration, surface finish, and panel dimensions. Our team will assist with pricing and sourcing confirmation.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E5E9] p-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FFF1F2] border border-[#C91820]/25 text-[#C91820] flex items-center justify-center flex-shrink-0">
                  <FaCertificate size={15} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-[#10243A] text-sm">
                    Custom Sizing &amp; GA Drawings
                  </h3>
                  <p className="text-xs text-[#647184] mt-0.5 leading-relaxed">
                    Attach a drawing reference below or share your PDF/CAD layout directly once WhatsApp opens.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2E5E9]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#647184] mb-2.5">
                  Direct Contact Numbers
                </p>
                <div className="space-y-2.5">
                  {companyInfo.contacts.map((contact) => {
                    const telHref = `tel:${contact.phone.replace(/\s/g, '')}`;
                    const waHref = `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`;
                    return (
                      <div
                        key={contact.phone}
                        className="flex items-center justify-between gap-2 bg-[#F5F6F8] rounded-lg px-3 py-2 border border-[#E2E5E9]"
                      >
                        <a
                          href={telHref}
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#10243A] hover:text-[#C91820] transition-colors"
                        >
                          <FaPhoneAlt size={12} className="text-[#C91820]" />
                          <span>{contact.phone}</span>
                        </a>
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${contact.phone}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#10243A] hover:text-[#C91820] transition-colors"
                        >
                          <FaWhatsapp size={15} className="text-[#C91820]" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="bg-white rounded-2xl border border-[#E2E5E9] p-5 sm:p-7 shadow-xs space-y-5"
            >
              {popupBlockedUrl && (
                <div className="rounded-xl border border-[#C91820]/30 bg-[#FFF1F2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <HiExclamationCircle size={20} className="text-[#C91820] flex-shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-[#10243A]">
                      <p className="font-bold">Browser blocked the WhatsApp popup.</p>
                      <p className="text-[#647184]">
                        Click the button to send your formatted walkway grating enquiry to +91 94268 77168.
                      </p>
                    </div>
                  </div>
                  <a
                    href={popupBlockedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#C91820] text-white text-xs font-bold whitespace-nowrap hover:bg-[#10243A] transition-colors"
                  >
                    <FaWhatsapp size={15} />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}

              {submitted && !popupBlockedUrl && (
                <div className="rounded-xl border border-[#10243A]/20 bg-[#F5F6F8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <HiCheckCircle size={20} className="text-[#C91820] flex-shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-[#10243A]">
                      <p className="font-bold">Walkway Enquiry Opened in WhatsApp</p>
                      <p className="text-[#647184]">
                        Your details have been formatted for +91 94268 77168. Attach any PDF/CAD layout directly in the WhatsApp chat if needed.
                      </p>
                    </div>
                  </div>
                  {lastWhatsappUrl && (
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#10243A] text-[#10243A] text-xs font-semibold hover:bg-[#10243A] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <FaWhatsapp size={14} />
                      <span>Re-open Chat</span>
                    </a>
                  )}
                </div>
              )}

              {/* 1. Customer Details */}
              <div>
                <h3 className="font-display font-bold text-[#10243A] text-sm uppercase tracking-wider mb-3 pb-2 border-b border-[#E2E5E9]">
                  1. Contact &amp; Project Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="wk-name" className={labelBaseClass}>
                      Full Name <span className="text-[#C91820]">*</span>
                    </label>
                    <input
                      id="wk-name"
                      type="text"
                      placeholder="Your full name"
                      className={inputBaseClass}
                      {...register('fullName', {
                        required: 'Full name is required',
                        validate: (v) => v.trim().length > 0 || 'Full name is required',
                      })}
                    />
                    {errors.fullName && (
                      <p className="text-[#C91820] text-xs mt-1">{errors.fullName.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="wk-company" className={labelBaseClass}>
                      Company Name
                    </label>
                    <input
                      id="wk-company"
                      type="text"
                      placeholder="Company / contractor name"
                      className={inputBaseClass}
                      {...register('companyName')}
                    />
                  </div>

                  <div>
                    <label htmlFor="wk-phone" className={labelBaseClass}>
                      Phone Number <span className="text-[#C91820]">*</span>
                    </label>
                    <input
                      id="wk-phone"
                      type="tel"
                      placeholder="+91 98XXX XXXXX"
                      className={inputBaseClass}
                      {...register('phone', {
                        required: 'Phone number is required',
                        validate: validateIndianMobile,
                      })}
                    />
                    {errors.phone && (
                      <p className="text-[#C91820] text-xs mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="wk-email" className={labelBaseClass}>
                      Email Address <span className="text-[#C91820]">*</span>
                    </label>
                    <input
                      id="wk-email"
                      type="email"
                      placeholder="name@company.com"
                      className={inputBaseClass}
                      {...register('email', {
                        required: 'Email address is required',
                        validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address',
                      })}
                    />
                    {errors.email && (
                      <p className="text-[#C91820] text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="wk-location" className={labelBaseClass}>
                      Project Location
                    </label>
                    <input
                      id="wk-location"
                      type="text"
                      placeholder="City / GIDC / State"
                      className={inputBaseClass}
                      {...register('projectLocation')}
                    />
                  </div>

                  <div>
                    <label htmlFor="wk-application" className={labelBaseClass}>
                      Application
                    </label>
                    <input
                      id="wk-application"
                      type="text"
                      placeholder="e.g. Elevated walkway, platform, catwalk"
                      className={inputBaseClass}
                      {...register('application')}
                    />
                  </div>
                </div>
              </div>

              {/* 2. Walkway Panel Specifications */}
              <div>
                <h3 className="font-display font-bold text-[#10243A] text-sm uppercase tracking-wider mb-3 pb-2 border-b border-[#E2E5E9]">
                  2. Walkway Grating Specifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="wk-type" className={labelBaseClass}>
                      Grating Type
                    </label>
                    <select id="wk-type" className={inputBaseClass} {...register('gratingType')}>
                      {WALKWAY_GRATING_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="wk-grade" className={labelBaseClass}>
                      Material Grade
                    </label>
                    <select id="wk-grade" className={inputBaseClass} {...register('materialGrade')}>
                      {MATERIAL_GRADES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="wk-bar-size" className={labelBaseClass}>
                      Bearing Bar Size
                    </label>
                    <input
                      id="wk-bar-size"
                      type="text"
                      placeholder="e.g. 25×3 mm, 32×5 mm, Custom"
                      className={inputBaseClass}
                      {...register('bearingBarSize')}
                    />
                  </div>

                  <div>
                    <label htmlFor="wk-pitch" className={labelBaseClass}>
                      Bearing Bar Pitch
                    </label>
                    <select id="wk-pitch" className={inputBaseClass} {...register('bearingBarPitch')}>
                      {BEARING_BAR_PITCHES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="wk-crossbar" className={labelBaseClass}>
                      Cross Bar Spacing
                    </label>
                    <select
                      id="wk-crossbar"
                      className={inputBaseClass}
                      {...register('crossBarSpacing')}
                    >
                      {CROSS_BAR_SPACINGS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="wk-finish" className={labelBaseClass}>
                      Surface Finish
                    </label>
                    <select id="wk-finish" className={inputBaseClass} {...register('surfaceFinish')}>
                      {SURFACE_FINISHES.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="wk-width" className={labelBaseClass}>
                      Panel Width
                    </label>
                    <input
                      id="wk-width"
                      type="text"
                      placeholder="e.g. 900 mm / 1000 mm / Custom"
                      className={inputBaseClass}
                      {...register('panelWidth')}
                    />
                  </div>

                  <div>
                    <label htmlFor="wk-length" className={labelBaseClass}>
                      Panel Length
                    </label>
                    <input
                      id="wk-length"
                      type="text"
                      placeholder="e.g. 2400 mm / 6000 mm / Custom"
                      className={inputBaseClass}
                      {...register('panelLength')}
                    />
                  </div>

                  <div>
                    <label htmlFor="wk-qty" className={labelBaseClass}>
                      Required Quantity
                    </label>
                    <input
                      id="wk-qty"
                      type="text"
                      placeholder="e.g. 50 Panels / 180 Sq. m"
                      className={inputBaseClass}
                      {...register('quantity')}
                    />
                  </div>
                </div>
              </div>

              {/* 3. Custom Drawing Reference & Message */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="wk-drawing-file" className={labelBaseClass}>
                    Optional Drawing Reference (PDF / DWG / Image — noted in WhatsApp message)
                  </label>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E2E5E9] bg-[#F5F6F8] hover:border-[#C91820] text-xs font-semibold text-[#10243A] cursor-pointer transition-colors self-start">
                      <HiPaperClip size={15} className="text-[#C91820]" />
                      <span>Select Drawing File</span>
                      <input
                        id="wk-drawing-file"
                        type="file"
                        accept=".pdf,.dwg,.dxf,.png,.jpg,.jpeg"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          setDrawingName(file ? file.name : '');
                        }}
                      />
                    </label>
                    <span className="text-xs text-[#647184]">
                      {drawingName
                        ? `Selected: ${drawingName} (remember to attach file in WhatsApp chat after opening)`
                        : 'Optional — you can also send your CAD/PDF layout directly inside WhatsApp.'}
                    </span>
                  </div>
                </div>

                <div>
                  <label htmlFor="wk-notes" className={labelBaseClass}>
                    Additional Requirements
                  </label>
                  <textarea
                    id="wk-notes"
                    rows={3}
                    placeholder="Mention clear support span, UDL or concentrated load, cutouts, kick plates, fixing clips, or custom dimensions..."
                    className={inputBaseClass}
                    {...register('additionalRequirements')}
                  />
                </div>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#C91820] hover:bg-[#10243A] text-white font-bold text-sm shadow-xs transition-colors duration-200 cursor-pointer disabled:opacity-60"
                >
                  <FaWhatsapp size={17} />
                  <span>Request a Quote</span>
                  <HiArrowRight size={15} />
                </button>
                <p className="text-[11px] text-[#647184]">
                  Opens a formatted WhatsApp message addressed to +91 94268 77168.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
