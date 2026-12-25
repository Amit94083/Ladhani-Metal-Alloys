import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowRight,
  HiArrowLeft,
  HiChevronDown,
  HiXMark,
  HiMagnifyingGlassPlus,
} from 'react-icons/hi2';
import {
  FaCertificate,
  FaCheckDouble,
  FaClipboardCheck,
  FaFlask,
  FaRulerCombined,
  FaShieldAlt,
  FaWhatsapp,
  FaBoxes,
  FaHandshake,
  FaLayerGroup,
} from 'react-icons/fa';
import {
  LuCheck,
  LuArrowDown,
  LuShieldCheck,
  LuLayers,
  LuRuler,
  LuScale,
  LuWrench,
  LuPaintBucket,
} from 'react-icons/lu';
import ProductBreadcrumb from '@/components/products/ProductBreadcrumb';
import WalkwayConstructionDiagram from '@/components/products/WalkwayConstructionDiagram';
import MsWalkwayQuoteForm from '@/components/products/MsWalkwayQuoteForm';
import {
  WALKWAY_HERO,
  WALKWAY_TYPES,
  WALKWAY_COMPONENTS_GUIDE,
  WALKWAY_SPECIFICATIONS,
  LOAD_SELECTION_FACTORS,
  LOAD_CONCEPTS,
  WALKWAY_SURFACE_FINISHES,
  WALKWAY_SYSTEM_COMPONENTS,
  WALKWAY_APPLICATIONS,
  WALKWAY_MECHANICAL_TABLE,
  WALKWAY_QUALITY_POINTS,
  WHY_LADHANI_WALKWAY,
  WALKWAY_GALLERY,
  WALKWAY_FAQS,
} from '@/data/msWalkwayData';

const SEO_TITLE = 'MS Gratings Walkway Panels Supplier | Ladhani Metal Alloys';
const SEO_DESCRIPTION =
  'Explore Mild Steel Grating Walkway Panels from Ladhani Metal Alloys. Discover industrial flooring, galvanized gratings, serrated panels, stair treads and custom sourcing options.';

const QUALITY_ICONS = [
  FaCheckDouble,
  FaRulerCombined,
  FaClipboardCheck,
  FaCertificate,
  FaShieldAlt,
  FaFlask,
];

const WHY_ICONS = [
  FaShieldAlt,
  FaBoxes,
  FaRulerCombined,
  FaLayerGroup,
  FaCertificate,
  FaHandshake,
];

export default function MsWalkwayPanelsPage({ scrollTo }) {
  const [selectedGratingType, setSelectedGratingType] = useState('Plain MS Walkway Gratings');
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);

  const whatsappDirectUrl = useMemo(() => {
    const msg =
      'Hello Ladhani Metal Alloys, I would like to enquire about MS Gratings – Walkway Panels (dimensions, grade, finish, and pricing).';
    return `https://wa.me/919426877168?text=${encodeURIComponent(msg)}`;
  }, []);

  // SEO Title, Meta Description & Structured Data (Product + FAQPage JSON-LD)
  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';

    document.title = SEO_TITLE;
    if (metaDesc) {
      metaDesc.setAttribute('content', SEO_DESCRIPTION);
    }

    const productSchema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'MS Gratings – Walkway Panels',
      category: 'Mild Steel Products',
      material: 'Mild Steel (IS 2062 structural steel)',
      description: SEO_DESCRIPTION,
      brand: {
        '@type': 'Brand',
        name: 'Ladhani Metal Alloys',
      },
      manufacturer: {
        '@type': 'Organization',
        name: 'Ladhani Metal Alloys',
      },
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: WALKWAY_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    };

    const productScript = document.createElement('script');
    productScript.type = 'application/ld+json';
    productScript.id = 'ld-product-ms-walkway';
    productScript.textContent = JSON.stringify(productSchema);

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.id = 'ld-faq-ms-walkway';
    faqScript.textContent = JSON.stringify(faqSchema);

    document.head.appendChild(productScript);
    document.head.appendChild(faqScript);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      document.getElementById('ld-product-ms-walkway')?.remove();
      document.getElementById('ld-faq-ms-walkway')?.remove();
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    if (!lightboxItem) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  const scrollToElement = useCallback(
    (elementId) => {
      const el = document.getElementById(elementId);
      if (!el) return;
      if (scrollTo) {
        scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [scrollTo]
  );

  const handleEnquireType = useCallback(
    (typeTitle) => {
      if (typeTitle) setSelectedGratingType(typeTitle);
      scrollToElement('walkway-enquiry');
    },
    [scrollToElement]
  );

  return (
    <main className="bg-white min-h-screen text-[#10243A]">
      {/* ─── SECTION 2: HERO SECTION ─── */}
      <section className="relative w-full min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex items-end bg-[#10243A] text-white pt-28 pb-12 sm:pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-no-repeat bg-cover bg-center"
          style={{ backgroundImage: `url("${WALKWAY_HERO.image}")` }}
        />
        <img
          src={WALKWAY_HERO.image}
          alt="Industrial Mild Steel Grating Walkway Panels supplied by Ladhani Metal Alloys"
          className="sr-only"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(16,36,58,0.96) 0%, rgba(16,36,58,0.86) 50%, rgba(16,36,58,0.52) 80%, rgba(16,36,58,0.34) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,36,58,0.35) 0%, rgba(16,36,58,0.90) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-5 [&_ol]:text-white/75 [&_a:hover]:text-white [&_span]:text-white">
            <ProductBreadcrumb items={WALKWAY_HERO.breadcrumbs} />
          </div>

          <div className="max-w-3xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-md bg-[#C91820] text-white mb-3">
              {WALKWAY_HERO.eyebrow}
            </span>

            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
              {WALKWAY_HERO.title}
            </h1>

            <p className="mt-2.5 text-base sm:text-xl font-display font-semibold text-white/95">
              {WALKWAY_HERO.subheading}
            </p>

            <div className="mt-3 space-y-2 text-white/85 text-sm sm:text-base leading-relaxed max-w-2xl">
              {WALKWAY_HERO.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* 5 Highlights */}
            <div className="mt-6 flex flex-wrap gap-2.5 max-w-3xl">
              {WALKWAY_HERO.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 text-xs font-medium text-white bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 backdrop-blur-xs"
                >
                  <LuCheck
                    size={14}
                    className="text-[#C91820] bg-white rounded-full p-0.5 flex-shrink-0"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            {/* 3 Hero Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToElement('walkway-enquiry')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#C91820] hover:bg-white hover:text-[#10243A] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <HiArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => scrollToElement('walkway-specs')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm backdrop-blur-xs transition-colors cursor-pointer"
              >
                <span>View Specifications</span>
                <LuArrowDown size={15} />
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#10243A] hover:bg-[#C91820] text-white border border-white/30 font-semibold text-sm transition-colors"
              >
                <FaWhatsapp size={16} />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 3: PRODUCT OVERVIEW ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-4">
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820]">
                PRODUCT OVERVIEW
              </span>
              <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight">
                Mild Steel Grating Walkway Panels
              </h2>
              <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
                MS grating walkway panels are open-grid flooring systems manufactured using parallel load-bearing steel bars connected by perpendicular cross bars.
              </p>
              <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
                The bearing bars carry the primary applied loads and transfer them to the supporting structure. Cross bars maintain the spacing and stability of the grating assembly.
              </p>
              <p className="text-[#10243A] text-xs sm:text-sm font-medium bg-[#F5F6F8] border-l-4 border-[#C91820] rounded-r-lg p-4 leading-relaxed">
                Actual load performance depends on bearing bar dimensions, unsupported span, bar spacing, steel grade, support beam conditions, and the type of loading applied.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E5E9] bg-[#F5F6F8] p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#FFF1F2] border border-[#C91820]/25 text-[#C91820] flex items-center justify-center flex-shrink-0">
                    <LuLayers size={19} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#10243A] text-base">
                      Functional Walkway Benefits
                    </h3>
                    <p className="text-xs text-[#647184]">Why open-grid gratings outperform solid decking</p>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {[
                    'Strong industrial flooring across elevated spans',
                    'Continuous drainage and open air ventilation',
                    'Natural light transmission to levels below',
                    'Reduced accumulation of water and debris compared with solid flooring',
                    'Practical access for plant maintenance and inspection',
                    'Customizable panel configurations to suit steelwork layouts',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#C91820] flex-shrink-0 mt-2"
                        aria-hidden="true"
                      />
                      <span className="text-[#647184] leading-snug">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: TYPES OF WALKWAY GRATING PANELS (2-COL DESKTOP) ─── */}
      <section className="py-14 sm:py-18 bg-[#F5F6F8] border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              WALKWAY CONFIGURATIONS
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-3">
              Types of Walkway Grating Panels
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Standard profiles are maintained for regular supply, while serrated, galvanized, painted, heavy-duty, and drawing-based custom walkway panels are arranged on order subject to project requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WALKWAY_TYPES.map((item) => (
              <div
                key={item.code}
                className="group bg-white rounded-2xl border border-[#E2E5E9] hover:border-[#C91820] overflow-hidden flex flex-col sm:flex-row md:flex-col xl:flex-row transition-all duration-200 hover:shadow-md min-w-0"
              >
                <div className="relative w-full sm:w-48 md:w-full xl:w-52 aspect-[4/3] sm:aspect-auto md:aspect-[16/9] xl:aspect-auto sm:min-h-full md:min-h-0 xl:min-h-full bg-[#F5F6F8] overflow-hidden flex-shrink-0 border-b sm:border-b-0 sm:border-r md:border-b md:border-r-0 xl:border-b-0 xl:border-r border-[#E2E5E9]">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[160px] flex flex-col items-center justify-center p-4 bg-[#10243A]/5 text-center">
                      <div className="w-11 h-11 rounded-xl bg-[#FFF1F2] border border-[#C91820]/25 text-[#C91820] flex items-center justify-center mb-2">
                        <LuPaintBucket size={20} />
                      </div>
                      <span className="text-[11px] font-bold text-[#10243A]">
                        {item.noPhotoLabel}
                      </span>
                    </div>
                  )}
                  <span className="absolute top-3 left-3 inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#10243A] text-white font-display font-bold text-xs shadow-xs">
                    {item.code}
                  </span>
                </div>

                <div className="p-5 flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                          item.supplyStatus.includes('Stock')
                            ? 'bg-[#C91820] text-white'
                            : 'bg-[#F5F6F8] text-[#10243A] border border-[#E2E5E9]'
                        }`}
                      >
                        {item.supplyStatus}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-[#10243A] text-lg leading-snug mb-2 group-hover:text-[#C91820] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[#647184] text-xs sm:text-sm leading-relaxed mb-3">
                      {item.desc}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium text-[#10243A] bg-[#F5F6F8] border border-[#E2E5E9] rounded-md px-2.5 py-1.5 mb-3">
                      {item.meta}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleEnquireType(item.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C91820] hover:text-[#10243A] transition-colors cursor-pointer"
                    >
                      <span>Request Quote for {item.title}</span>
                      <HiArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: TECHNICAL CONSTRUCTION & LABELLED DIAGRAM ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              ENGINEERING ANATOMY
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-3">
              Technical Construction of a Walkway Grating Panel
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Understanding bearing bar direction, bar depth/thickness, transverse pitches, edge banding, and fixing clips helps match each panel cleanly to supporting plant steelwork.
            </p>
          </div>

          <div className="mb-8">
            <WalkwayConstructionDiagram />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WALKWAY_COMPONENTS_GUIDE.map((item, idx) => (
              <div
                key={item.term}
                className="bg-[#F5F6F8] rounded-xl border border-[#E2E5E9] p-4 hover:bg-white hover:border-[#C91820] transition-colors"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#C91820] text-white font-display font-bold text-[10px]">
                    {idx + 1}
                  </span>
                  <h3 className="font-display font-bold text-[#10243A] text-sm sm:text-base">
                    {item.term}
                  </h3>
                </div>
                <p className="text-[#647184] text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 6: TECHNICAL SPECIFICATIONS TABLE ─── */}
      <section id="walkway-specs" className="py-14 sm:py-18 bg-[#F5F6F8] border-b border-[#E2E5E9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl">
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
                SPECIFICATIONS
              </span>
              <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-2">
                Walkway Grating Technical Specifications
              </h2>
              <p className="text-[#647184] text-sm leading-relaxed">
                Indicative industry reference ranges across bar sizes, pitch spacings, surface treatments, and panel dimensions.
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToElement('walkway-enquiry')}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#10243A] bg-white text-[#10243A] hover:bg-[#C91820] hover:border-[#C91820] hover:text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer self-start md:self-auto flex-shrink-0"
            >
              <span>Specify Custom Parameters</span>
              <HiArrowRight size={14} />
            </button>
          </div>

          <div className="bg-white rounded-xl border border-[#E2E5E9] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="bg-[#10243A] text-white text-xs uppercase tracking-wider border-b-2 border-[#C91820]">
                    <th className="py-3.5 px-4 sm:px-5 font-bold w-1/3 sm:w-72">Parameter</th>
                    <th className="py-3.5 px-4 sm:px-5 font-bold">Available Reference Options</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5E9] text-xs sm:text-sm">
                  {WALKWAY_SPECIFICATIONS.map((row, idx) => (
                    <tr key={row.param} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5F6F8]'}>
                      <td className="py-3 px-4 sm:px-5 font-semibold text-[#10243A] whitespace-nowrap">
                        {row.param}
                      </td>
                      <td className="py-3 px-4 sm:px-5 text-[#647184] leading-relaxed">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[#C91820]/25 bg-[#FFF1F2] px-4 py-3 flex items-start gap-3">
            <FaCertificate className="text-[#C91820] flex-shrink-0 mt-0.5" size={15} />
            <p className="text-xs sm:text-sm text-[#10243A] leading-relaxed">
              All dimensions and configurations are indicative reference options. Actual availability and final specifications are subject to material availability, approved drawings and project requirements.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 7: LOAD CAPACITY AND DESIGN CONSIDERATIONS ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              LOAD &amp; SPAN ENGINEERING
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-3">
              Engineered for Your Application
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Safe walkway performance depends on matching grating panel geometry to verified engineering load tables under standards such as <strong>ANSI/NAAMM MBG 531</strong> (standard duty), <strong>MBG 532</strong> (heavy duty), and <strong>BS 4592</strong>, rather than generic load claims.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Selection Factors Card */}
            <div className="lg:col-span-5 bg-[#F5F6F8] rounded-2xl border border-[#E2E5E9] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#10243A] text-white flex items-center justify-center flex-shrink-0">
                  <LuScale size={19} />
                </div>
                <h3 className="font-display font-bold text-[#10243A] text-base sm:text-lg">
                  Grating Selection Factors
                </h3>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm mb-6">
                {LOAD_SELECTION_FACTORS.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C91820] flex-shrink-0 mt-2" />
                    <span className="text-[#647184] leading-snug">{f}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => scrollToElement('walkway-enquiry')}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C91820] hover:bg-[#10243A] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <span>Share Your Span and Loading Requirements</span>
                <HiArrowRight size={15} />
              </button>
            </div>

            {/* 4 Engineering Concept Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LOAD_CONCEPTS.map((c) => (
                <div
                  key={c.title}
                  className="bg-white rounded-xl border border-[#E2E5E9] p-5 hover:border-[#C91820] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display font-bold text-[#10243A] text-base mb-2">
                      {c.title}
                    </h3>
                    <p className="text-[#647184] text-xs sm:text-sm leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 8: SURFACE FINISHES ─── */}
      <section className="py-14 sm:py-18 bg-[#F5F6F8] border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              COATING &amp; CORROSION PROTECTION
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-3">
              Walkway Grating Surface Finishes
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Available surface finishes for indoor walkways, process environments, and corrosive outdoor exposure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WALKWAY_SURFACE_FINISHES.map((fin) => (
              <div
                key={fin.code}
                className="bg-white rounded-xl border border-[#E2E5E9] overflow-hidden flex flex-col hover:border-[#C91820] transition-colors shadow-xs"
              >
                <div className="relative aspect-[4/3] w-full bg-[#F5F6F8] overflow-hidden">
                  <img
                    src={fin.image}
                    alt={fin.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#10243A] text-white font-display font-bold text-xs">
                    {fin.code}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C91820] mb-1">
                    {fin.tag}
                  </span>
                  <h3 className="font-display font-bold text-[#10243A] text-lg mb-2">
                    {fin.title}
                  </h3>
                  <p className="text-[#647184] text-xs sm:text-sm leading-relaxed">
                    {fin.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#647184] leading-relaxed">
            <strong>Standards &amp; Coating Mass Note:</strong> Hot-dip galvanizing specifications commonly reference <strong>IS 4759</strong>, <strong>IS 2629</strong>, and <strong>ASTM A123</strong> where specified. Exact zinc coating mass (g/m²) or coating thickness is governed by actual ordered product specifications and verified inspection documentation.
          </p>
        </div>
      </section>

      {/* ─── SECTION 9: WALKWAY SYSTEM COMPONENTS AND ACCESSORIES (12 ITEMS) ─── */}
      <section className="py-14 sm:py-18 bg-[#10243A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded bg-[#C91820] text-white mb-3">
              COMPONENTS &amp; HARDWARE
            </span>
            <h2 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-tight mb-2">
              Walkway System Components &amp; Accessories
            </h2>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              Compatible grating panels, stair treads, nosing bars, clips, bolts, frames, and perimeter accessories. All accessories and complete walkway assemblies are supplied subject to project specifications and availability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WALKWAY_SYSTEM_COMPONENTS.map((comp) => (
              <div
                key={comp.title}
                className="group bg-white rounded-xl border border-[#E2E5E9] hover:border-[#C91820] overflow-hidden flex flex-col transition-all duration-200"
              >
                <div className="relative aspect-[4/3] w-full bg-[#F5F6F8] overflow-hidden">
                  {comp.image ? (
                    <img
                      src={comp.image}
                      alt={comp.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-[#F5F6F8] text-center">
                      <div className="w-11 h-11 rounded-xl bg-[#FFF1F2] border border-[#C91820]/25 text-[#C91820] flex items-center justify-center mb-2">
                        <LuWrench size={20} />
                      </div>
                      <span className="text-[11px] font-bold text-[#10243A]">
                        {comp.noPhotoLabel}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-[#10243A] text-sm sm:text-base mb-1.5 group-hover:text-[#C91820] transition-colors">
                    {comp.title}
                  </h3>
                  <p className="text-[#647184] text-xs leading-relaxed">
                    {comp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 10: APPLICATIONS (12 ITEMS) ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              INDUSTRIAL APPLICATIONS
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-3">
              Where MS Walkway Gratings Are Installed
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Deployed across industrial facilities, utilities, storage sites, and heavy engineering infrastructure requiring safe elevated and ground-level access.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WALKWAY_APPLICATIONS.map((app) => (
              <div
                key={app.title}
                className="group bg-[#F5F6F8] rounded-xl border border-[#E2E5E9] hover:bg-white hover:border-[#C91820] overflow-hidden flex flex-col transition-all duration-200"
              >
                <div className="aspect-[4/3] w-full bg-white overflow-hidden">
                  <img
                    src={app.image}
                    alt={`${app.title} — Mild Steel Grating Walkway application`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-[#10243A] text-sm sm:text-base mb-1.5 group-hover:text-[#C91820] transition-colors">
                    {app.title}
                  </h3>
                  <p className="text-[#647184] text-xs leading-relaxed">
                    {app.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 11: MATERIAL GRADES AND QUALITY ─── */}
      <section className="py-14 sm:py-18 bg-[#F5F6F8] border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-4xl mb-8">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              GRADES &amp; QUALITY ASSURANCE
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-3">
              Structural Steel Grades &amp; Inspection Standards
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Common Mild Steel walkway panels are specified in <strong>IS 2062 E250</strong>, <strong>IS 2062 E275</strong>, or <strong>IS 2062 E350</strong>. Structural grade selection depends on unsupported span, required design loads, and project engineering specifications.
            </p>
          </div>

          {/* IS 2062:2011 Mechanical Table */}
          <div className="bg-white rounded-xl border border-[#E2E5E9] overflow-hidden shadow-xs mb-6">
            <div className="px-4 sm:px-5 py-3 bg-[#10243A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-xs font-bold uppercase tracking-wider">
                IS 2062:2011 Mechanical Properties (Table 2 Reference)
              </span>
              <span className="text-[11px] text-white/75">
                Thickness-dependent minimum yield stress per grade
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-[#10243A]/95 text-white text-[11px] uppercase tracking-wider border-b-2 border-[#C91820]">
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Grade</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Sub-Qualities</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Tensile Strength Min (R<sub>m</sub>)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Yield Min (&lt; 20 mm)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Yield Min (20–40 mm)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Yield Min (&gt; 40 mm)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Elongation Min</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5E9] text-xs">
                  {WALKWAY_MECHANICAL_TABLE.map((row, idx) => (
                    <tr key={row.grade} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5F6F8]'}>
                      <td className="py-3 px-4 font-bold text-[#10243A] whitespace-nowrap">{row.grade}</td>
                      <td className="py-3 px-4 text-[#647184] whitespace-nowrap">{row.qualities}</td>
                      <td className="py-3 px-4 font-semibold text-[#10243A] whitespace-nowrap">{row.tensileMin}</td>
                      <td className="py-3 px-4 font-semibold text-[#C91820] whitespace-nowrap">{row.yieldUnder20}</td>
                      <td className="py-3 px-4 text-[#10243A] whitespace-nowrap">{row.yield20To40}</td>
                      <td className="py-3 px-4 text-[#647184] whitespace-nowrap">{row.yieldOver40}</td>
                      <td className="py-3 px-4 font-semibold text-[#10243A] whitespace-nowrap">{row.elongationMin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs text-[#647184] italic mb-8">
            Actual mechanical properties and heat chemistry are verified on the originating Mill Test Certificate for the supplied grade and section thickness.
          </p>

          {/* ISO 9001:2015 Company Credential Banner */}
          <div className="rounded-2xl bg-[#10243A] text-white p-6 sm:p-8 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#C91820] text-white flex items-center justify-center flex-shrink-0">
                <LuShieldCheck size={24} />
              </div>
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-white text-[#10243A] mb-1.5">
                  Company Quality Management System
                </span>
                <h3 className="font-display font-bold text-white text-lg sm:text-xl">
                  ISO 9001:2015 Certified Company — Ladhani Metal Alloys
                </h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed mt-1 max-w-2xl">
                  Ladhani Metal Alloys is an ISO 9001:2015 certified company reflecting our quality management processes across sourcing, verification, and dispatch. Traceable Mill Test Certificates and inspection documentation are arranged per order requirements.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WALKWAY_QUALITY_POINTS.map((qp, idx) => {
              const Icon = QUALITY_ICONS[idx % QUALITY_ICONS.length];
              return (
                <div
                  key={qp.title}
                  className="bg-white rounded-xl border border-[#E2E5E9] p-5 hover:border-[#C91820] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#FFF1F2] border border-[#C91820]/20 text-[#C91820] flex items-center justify-center mb-3">
                    <Icon size={17} />
                  </div>
                  <h4 className="font-display font-bold text-[#10243A] text-base mb-1.5">
                    {qp.title}
                  </h4>
                  <p className="text-[#647184] text-xs sm:text-sm leading-relaxed">
                    {qp.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SECTION 12: WHY CHOOSE LADHANI METAL ALLOYS? ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              TRUSTED SUPPLY PARTNER
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight">
              Why Choose Ladhani Metal Alloys?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_LADHANI_WALKWAY.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="bg-[#F5F6F8] rounded-xl border border-[#E2E5E9] p-5 sm:p-6 hover:bg-white hover:border-[#C91820] transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#10243A] text-white flex items-center justify-center mb-4">
                    <Icon size={17} />
                  </div>
                  <h3 className="font-display font-bold text-[#10243A] text-base mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[#647184] text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SECTION 13: PRODUCT IMAGE GALLERY (8 PHOTOS) ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              PRODUCT GALLERY
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-2">
              Walkway Grating Panels &amp; Accessories Visual Showcase
            </h2>
            <p className="text-[#647184] text-sm leading-relaxed">
              Inspect surface finishes, bearing-bar geometry, stair tread nosings, and fixing clips. Click any image to view enlarged.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WALKWAY_GALLERY.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left bg-[#F5F6F8] rounded-xl border border-[#E2E5E9] hover:border-[#C91820] overflow-hidden flex flex-col transition-all duration-200 hover:shadow-md cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full bg-white overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.caption}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#10243A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs"
                  >
                    <HiMagnifyingGlassPlus size={16} />
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-[#10243A] text-sm mb-1 group-hover:text-[#C91820] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[#647184] text-xs leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#10243A]/90 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E2E5E9]"
          >
            <div className="px-5 py-3.5 bg-[#10243A] text-white flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-white/75">{lightboxItem.caption}</p>
              </div>
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setLightboxItem(null)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#C91820] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <HiXMark size={18} />
              </button>
            </div>
            <div className="bg-[#F5F6F8] max-h-[75vh] overflow-hidden flex items-center justify-center">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-auto max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* ─── SECTION 14: ENQUIRY FORM ─── */}
      <MsWalkwayQuoteForm selectedGratingType={selectedGratingType} />

      {/* ─── SECTION 15: FREQUENTLY ASKED QUESTIONS (14 FAQs) ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-8">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight">
              MS Gratings – Walkway Panels FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {WALKWAY_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-[#E2E5E9] bg-[#F5F6F8]/50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-semibold text-[#10243A] text-sm sm:text-base cursor-pointer hover:text-[#C91820] transition-colors bg-white"
                  >
                    <span>
                      {idx + 1}. {item.q}
                    </span>
                    <HiChevronDown
                      size={18}
                      className={`flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C91820]' : 'text-[#647184]'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-3 text-[#647184] text-xs sm:text-sm leading-relaxed border-t border-[#E2E5E9] bg-[#F5F6F8]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CONNECTED MILD STEEL NAVIGATION ─── */}
      <section className="py-12 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-1">
              MILD STEEL RANGE
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-xl sm:text-2xl tracking-tight">
              Explore More Mild Steel Grating &amp; Structural Products
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/products/mild-steel/ms-gratings"
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-white border border-[#E2E5E9] hover:border-[#C91820] text-[#10243A] hover:text-[#C91820] text-xs sm:text-sm font-bold transition-colors"
            >
              <HiArrowLeft size={14} />
              <span>All MS Gratings</span>
            </Link>
            <Link
              to="/products/mild-steel"
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#10243A] hover:bg-[#C91820] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <span>Mild Steel Category</span>
              <HiArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
