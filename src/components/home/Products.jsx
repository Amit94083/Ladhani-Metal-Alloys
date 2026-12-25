import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';
import {
  LuLayers,
  LuBoxes,
  LuCylinder,
  LuComponent,
  LuShieldCheck,
  LuPanelsTopLeft,
  LuHouse,
  LuCoins,
  LuCable,
  LuPackage,
  LuCircleDot,
} from 'react-icons/lu';
import zincNonFerrousImg from '@/assets/zinc-non-ferrous.jpg';

const SECTION_TO_SLUG = {
  ms: 'mild-steel',
  pipes: 'gp-gi-products',
  alloy: 'alloy-steel',
  stainless: 'stainless-steel',
  copper: 'copper',
  brass: 'brass',
  aluminium: 'aluminium',
  bronze: 'bronze-gun-metal',
  sheets: 'sheets-coils',
  roofing: 'roofing-sheets',
};

const HOMEPAGE_PRODUCT_CARDS = [
  {
    slug: 'stainless-steel',
    title: 'STAINLESS STEEL',
    icon: LuLayers,
    image: '/images/stainless-steel/ss-sheet.png',
    bullets: [
      'SS 304 & SS 316 grades',
      'Sheets, Plates, Bars & Flats',
      'Pipes, Tubes, Fittings & Fasteners',
      'Mill Test Certificates (MTC)',
    ],
  },
  {
    slug: 'mild-steel',
    title: 'MILD STEEL',
    icon: LuBoxes,
    image: '/images/mild-steel/ms-beam-channel.png',
    bullets: [
      'IS 2062 Beams, Channels & Angles',
      'Round, Square, Hex & Bright Bars',
      'MS Pipes, Plates & Chequered Plates',
      'Jindal & TATA sourced stock',
    ],
  },
  {
    slug: 'carbon-steel',
    title: 'CARBON STEEL',
    icon: LuCylinder,
    image: '/images/alloy-steel/en8-en36-en41b.jpg',
    bullets: [
      'EN8 Medium Carbon Bars',
      'IS 2062 & IS 513 Plates & Sheets',
      'Cold Drawn Bright Bars',
      'IS 1239 Industrial Pipes',
    ],
  },
  {
    slug: 'alloy-steel',
    title: 'ALLOY STEEL',
    icon: LuComponent,
    image: '/images/alloy-steel/en24-en19.jpg',
    bullets: [
      'Tool Steels: WPS, D2, O1 / D1',
      'EN24 / EN19 High-Tensile Steel',
      'EN31 Bearing & EN353 Gear Steel',
      'Band-saw cut pieces to size',
    ],
  },
  {
    slug: 'gp-gi-products',
    title: 'GI / GP PRODUCTS',
    icon: LuShieldCheck,
    image: '/images/GP-%20GI%20%20Hot%20Dip%20Pipes/pipe-gi.jpg',
    bullets: [
      'Authorised APL Apollo Make',
      'GP, GI (IS 1239) & HDG Pipes',
      'Heavy zinc corrosion protection',
      'All diameters & wall gauges',
    ],
  },
  {
    slug: 'sheets-coils',
    title: 'SHEETS & COILS',
    icon: LuPanelsTopLeft,
    image: '/images/mild-steel/ms-ss-coil.png',
    bullets: [
      'MS HR Plates (1.6 – 100 mm)',
      'IS 513 Cold-Rolled Sheets',
      'HR, CR & SS Industrial Coils',
      'Jindal & TATA authorised stock',
    ],
  },
  {
    slug: 'roofing-sheets',
    title: 'ROOFING SHEETS',
    icon: LuHouse,
    image: '/images/roofing/durashine-roofing-sheet.jpg',
    bullets: [
      'TATA Durashine Color-Coated',
      'SWASTIK Fiber Cement Roofs',
      'IS 277 GI Corrugated Sheets',
      'PPGI / AZ150 Galvalume Profiles',
    ],
  },
  {
    slug: 'brass',
    title: 'BRASS',
    icon: LuCoins,
    image: '/images/brass/brass-square-hex-rod.jpg',
    bullets: [
      'IS 319 Free Cutting Brass Rods',
      'Round, Square & Hexagonal Bars',
      'IS 2501 Seamless Pipes & Tubes',
      'IS 410 Sheets, Plates & Flats',
    ],
  },
  {
    slug: 'copper',
    title: 'COPPER',
    icon: LuCable,
    image: '/images/Copper/copper-sheet.png',
    bullets: [
      '99.9% ETP Copper Rods (IS 613)',
      'Round, Square & Hex Profiles',
      'IS 1284 HVAC & Plumbing Tubes',
      'IS 3043 Earthing Strips & Rods',
    ],
  },
  {
    slug: 'aluminium',
    title: 'ALUMINIUM',
    icon: LuPackage,
    image: '/images/aluminium/al-plate.jpg',
    bullets: [
      '6061 T6, 6082 & 2014 Plates',
      '1050 / 1100 / 5052 Sheets & Foils',
      'Extruded Channels, Angles & Rods',
      'IS 1285 Round & Square Tubes',
    ],
  },
  {
    slug: 'bronze-gun-metal',
    title: 'BRONZE & GUN METAL',
    icon: LuCircleDot,
    image: '/images/bronze/bronze-bush.jpg',
    bullets: [
      'IS 305 Phosphor & Leaded Bronze',
      'IS 7904 Marine-Grade Plates',
      'Custom Self-Lubricating Bushes',
      'LG2 / LG4 Gun Metal Stock',
    ],
  },
  {
    slug: 'other-non-ferrous-alloys',
    title: 'OTHER NON-FERROUS ALLOYS',
    icon: LuBoxes,
    image: zincNonFerrousImg,
    bullets: [
      'Zinc & Lead Metal Supply',
      'Specialty Non-Ferrous Alloys',
      'Custom Sourcing on Order',
      'Mill Test Certificates (MTC)',
    ],
  },
];

function HexIcon({ Icon }) {
  return (
    <div
      className="relative w-11 h-[50px] sm:w-[46px] sm:h-[52px] flex items-center justify-center flex-shrink-0"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 72"
        className="absolute inset-0 w-full h-full pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="32,2 61,18.5 61,53.5 32,70 3,53.5 3,18.5"
          className="fill-[#FFF1F2] stroke-[#C91820]/30 transition-colors duration-200 group-hover:fill-[#C91820] group-hover:stroke-[#C91820]"
          strokeWidth="2.5"
        />
      </svg>
      <Icon
        className="relative z-10 text-[#C91820] transition-colors duration-200 group-hover:text-white flex-shrink-0"
        size={22}
        strokeWidth={1.9}
      />
    </div>
  );
}

export default function Products({ scrollTo, categoryTrigger }) {
  const [highlightedSlug, setHighlightedSlug] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!categoryTrigger?.category) return;
    const slug = SECTION_TO_SLUG[categoryTrigger.category] || categoryTrigger.category;
    setHighlightedSlug(slug);

    const target =
      document.querySelector(`[data-product-slug="${slug}"]`) ||
      document.getElementById('products');
    if (target) {
      if (scrollTo) {
        scrollTo(target, { offset: -100 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setHighlightedSlug(null), 2600);
  }, [categoryTrigger, scrollTo]);

  return (
    <section
      id="products"
      className="section-padding bg-[#F5F6F8] border-y border-[#E2E5E9] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C91820] mb-2">
              OUR PRODUCT RANGE
            </span>
            <h2 className="font-display font-bold text-[#10243A] text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight">
              Quality Metals. Reliable Supply. One Trusted Source.
            </h2>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#10243A] hover:text-[#C91820] border-b-2 border-[#C91820] pb-1 transition-colors self-start md:self-auto flex-shrink-0"
          >
            <span>View Full Catalogue</span>
            <HiArrowRight size={15} className="text-[#C91820]" />
          </Link>
        </div>

        {/* 2-Column Responsive Horizontal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
          {HOMEPAGE_PRODUCT_CARDS.map((card) => {
            const isHighlighted = highlightedSlug === card.slug;
            return (
              <div
                key={card.slug}
                data-product-slug={card.slug}
                className={`group bg-[#FFFFFF] rounded-[14px] border p-4 lg:p-6 h-full flex items-center gap-3 lg:gap-5 min-w-0 transition-all duration-300 shadow-xs hover:border-[#C91820] hover:shadow-md ${
                  isHighlighted
                    ? 'border-[#C91820] ring-2 ring-[#C91820]/25 shadow-md'
                    : 'border-[#E2E5E9]'
                }`}
              >
                {/* LEFT: Hexagonal Brand Red Icon Container */}
                <div className="self-start sm:self-center flex-shrink-0">
                  <HexIcon Icon={card.icon} />
                </div>

                {/* CENTER: Dark Navy Title + Neutral Bullets + View Details Button */}
                <div className="flex-1 min-w-0 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="font-display font-bold text-[#10243A] text-sm sm:text-base uppercase tracking-wide mb-2 leading-snug">
                      {card.title}
                    </h3>

                    <ul className="space-y-1.5 mb-4">
                      {card.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-[#647184] leading-snug"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#C91820] flex-shrink-0 mt-1.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-1">
                    <Link
                      to={`/products/${card.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#10243A] bg-[#FFFFFF] text-[#10243A] text-xs font-semibold transition-all duration-200 group-hover:bg-[#C91820] group-hover:border-[#C91820] group-hover:text-white hover:bg-[#C91820] hover:border-[#C91820] hover:text-white"
                    >
                      <span>View Details</span>
                      <HiArrowRight size={13} />
                    </Link>
                  </div>
                </div>

                {/* RIGHT: Proportional Square Product Photo */}
                <Link
                  to={`/products/${card.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="w-[76px] h-[76px] min-[420px]:w-[92px] min-[420px]:h-[92px] md:w-[88px] md:h-[88px] lg:w-[112px] lg:h-[112px] flex-shrink-0 rounded-xl overflow-hidden border border-[#E2E5E9] bg-[#F5F6F8] self-center"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
