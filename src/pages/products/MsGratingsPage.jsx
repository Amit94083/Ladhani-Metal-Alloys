import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowRight,
  HiArrowLeft,
  HiChevronDown,
  HiCheckCircle,
} from 'react-icons/hi2';
import {
  FaCertificate,
  FaCheckDouble,
  FaClipboardCheck,
  FaFlask,
  FaLayerGroup,
  FaRulerCombined,
  FaShieldAlt,
  FaPhoneAlt,
} from 'react-icons/fa';
import {
  LuShieldCheck,
  LuCheck,
  LuArrowDown,
  LuRuler,
  LuLayers,
  LuWrench,
} from 'react-icons/lu';
import ProductBreadcrumb from '@/components/products/ProductBreadcrumb';
import MsGratingsQuoteForm from '@/components/products/MsGratingsQuoteForm';
import { companyInfo } from '@/data/navigation';
import {
  MS_GRATINGS_HERO,
  MS_GRATINGS_TYPES,
  MS_GRATINGS_SPECIFICATIONS,
  MS_GRATINGS_GRADES_OVERVIEW,
  MS_GRATINGS_MECHANICAL_PROPERTIES,
  MS_GRATINGS_CHEMICAL_COMPOSITION,
  MS_GRATINGS_SURFACE_FINISHES,
  MS_GRATINGS_AVAILABLE_FORMS,
  MS_GRATINGS_APPLICATIONS,
  MS_GRATINGS_QUALITY_PILLARS,
  MS_GRATINGS_FAQS,
} from '@/data/msGratingsData';

const SEO_TITLE = 'Mild Steel Gratings Supplier | MS Gratings – Ladhani Metal Alloys';
const SEO_DESCRIPTION =
  'Explore Mild Steel Gratings at Ladhani Metal Alloys. Discover plain, serrated, welded and heavy-duty MS gratings for industrial platforms, walkways, stair treads and drainage applications.';

const QUALITY_ICONS = [
  FaCheckDouble,
  FaClipboardCheck,
  FaCertificate,
  FaRulerCombined,
  FaFlask,
  FaShieldAlt,
];

const RELATED_MILD_STEEL_LINKS = [
  {
    label: 'MS Gratings – Walkway Panels',
    desc: 'Walkway grating specifications, construction diagram, load engineering, and fixing clips.',
    to: '/products/mild-steel/ms-gratings-walkway-panels',
  },
  {
    label: 'Mild Steel (MS) Category',
    desc: 'Browse all Mild Steel bars, structural sections, plates, pipes, and grating solutions.',
    to: '/products/mild-steel',
  },
  {
    label: 'MS Chequered Plate',
    desc: 'Anti-skid IS 3502 raised-pattern plates for industrial ramps & walkways.',
    to: '/products/mild-steel/chequered-plates',
  },
  {
    label: 'MS Angles, Channels & I-Beams',
    desc: 'Structural IS 2062 support framing sections for platforms and grating spans.',
    to: '/products/mild-steel/angles-channels-beams',
  },
];

export default function MsGratingsPage({ scrollTo }) {
  const [selectedGratingType, setSelectedGratingType] = useState('Plain MS Gratings');
  const [openFaq, setOpenFaq] = useState(0);

  // Set exact SEO title and meta description requested for this page
  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';

    document.title = SEO_TITLE;
    if (metaDesc) {
      metaDesc.setAttribute('content', SEO_DESCRIPTION);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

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
      if (typeTitle) {
        setSelectedGratingType(typeTitle);
      }
      scrollToElement('ms-gratings-enquiry');
    },
    [scrollToElement]
  );

  return (
    <main className="bg-white min-h-screen text-[#10243A]">
      {/* ─── SECTION 3: HERO SECTION ─── */}
      <section className="relative w-full min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] flex items-end bg-[#10243A] text-white pt-28 pb-12 sm:pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-no-repeat bg-cover bg-center"
          style={{
            backgroundImage: `url("${MS_GRATINGS_HERO.image}")`,
          }}
        />
        <img
          src={MS_GRATINGS_HERO.image}
          alt="Stacked Mild Steel (MS) bar grating panels supplied by Ladhani Metal Alloys"
          className="sr-only"
        />
        {/* Left-anchored Dark Navy Scrim for clean industrial contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(16,36,58,0.95) 0%, rgba(16,36,58,0.84) 48%, rgba(16,36,58,0.52) 78%, rgba(16,36,58,0.34) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,36,58,0.35) 0%, rgba(16,36,58,0.88) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-5 [&_ol]:text-white/75 [&_a:hover]:text-white [&_span]:text-white">
            <ProductBreadcrumb items={MS_GRATINGS_HERO.breadcrumbs} />
          </div>

          <div className="max-w-3xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-md bg-[#C91820] text-white mb-3">
              {MS_GRATINGS_HERO.eyebrow}
            </span>

            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
              {MS_GRATINGS_HERO.title}
            </h1>

            <p className="mt-2.5 text-base sm:text-xl font-display font-semibold text-white/95">
              {MS_GRATINGS_HERO.subtitle}
            </p>

            <p className="mt-3 text-white/85 text-sm sm:text-base leading-relaxed max-w-2xl">
              {MS_GRATINGS_HERO.description}
            </p>

            {/* 4 Key Hero Highlights */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-2xl">
              {MS_GRATINGS_HERO.highlights.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white bg-white/10 border border-white/20 rounded-lg px-3 py-2 backdrop-blur-xs"
                >
                  <LuCheck size={15} className="text-[#C91820] bg-white rounded-full p-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToElement('ms-gratings-enquiry')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#C91820] hover:bg-[#10243A] hover:border-white border border-[#C91820] text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <HiArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => scrollToElement('ms-gratings-specs')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm backdrop-blur-xs transition-colors cursor-pointer"
              >
                <span>Explore Specifications</span>
                <LuArrowDown size={15} />
              </button>

              <a
                href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#10243A]/70 hover:bg-[#10243A] text-white border border-white/25 font-semibold text-sm transition-colors"
              >
                <FaPhoneAlt size={12} />
                <span>{companyInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: ABOUT MS GRATINGS ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
                OVERVIEW
              </span>
              <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-4">
                What Are Mild Steel Gratings?
              </h2>

              <div className="space-y-4 text-[#647184] text-sm sm:text-base leading-relaxed">
                <p>
                  Mild Steel Gratings are open-grid metal panels manufactured using parallel load-bearing steel bars connected by transverse cross bars. They provide a strong and functional flooring solution while allowing ventilation, light transmission and drainage.
                </p>
                <p>
                  They are commonly used in industrial facilities, manufacturing plants, warehouses, power stations, water treatment plants and infrastructure projects.
                </p>
                <p>
                  Their specifications depend on the required load capacity, unsupported span, bearing bar dimensions, cross bar spacing and installation conditions.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E5E9] bg-[#F5F6F8] p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#FFF1F2] border border-[#C91820]/25 text-[#C91820] flex items-center justify-center flex-shrink-0">
                    <LuRuler size={19} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#10243A] text-base">
                      Key Engineering Selection Factors
                    </h3>
                    <p className="text-xs text-[#647184]">
                      Evaluated before finalizing grating configuration
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-[#10243A]">
                  {[
                    'Required pedestrian, equipment, or vehicular load capacity',
                    'Clear unsupported span between structural steel supports',
                    'Bearing bar depth, thickness, and center-to-center pitch',
                    'Cross bar spacing & surface condition (Plain or Serrated)',
                    'Corrosion exposure & surface finish (Black, Painted, or Galvanized)',
                  ].map((factor) => (
                    <li key={factor} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#C91820] flex-shrink-0 mt-2"
                        aria-hidden="true"
                      />
                      <span className="text-[#647184] leading-snug">{factor}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-[#E2E5E9] flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#10243A]">
                    Need sizing help for your span?
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToElement('ms-gratings-enquiry')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C91820] hover:text-[#10243A] transition-colors cursor-pointer"
                  >
                    <span>Share Span &amp; Load</span>
                    <HiArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: TYPES OF MS GRATINGS (8 CARDS) ─── */}
      <section className="py-14 sm:py-18 bg-[#F5F6F8] border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              GRATING CONFIGURATIONS
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-3">
              Types of Mild Steel (MS) Gratings
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Explore plain, serrated, forge-welded, swage-locked, heavy-duty, stair tread, trench cover, and custom grating configurations. Ready stock focuses on standard reference profiles, while specialized designs are sourced or fabricated on order.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MS_GRATINGS_TYPES.map((item) => (
              <div
                key={item.code}
                className="group bg-white rounded-xl border border-[#E2E5E9] hover:border-[#C91820] overflow-hidden flex flex-col transition-all duration-200 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full bg-[#F5F6F8] overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#10243A] text-white font-display font-bold text-xs shadow-xs">
                    {item.code}
                  </span>
                  <span
                    className={`absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs ${
                      item.supplyStatus.includes('Standard')
                        ? 'bg-[#C91820] text-white'
                        : 'bg-white text-[#10243A] border border-[#E2E5E9]'
                    }`}
                  >
                    {item.supplyStatus}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-[#10243A] text-base sm:text-lg leading-snug mb-2 group-hover:text-[#C91820] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[#647184] text-xs sm:text-sm leading-relaxed mb-3">
                    {item.desc}
                  </p>
                  <p className="text-[11px] font-medium text-[#10243A] bg-[#F5F6F8] border border-[#E2E5E9] rounded-md px-2.5 py-1.5 mb-4">
                    {item.specSummary}
                  </p>

                  <div className="mt-auto pt-3 border-t border-[#E2E5E9]">
                    <button
                      type="button"
                      onClick={() => handleEnquireType(item.title)}
                      className="w-full inline-flex items-center justify-between text-xs font-bold text-[#10243A] hover:text-[#C91820] transition-colors cursor-pointer"
                    >
                      <span>Enquire for {item.title}</span>
                      <HiArrowRight size={14} className="text-[#C91820]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 6: TECHNICAL SPECIFICATIONS TABLE ─── */}
      <section id="ms-gratings-specs" className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl">
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
                TECHNICAL SPECIFICATIONS
              </span>
              <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-2">
                Mild Steel Gratings Indicative Reference Specifications
              </h2>
              <p className="text-[#647184] text-sm leading-relaxed">
                Standard dimensional and fabrication reference ranges for structural Mild Steel grating panels. Custom configurations can be requested to project drawings.
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToElement('ms-gratings-enquiry')}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#10243A] bg-white text-[#10243A] hover:bg-[#C91820] hover:border-[#C91820] hover:text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer self-start md:self-auto flex-shrink-0"
            >
              <span>Request Custom Dimensions</span>
              <HiArrowRight size={14} />
            </button>
          </div>

          <div className="bg-white rounded-xl border border-[#E2E5E9] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-[#10243A] text-white text-xs uppercase tracking-wider border-b-2 border-[#C91820]">
                    <th className="py-3.5 px-4 sm:px-5 font-bold w-1/3 sm:w-72">Parameter</th>
                    <th className="py-3.5 px-4 sm:px-5 font-bold">Indicative Specification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5E9] text-xs sm:text-sm">
                  {MS_GRATINGS_SPECIFICATIONS.map((row, idx) => (
                    <tr key={row.attribute} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5F6F8]'}>
                      <td className="py-3.5 px-4 sm:px-5 font-semibold text-[#10243A] whitespace-nowrap">
                        {row.attribute}
                      </td>
                      <td className="py-3.5 px-4 sm:px-5 text-[#647184] leading-relaxed">
                        {row.details}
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
              <strong>Disclaimer:</strong> Specifications and dimensions are indicative. Final specifications are subject to material availability, approved drawings and project requirements. Need non-standard bar depths, pitches, or panel cutouts?{' '}
              <button
                type="button"
                onClick={() => scrollToElement('ms-gratings-enquiry')}
                className="font-bold text-[#C91820] underline underline-offset-2 hover:text-[#10243A] cursor-pointer"
              >
                Request custom dimensions
              </button>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 7: MATERIAL GRADES & MECHANICAL PROPERTIES (IS 2062:2011) ─── */}
      <section className="py-14 sm:py-18 bg-[#F5F6F8] border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-4xl mb-8">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              STRUCTURAL STEEL STANDARDS
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-3">
              Material Grades &amp; Mechanical Properties (IS 2062:2011)
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Mild Steel grating bearing bars are commonly produced from hot-rolled medium and high-tensile structural steels governed by <strong>IS 2062:2011</strong>. Grade selection depends on span stiffness, point loads, weldability, and project impact requirements across sub-qualities (<strong>A</strong>, <strong>BR</strong>, <strong>B0</strong>, and <strong>C</strong>).
            </p>
          </div>

          {/* Grade Cards: E250, E275, E350 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {MS_GRATINGS_GRADES_OVERVIEW.map((g) => (
              <div
                key={g.grade}
                className="bg-white rounded-xl border border-[#E2E5E9] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-display font-bold text-[#10243A] text-lg">
                      {g.grade}
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#FFF1F2] text-[#C91820] border border-[#C91820]/20">
                      {g.subQualities}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#647184] leading-relaxed mb-3">
                    {g.summary}
                  </p>
                </div>
                <p className="text-[11px] font-semibold text-[#10243A] pt-3 border-t border-[#E2E5E9]">
                  {g.usageNote}
                </p>
              </div>
            ))}
          </div>

          {/* Simple Technical Explanations of Mechanical Terms */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl border border-[#E2E5E9] p-4">
              <h4 className="font-display font-bold text-[#10243A] text-sm mb-1">
                Yield Strength (R<sub>e</sub>)
              </h4>
              <p className="text-xs text-[#647184] leading-relaxed">
                Stress level at which steel begins permanent deformation rather than springing back. Higher yield grades (E275 / E350) support heavier loads over wider grating spans without permanent sagging; specified minimums adjust slightly with section thickness.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-[#E2E5E9] p-4">
              <h4 className="font-display font-bold text-[#10243A] text-sm mb-1">
                Tensile Strength (R<sub>m</sub>)
              </h4>
              <p className="text-xs text-[#647184] leading-relaxed">
                Maximum pulling stress a steel bar withstands before fracture. Under IS 2062:2011 Table 2, minimum ultimate tensile strength increases from 410 MPa (E250) to 430 MPa (E275) and 490 MPa (E350).
              </p>
            </div>
            <div className="bg-white rounded-xl border border-[#E2E5E9] p-4">
              <h4 className="font-display font-bold text-[#10243A] text-sm mb-1">
                Percentage Elongation (A)
              </h4>
              <p className="text-xs text-[#647184] leading-relaxed">
                Measure of steel ductility—how much a test specimen stretches before breaking (gauge length 5.65√S<sub>0</sub>). Adequate elongation ensures bars resist brittle cracking during fabrication, bending, and impact loading.
              </p>
            </div>
          </div>

          {/* Mechanical Properties Table (IS 2062:2011 Table 2) */}
          <div className="bg-white rounded-xl border border-[#E2E5E9] overflow-hidden shadow-xs">
            <div className="px-4 sm:px-5 py-3 bg-[#10243A] text-white border-b border-[#E2E5E9] flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-xs font-bold uppercase tracking-wider">
                IS 2062:2011 — Mechanical Properties (Table 2 Reference)
              </span>
              <span className="text-[11px] text-white/75">
                Thickness-dependent minimum yield stress &amp; minimum elongation
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#10243A]/95 text-white text-[11px] uppercase tracking-wider border-b-2 border-[#C91820]">
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Grade</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Sub-Qualities</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Tensile Strength Min (R<sub>m</sub>)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Yield Min (&lt; 20 mm)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Yield Min (20–40 mm)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Yield Min (&gt; 40 mm)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Elongation Min</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5E9] text-xs">
                  {MS_GRATINGS_MECHANICAL_PROPERTIES.map((row, idx) => (
                    <tr key={row.grade} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5F6F8]'}>
                      <td className="py-3 px-4 font-bold text-[#10243A] whitespace-nowrap">{row.grade}</td>
                      <td className="py-3 px-4 text-[#647184] whitespace-nowrap">{row.qualities}</td>
                      <td className="py-3 px-4 font-semibold text-[#10243A] whitespace-nowrap">{row.tensileMin}</td>
                      <td className="py-3 px-4 font-semibold text-[#C91820] whitespace-nowrap">{row.yieldUnder20}</td>
                      <td className="py-3 px-4 text-[#10243A] whitespace-nowrap">{row.yield20To40}</td>
                      <td className="py-3 px-4 text-[#647184] whitespace-nowrap">{row.yieldOver40}</td>
                      <td className="py-3 px-4 font-semibold text-[#10243A] whitespace-nowrap">{row.elongationMin}</td>
                      <td className="py-3 px-4 text-[#647184] min-w-[220px]">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-3 text-xs text-[#647184] italic">
            Actual material properties are subject to the selected grade and heat-specific Mill Test Certificate.
          </p>
        </div>
      </section>

      {/* ─── SECTION 8: CHEMICAL COMPOSITION TABLE (IS 2062:2011 Table 1) ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-4xl mb-7">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              CHEMICAL LIMITS
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-3">
              IS 2062:2011 Chemical Composition Limits (Ladle Analysis)
            </h2>
            <p className="text-[#647184] text-sm leading-relaxed">
              The table below presents <strong>maximum allowable percentages (% Max by weight)</strong> specified in Table 1 of IS 2062:2011 across sub-qualities A, BR, B0, and C—not fixed nominal ranges. Carbon Equivalent (CE) indicates weldability and crack resistance during forge-welding or fabrication.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#E2E5E9] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#10243A] text-white text-[11px] uppercase tracking-wider border-b-2 border-[#C91820]">
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Grade &amp; Sub-Quality</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Carbon (C)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Manganese (Mn)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Silicon (Si)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Sulphur (S)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Phosphorus (P)</th>
                    <th className="py-3 px-4 font-bold whitespace-nowrap">Carbon Equivalent (CE)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5E9] text-xs">
                  {MS_GRATINGS_CHEMICAL_COMPOSITION.map((row, idx) => (
                    <tr key={row.grade} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5F6F8]'}>
                      <td className="py-2.5 px-4 font-bold text-[#10243A] whitespace-nowrap">{row.grade}</td>
                      <td className="py-2.5 px-4 text-[#647184] whitespace-nowrap">{row.cMax}</td>
                      <td className="py-2.5 px-4 text-[#647184] whitespace-nowrap">{row.mnMax}</td>
                      <td className="py-2.5 px-4 text-[#647184] whitespace-nowrap">{row.siMax}</td>
                      <td className="py-2.5 px-4 text-[#647184] whitespace-nowrap">{row.sMax}</td>
                      <td className="py-2.5 px-4 text-[#647184] whitespace-nowrap">{row.pMax}</td>
                      <td className="py-2.5 px-4 font-semibold text-[#10243A] whitespace-nowrap">{row.ceMax}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#647184]">
            <p>
              <strong>CE Formula (Ladle Analysis):</strong> CE = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15
            </p>
            <p className="italic">
              Note: Exact heat-by-heat chemical values are supplied through the originating Mill Test Certificate (MTC).
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 9: SURFACE FINISHES (3 CARDS) ─── */}
      <section className="py-14 sm:py-18 bg-[#F5F6F8] border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              SURFACE PROTECTION
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-3">
              MS Gratings Surface Finishes
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Select the right finish for your operating environment, maintenance cycle, and fabrication sequence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MS_GRATINGS_SURFACE_FINISHES.map((finish) => (
              <div
                key={finish.number}
                className="bg-white rounded-xl border border-[#E2E5E9] overflow-hidden flex flex-col hover:border-[#C91820] transition-colors shadow-xs"
              >
                <div className="relative aspect-[4/3] w-full bg-[#F5F6F8] overflow-hidden">
                  <img
                    src={finish.image}
                    alt={finish.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded bg-[#10243A] text-white font-display font-bold text-xs">
                    {finish.number}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C91820] mb-1">
                    {finish.standardTag}
                  </span>
                  <h3 className="font-display font-bold text-[#10243A] text-lg mb-2.5">
                    {finish.title}
                  </h3>
                  <p className="text-[#647184] text-xs sm:text-sm leading-relaxed mb-4">
                    {finish.desc}
                  </p>

                  <ul className="mt-auto space-y-2 pt-4 border-t border-[#E2E5E9]">
                    {finish.details.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-[#10243A]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C91820] flex-shrink-0 mt-1.5" />
                        <span className="text-[#647184]">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#647184] leading-relaxed">
            <strong>Galvanizing Reference Note:</strong> Where hot-dip galvanizing is ordered, coating quality and practice follow <strong>IS 4759</strong> and <strong>IS 2629</strong>. Specific zinc coating mass (g/m²) or micron thickness depends on bearing bar thickness and order confirmation rather than a blanket guarantee.
          </p>
        </div>
      </section>

      {/* ─── SECTION 10: AVAILABLE PRODUCT FORMS (9 ITEMS WITH PHOTOS) ─── */}
      <section className="py-14 sm:py-18 bg-[#10243A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded bg-[#C91820] text-white mb-3">
              AVAILABLE FORMS &amp; ACCESSORIES
            </span>
            <h2 className="font-display font-bold text-white text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-2">
              Complete Range of MS Grating Forms
            </h2>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              From ready-size industrial floor panels to fabricated stair treads, trench covers, kick plates, and mounting hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MS_GRATINGS_AVAILABLE_FORMS.map((form) => (
              <div
                key={form.title}
                className="group bg-white rounded-xl border border-[#E2E5E9] overflow-hidden flex flex-col hover:border-[#C91820] transition-all duration-200"
              >
                <div className="relative aspect-[4/3] w-full bg-[#F5F6F8] overflow-hidden">
                  <img
                    src={form.image}
                    alt={`${form.title} supplied by Ladhani Metal Alloys`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#10243A]/90 text-white">
                    {form.badge}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-[#10243A] text-base sm:text-lg mb-1.5 group-hover:text-[#C91820] transition-colors">
                      {form.title}
                    </h3>
                    <p className="text-[#647184] text-xs sm:text-sm leading-relaxed">
                      {form.desc}
                    </p>
                  </div>
                  {form.title === 'Walkway Grating Panels' && (
                    <div className="mt-4 pt-3 border-t border-[#E2E5E9]">
                      <Link
                        to="/products/mild-steel/ms-gratings-walkway-panels"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C91820] hover:text-[#10243A] transition-colors"
                      >
                        <span>Explore Walkway Panels</span>
                        <HiArrowRight size={13} />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 11: APPLICATIONS (10 SECTORS WITH REAL PHOTOS) ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-3xl mb-9">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              INDUSTRIAL APPLICATIONS
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-3">
              Where Mild Steel Gratings Are Used
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Engineered for ventilation, self-cleaning drainage, and dependable foot or equipment load support across heavy industry and civil infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {MS_GRATINGS_APPLICATIONS.map((app) => (
              <div
                key={app.title}
                className="group bg-[#F5F6F8] rounded-xl border border-[#E2E5E9] hover:border-[#C91820] hover:bg-white overflow-hidden flex flex-col min-w-0 transition-all duration-200"
              >
                <div className="aspect-[4/3] w-full bg-white overflow-hidden">
                  <img
                    src={app.image}
                    alt={`${app.title} — Mild Steel Gratings application`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-[#10243A] text-sm leading-snug mb-1.5 group-hover:text-[#C91820] transition-colors">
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

      {/* ─── SECTION 12: QUALITY AND CERTIFICATION ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-8 max-w-3xl">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              QUALITY ASSURANCE
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight mb-2">
              Quality You Can Trust
            </h2>
            <p className="text-[#647184] text-sm sm:text-base leading-relaxed">
              Every consignment of Mild Steel Gratings is verified for structural grade compliance, dimensional accuracy, and project documentation prior to dispatch.
            </p>
          </div>

          {/* ISO 9001:2015 Company QMS Banner */}
          <div className="rounded-2xl border border-[#E2E5E9] bg-[#10243A] text-white p-6 sm:p-8 mb-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#C91820] text-white flex items-center justify-center flex-shrink-0">
                <LuShieldCheck size={24} />
              </div>
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-white text-[#10243A] mb-1.5">
                  Ladhani Metal Alloys
                </span>
                <h3 className="font-display font-bold text-white text-lg sm:text-xl">
                  ISO 9001:2015 Certified Company
                </h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed mt-1 max-w-2xl">
                  Ladhani Metal Alloys operates under an ISO 9001:2015 certified quality management system governing our sourcing, inspection, and dispatch operations. Mill Test Certificates, dimensional inspection, third-party witness testing, and galvanizing records are arranged according to order terms.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToElement('ms-gratings-enquiry')}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#C91820] hover:bg-white hover:text-[#10243A] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer self-start md:self-center flex-shrink-0"
            >
              <span>Request Inspection Details</span>
              <HiArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MS_GRATINGS_QUALITY_PILLARS.map((pillar, idx) => {
              const Icon = QUALITY_ICONS[idx % QUALITY_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="bg-[#F5F6F8] rounded-xl border border-[#E2E5E9] p-5 hover:bg-white hover:border-[#C91820] transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#FFF1F2] border border-[#C91820]/20 text-[#C91820] flex items-center justify-center mb-3.5">
                    <Icon size={17} />
                  </div>
                  <h4 className="font-display font-bold text-[#10243A] text-base mb-1.5">
                    {pillar.title}
                  </h4>
                  <p className="text-[#647184] text-xs sm:text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SECTION 13: CUSTOMER ENQUIRY SECTION ─── */}
      <MsGratingsQuoteForm selectedGratingType={selectedGratingType} />

      {/* ─── SECTION 14: FREQUENTLY ASKED QUESTIONS (12 FAQs) ─── */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E2E5E9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="mb-8">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight">
              Mild Steel Gratings — Technical &amp; Ordering FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {MS_GRATINGS_FAQS.map((item, idx) => {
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

      {/* ─── CONNECTED MILD STEEL PRODUCTS & BACK LINK ─── */}
      <section className="py-14 sm:py-16 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-1.5">
                MILD STEEL CATEGORY
              </span>
              <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl tracking-tight">
                Related Mild Steel (MS) Products
              </h2>
            </div>

            <Link
              to="/products/mild-steel"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#10243A] hover:text-[#C91820] transition-colors"
            >
              <HiArrowLeft size={15} />
              <span>Back to Mild Steel Catalogue</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RELATED_MILD_STEEL_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group bg-white rounded-xl border border-[#E2E5E9] p-5 hover:border-[#C91820] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-display font-bold text-[#10243A] text-sm sm:text-base group-hover:text-[#C91820] transition-colors">
                      {item.label}
                    </span>
                    <HiArrowRight
                      size={15}
                      className="text-[#647184] group-hover:text-[#C91820] group-hover:translate-x-0.5 transition-all flex-shrink-0"
                    />
                  </div>
                  <p className="text-[#647184] text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
