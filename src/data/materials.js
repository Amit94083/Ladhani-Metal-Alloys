import { catalogueCategories, industryMeta } from './products';

// Enriched material-level dataset powering the Steelco-inspired 13-section
// MaterialDetailPage for every category supplied by Ladhani Metal Alloys.
const MATERIAL_EXTRA_DETAILS = {
  'stainless-steel': {
    defaultDensityKey: 'stainless-steel',
    heroSubtitle:
      'Corrosion-resistant SS 304 and SS 316 sheets, heavy plates, round/square/flat bars, pipes, fittings, and fasteners supplied with Mill Test Certificates.',
    overviewFormsNote:
      'Available across SS Sheets (0.5–6 mm in 2B/BA/No. 4), Heavy SS Plates (6–100 mm), Round Rods, Square Bars, Flat Bars, Round/Square/Rect Pipes & Tubes, Pipe Fittings (Class 150–3000), and ISO/DIN Fasteners.',
    overviewApplicationsNote:
      'Engineered for pharmaceutical plants, dairy & food processing lines, chemical storage tanks, marine hardware, commercial kitchens, and process piping.',
    gradesIntro:
      'Stocked in core industrial austenitic grades with complete Mill Test Certificate traceability; additional grades can be arranged on customer order.',
    formsIntro:
      'Explore our ready-stock Stainless Steel profiles. Select any form below to view full dimensions, surface finishes, and technical specifications.',
    specsNote:
      'Custom cut lengths, widths, and additional grades outside standard stock are arranged on order subject to availability.',
    faqs: [
      {
        q: 'Which Stainless Steel grades are available at Ladhani Metal Alloys?',
        a: 'We maintain ready stock in SS 304 and SS 316 across flat, bar, pipe, fitting, and fastener profiles. Specialty stainless steel grades such as SS 202 or SS 310 can also be arranged on customer order, subject to availability.',
      },
      {
        q: 'What Stainless Steel product forms do you supply?',
        a: 'We supply SS Sheets, SS Plates, SS Round Rods/Bars, SS Square Bars, SS Flat Bars, SS Pipes & Tubes (round, square, rectangular), SS Pipe Fittings (elbows, tees, flanges, reducers, nipples), and SS Nut Bolts & Fasteners.',
      },
      {
        q: 'Can I request custom cut sizes or specific surface finishes?',
        a: 'Yes. SS Sheets are available in 2B, BA, and No. 4 finishes (0.5 mm – 6 mm), SS Plates in hot-rolled finish (6 mm – 100 mm), and bars can be band-saw cut to custom lengths.',
      },
      {
        q: 'Do you provide Mill Test Certificates (MTC) with Stainless Steel orders?',
        a: 'Yes, every lot is backed by originating Mill Test Certificates and grade verification prior to dispatch. Independent third-party lab testing can also be arranged on request.',
      },
      {
        q: 'How can I request a quotation for Stainless Steel?',
        a: 'Click any "Request a Quote" button on this page to submit your required grade, form, dimensions, and quantity directly via WhatsApp (+91 94268 77168) or call our Bilimora sales team.',
      },
    ],
  },
  'mild-steel': {
    defaultDensityKey: 'mild-steel',
    heroSubtitle:
      'Heavy ready stock of IS 2062 structural beams, channels, angles, round/square/hex/flat/bright/black bars, pipes, plates, and anti-skid chequered plates.',
    overviewFormsNote:
      'Covers MS Round Bars (3–450 mm), Square Bars, Hex Bars (IS 1732), Flat Bars (20×3 mm – 300×50 mm), Cold Drawn Bright Bars, Hot Rolled Black Bars, Binding Wire (IS 280), Plates & Sheets (0.5–200 mm, Jindal/TATA), Angles/ISMC Channels/ISMB I-Beams, Square/Rect Pipes (IS 4923), Round Pipes (IS 1239), and Chequered Plates (IS 3502).',
    overviewApplicationsNote:
      'Core structural material for civil construction, PEB sheds, bridges, machinery framing, industrial flooring, scaffolding, and general metal fabrication.',
    gradesIntro:
      'Stocked across Indian Standard structural, hollow-section, fastener, and wire grades sourced from reputed mills including Jindal and TATA.',
    formsIntro:
      'Browse all 13 Mild Steel shapes stocked for fast dispatch and band-saw cutting from our GIDC Bilimora warehouse.',
    specsNote: 'All profiles can be supplied in standard lengths or custom-cut sizes on our in-house band-saw bays.',
    faqs: [
      {
        q: 'Which Mild Steel structural grades do you supply?',
        a: 'We stock IS 2062 for bars, plates, angles, channels, and beams; IS 1732 for hex bars; IS 280 for MS wire; IS 4923 for square/rectangular hollow sections; IS 1239 for round pipes; and IS 3502 for chequered plates.',
      },
      {
        q: 'Do you supply Jindal and TATA Mild Steel plates and sheets?',
        a: 'Yes, our MS Plates & Sheets (0.5 mm – 200 mm) are sourced from Jindal and TATA with full Mill Test Certificate traceability.',
      },
      {
        q: 'Can heavy MS Round Bars be supplied cut to length?',
        a: 'Yes, solid MS Round Bars (3 mm – 450 mm diameter) can be cut to specified lengths on our double-column band-saw machines.',
      },
      {
        q: 'What specifications should I share when requesting a Mild Steel quote?',
        a: 'Please share the required product form, grade/standard, cross-sectional dimensions or thickness, length, quantity, and delivery location.',
      },
    ],
  },
  'carbon-steel': {
    defaultDensityKey: 'mild-steel',
    heroSubtitle:
      'Engineering and structural Carbon Steel bars, cold-drawn bright bars, HR/CR plates & sheets, and IS 1239 industrial pipes for demanding mechanical loads.',
    overviewFormsNote:
      'Encompasses EN8 medium-carbon engineering bars, IS 2062 / IS 513 carbon plates & sheets (0.5–200 mm), cold-drawn round/square/hex bright bars, and IS 1239 round pipes.',
    overviewApplicationsNote:
      'Selected by machine builders, automotive suppliers, and structural fabricators for shafts, axles, connecting rods, machine bases, and industrial piping.',
    gradesIntro:
      'Core engineering and structural carbon grades ready in stock, backed by custom sourcing for specialized project carbon specifications.',
    formsIntro:
      'Select from our stocked Carbon Steel bar, flat, bright, and tubular product forms.',
    specsNote: 'Specialized medium/high carbon steel compositions can be procured on order subject to availability.',
    faqs: [
      {
        q: 'Which Carbon Steel grades are stocked regularly?',
        a: 'We supply EN8 medium carbon engineering steel alongside low-carbon IS 2062 structural plates, IS 513 cold-rolled sheets, cold-drawn bright bars, and IS 1239 pipes.',
      },
      {
        q: 'Can you arrange special Carbon Steel grades not listed in regular stock?',
        a: 'Yes, specialty carbon grades and non-standard sizes can be arranged on customer order, subject to availability.',
      },
      {
        q: 'Are Mill Test Certificates provided with Carbon Steel dispatches?',
        a: 'Yes, Mill Test Certificates accompany every consignment, with third-party lab testing available on request.',
      },
    ],
  },
  'alloy-steel': {
    defaultDensityKey: 'alloy-steel',
    heroSubtitle:
      'Tool, die, bearing, case-hardening, nitriding, and high-tensile Alloy Steels including WPS, D2, OSNS / EN31, EN24 / EN19, EN8 / EN36 / EN41B, EN353, and O1 / D1.',
    overviewFormsNote:
      'Supplied in Round, Flat, and Square sections with in-house precision band-saw cutting for tool rooms, forge shops, and CNC machine shops.',
    overviewApplicationsNote:
      'Essential for cold-work blanking dies, punches, bearings, ball screws, heavy-duty gears, shafts, axles, springs, and precision tooling.',
    gradesIntro:
      'Seven dedicated tool, die, bearing, spring, and high-tensile alloy steel groups held ready for immediate cut-piece or full-bar dispatch.',
    formsIntro:
      'Select any Alloy Steel grade family below to inspect characteristics, typical uses, and specifications.',
    specsNote: 'Cut pieces are accurately sawn to customer length to minimize machining waste.',
    faqs: [
      {
        q: 'Which Alloy & Tool Steel grades are in stock?',
        a: 'We stock WPS, D2, OSNS / EN31, EN24 / EN19, EN8 / EN36 / EN41B, EN353 / SI1620, and O1 / D1 grades.',
      },
      {
        q: 'Can I order cut pieces instead of full bar lengths?',
        a: 'Yes, all alloy and tool steel bars can be precision-cut to required lengths on our band-saw cutting bay.',
      },
      {
        q: 'How is grade authenticity verified?',
        a: 'Every batch is sourced from reputed producers with Mill Test Certificates, and third-party lab verification can be arranged on request.',
      },
    ],
  },
  'gp-gi-products': {
    defaultDensityKey: 'mild-steel',
    heroSubtitle:
      'Authorised APL Apollo make General Purpose (GP), Galvanized Iron (GI — IS 1239), and Heavy-Duty Hot Dip Galvanized (HDG) pipes in all sizes.',
    overviewFormsNote:
      'Available across square, rectangular, and round galvanized pipes suited for indoor, agricultural, plumbing, and coastal outdoor installations.',
    overviewApplicationsNote:
      'Widely deployed for water supply lines, agricultural irrigation, fire-fighting headers, greenhouse frames, scaffolding, fencing, and solar mounting structures.',
    gradesIntro:
      'Genuine zinc-coated pipe products backed by APL Apollo manufacturing quality and IS 1239 compliance.',
    formsIntro:
      'Compare our three galvanized tubular ranges below and open any card for full technical details.',
    specsNote: 'Full diameter and wall-class schedules available across APL Apollo ranges.',
    faqs: [
      {
        q: 'Are you authorised stockists for APL Apollo pipes?',
        a: 'Yes, Ladhani Metal Alloys is an authorised dealer stocking genuine APL Apollo make GP, GI, and HDG pipes.',
      },
      {
        q: 'Do your GI Pipes comply with IS 1239?',
        a: 'Yes, our Hot Dip Galvanized Iron (GI) pipes are supplied to IS 1239 standards.',
      },
      {
        q: 'Which industries typically purchase GP/GI/HDG pipes?',
        a: 'Plumbing contractors, construction firms, agricultural irrigation suppliers, petrochemical plants, and solar installers.',
      },
    ],
  },
  'sheets-coils': {
    defaultDensityKey: 'mild-steel',
    heroSubtitle:
      'TATA and Jindal Hot-Rolled (HR) sheets & plates, Cold-Rolled (CR) IS 513 sheets, and HR/CR/SS continuous industrial coils.',
    overviewFormsNote:
      'Flat-rolled stock spans 0.5 mm – 3.15 mm Cold Rolled (IS 513), 1.6 mm – 100 mm Hot Rolled (IS 2062), and continuous HR, CR, and SS coils.',
    overviewApplicationsNote:
      'Ideal for electrical enclosures, automotive body panels, appliance stampings, roll-forming mills, storage tanks, and structural fabrication.',
    gradesIntro:
      'Supplied in verified IS 2062 HR, IS 513 CR, and Stainless Steel coil grades from Jindal and TATA.',
    formsIntro:
      'Explore our flat steel sheet, heavy plate, and continuous coil offerings below.',
    specsNote: 'Custom sheet sizes and specific thicknesses can be arranged on order subject to availability.',
    faqs: [
      {
        q: 'Which brands are available for MS HR and CR sheets?',
        a: 'We are authorised stockists of TATA and Jindal flat steel products.',
      },
      {
        q: 'What thickness ranges are stocked in Sheets & Coils?',
        a: 'MS HR Sheets/Plates span 1.6 mm – 100 mm (IS 2062), MS CR Sheets span 0.5 mm – 3.15 mm (IS 513), and coils cover HR, CR, and SS grades.',
      },
    ],
  },
  'roofing-sheets': {
    defaultDensityKey: 'mild-steel',
    heroSubtitle:
      'Complete roofing solutions including TATA Durashine color-coated sheets, SWASTIK fiber cement roofs, IS 277 GI corrugated sheets, and PPGI / Galvalume profile sheets.',
    overviewFormsNote:
      'Covers TATA Durashine color-coated profiles, SWASTIK fiber cement corrugated roofs, 0.35–1.2 mm IS 277 galvanized corrugated sheets, and custom-length AZ150/PPGI trapezoidal sheets.',
    overviewApplicationsNote:
      'Built for factory PEB sheds, industrial godowns, agricultural barns, commercial warehouses, and wall cladding.',
    gradesIntro:
      'Authorised supply across trusted roofing brands and IS 277 galvanized / AZ150 coatings.',
    formsIntro:
      'Choose from four distinct industrial roofing and cladding sheet ranges below.',
    specsNote: 'Custom lengths can be arranged on PPGI / Galvalume profile sheets to fit roof spans cleanly.',
    faqs: [
      {
        q: 'Which roofing sheet brands do you supply?',
        a: 'We supply genuine TATA Durashine color-coated sheets, SWASTIK fiber cement sheets, IS 277 GI corrugated sheets, and PPGI / AZ150 Galvalume trapezoidal sheets.',
      },
      {
        q: 'Can PPGI / Galvalume sheets be supplied in custom lengths?',
        a: 'Yes, PPGI / Galvalume profile sheets can be supplied in custom cut-to-length dimensions for PEB sheds and wall cladding.',
      },
    ],
  },
  brass: {
    defaultDensityKey: 'brass',
    heroSubtitle:
      'Free-cutting IS 319 Brass round, square & hex rods, IS 2501 pipes/tubes, IS 410 sheets/plates (0.3–25 mm), and flat architectural profiles.',
    overviewFormsNote:
      'Supplied in Round Rods, Square & Hex Rods, Round & Square Pipes/Tubes, Soft/Hard Temper Sheets & Plates, and cut-to-size Flat Bars.',
    overviewApplicationsNote:
      'Widely machined for electrical terminal blocks, plumbing valves, CNC components, pneumatic connectors, radiator fins, and architectural hardware.',
    gradesIntro:
      'Indian Standard brass alloys stocked across free-machining solid rods, drawn tubing, and rolled sheets.',
    formsIntro:
      'Browse all five Brass profiles stocked in Bilimora below.',
    specsNote: 'All brass sections are available with verified Mill Test Certificates.',
    faqs: [
      {
        q: 'Which Brass standard is best for CNC turning and machining?',
        a: 'IS 319 Free Cutting Brass (stocked in Round, Square, and Hex rods) offers smooth chip breaking and high-speed CNC machinability.',
      },
      {
        q: 'What thickness range do you stock for Brass Sheets & Plates?',
        a: 'IS 410 Brass Sheets & Plates are available from 0.3 mm to 25 mm thickness in Soft and Hard tempers.',
      },
    ],
  },
  copper: {
    defaultDensityKey: 'copper',
    heroSubtitle:
      '99.9% ETP Copper rods (Round, Square, Hex — IS 613), IS 1284 HVAC & plumbing pipes/tubes, IS 3043 earthing rods & strips, and IS 1897 sheets/plates.',
    overviewFormsNote:
      'Comprehensive electrical and thermal stock covering Round Rods, Square Bars, Precision Drawn Hex Rods, Seamless HVAC/Plumbing Tubes, Earthing Strips & Rods, and Soft/Hard Temper Sheets.',
    overviewApplicationsNote:
      'Essential for electrical bus bars, power switchgear, transformers, substations/earthing grids, HVAC refrigeration lines, and medical gas manifolds.',
    gradesIntro:
      'High-purity 99.9% Electrolytic Tough Pitch (ETP) Copper conforming to IS 613, IS 1284, IS 3043, and IS 1897.',
    formsIntro:
      'Inspect all six Copper product forms engineered for electrical conductivity and HVAC performance.',
    specsNote: 'Every copper consignment carries batch traceability and Mill Test Certificates.',
    faqs: [
      {
        q: 'What Copper purity do you stock for electrical bus bars and rods?',
        a: 'We stock 99.9% pure ETP Grade copper conforming to IS 613 (rounds, squares, hex rods) and IS 3043 (earthing strips and rods).',
      },
      {
        q: 'Do you carry HVAC & refrigeration grade Copper Pipes/Tubes?',
        a: 'Yes, we stock IS 1284 Copper Pipes and Tubes specifically suited for HVAC, refrigeration, plumbing, and medical gas piping.',
      },
    ],
  },
  aluminium: {
    defaultDensityKey: 'aluminium',
    heroSubtitle:
      'Precision 6061 T6, 6082, 2014, and 1050/1100/5052 Aluminium plates (6–200 mm), sheets (0.5–6 mm), rods, flat/square bars, extruded channels/angles, and IS 1285 pipes.',
    overviewFormsNote:
      'Ready inventory across heavy Tooling Plates (6–200 mm), Sheets & Foils (0.5–6 mm), Round Rods, Flat & Square Bars (IS 736), Extruded C-Channels & Angles, and Round/Square Pipes (IS 1285).',
    overviewApplicationsNote:
      'Relied upon by mould makers, aerospace tooling shops, solar EPCs, architectural glazing fabricators, automotive body builders, and HVAC contractors.',
    gradesIntro:
      'Aerospace/machining alloys (6061 T6, 6082, 2014) alongside commercial & marine sheet series (1050, 1100, 5052).',
    formsIntro:
      'Explore all six Aluminium structural, flat, bar, and tubular ranges below.',
    specsNote: 'Heavy aluminium plates up to 200 mm can be precision band-saw cut into custom mould blocks.',
    faqs: [
      {
        q: 'What thickness range is stocked in Aluminium Plates?',
        a: 'Aluminium Plates (IS 737 / IS 733, including 6061 T6) are stocked from 6 mm up to 200 mm thickness.',
      },
      {
        q: 'Do you supply extruded Aluminium Channels and Angles for solar frames?',
        a: 'Yes, extruded Equal/Unequal Angles and C-Channels are supplied for solar mounting structures, glazing, and framing.',
      },
    ],
  },
  'bronze-gun-metal': {
    defaultDensityKey: 'bronze',
    heroSubtitle:
      'IS 305 Phosphor & Leaded Bronze round bars, IS 7904 marine-grade plates, custom-sized self-lubricating bronze bushes, and LG2 / LG4 Gun Metal.',
    overviewFormsNote:
      'Stocked in Solid Round Bars (IS 305), Marine Bronze Plates (IS 7904), Machined Leaded Bronze Bushes (custom ID/OD/length), and LG2 / LG4 Gun Metal Rounds & Plates.',
    overviewApplicationsNote:
      'Engineered for high-load sleeve bearings, pump impellers, valve bodies, marine propellers, compressors, and heavy earthmoving machinery bushings.',
    gradesIntro:
      'Dedicated bearing bronzes and pressure-tight gun metal grades backed by metallurgical inspection.',
    formsIntro:
      'Browse our four Bronze & Gun Metal stock lines below.',
    specsNote: 'Custom bronze bushes are machined/supplied to customer ID, OD, and length drawings.',
    faqs: [
      {
        q: 'Can you supply custom-sized Bronze Bushes?',
        a: 'Yes, pre-machined and custom self-lubricating Leaded Bronze bushes can be supplied to match your shaft and housing dimensions.',
      },
      {
        q: 'Which Gun Metal grades do you carry?',
        a: 'We supply LG2 and LG4 Gun Metal in both Round Bar and Plate forms.',
      },
    ],
  },
  'other-non-ferrous-alloys': {
    defaultDensityKey: 'zinc',
    heroSubtitle:
      'Zinc, Lead, and specialty non-ferrous metals and custom alloy compositions arranged on customer order from certified smelters.',
    overviewFormsNote:
      'Available in industrial ingots, blocks, and custom project-specified non-ferrous metal forms arranged on order subject to availability.',
    overviewApplicationsNote:
      'Supplied to hot-dip galvanizing plants, die-casting foundries, chemical shielding facilities, cable manufacturers, and specialty engineering units.',
    gradesIntro:
      'Arranged on customer order from reputed smelters and certified metal producers.',
    formsIntro:
      'Inspect our custom-sourced Zinc, Lead, and specialty non-ferrous alloy solutions below.',
    specsNote: 'Contact us directly with purity, chemical spec, and quantity requirements for current lead times.',
    faqs: [
      {
        q: 'How can I procure Zinc, Lead, or specialty non-ferrous alloys?',
        a: 'Submit your required grade/purity, form, and quantity through our Request a Quote form or WhatsApp (+91 94268 77168) for confirmed availability and pricing.',
      },
      {
        q: 'Are Mill Test Certificates supplied on custom-sourced alloys?',
        a: 'Yes, every lot sourced by Ladhani Metal Alloys comes with Mill Test Certificates and optional third-party lab testing.',
      },
    ],
  },
};

export const materialsData = catalogueCategories.map((cat) => {
  const extra = MATERIAL_EXTRA_DETAILS[cat.slug] || {};
  return {
    ...cat,
    ...extra,
    industryItems: (cat.industries || [])
      .map((key) => ({ key, ...industryMeta[key] }))
      .filter((item) => Boolean(item.label)),
    relatedCategoriesData: (cat.relatedSlugs || [])
      .map((slug) => catalogueCategories.find((c) => c.slug === slug))
      .filter(Boolean),
  };
});

const MATERIAL_SLUG_ALIASES = {
  'gi-gp-products': 'gp-gi-products',
};

export function getMaterialBySlug(slug) {
  const canonical = MATERIAL_SLUG_ALIASES[slug] || slug;
  return materialsData.find((m) => m.slug === canonical) || null;
}

export const METAL_DENSITIES = [
  { key: 'stainless-steel', label: 'Stainless Steel (SS 304 / 316)', density: 7.93 },
  { key: 'mild-steel', label: 'Mild Steel / Carbon Steel / GI', density: 7.85 },
  { key: 'alloy-steel', label: 'Alloy Steel (EN / Tool Steel)', density: 7.85 },
  { key: 'aluminium', label: 'Aluminium', density: 2.7 },
  { key: 'copper', label: 'Copper (ETP)', density: 8.96 },
  { key: 'brass', label: 'Brass', density: 8.49 },
  { key: 'bronze', label: 'Bronze / Gun Metal', density: 8.8 },
  { key: 'zinc', label: 'Zinc', density: 7.14 },
];
