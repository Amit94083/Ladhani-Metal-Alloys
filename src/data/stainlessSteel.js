import { stainlessSteelGrades, getStainlessGradeBySlug } from './stainlessSteelGrades';
export { stainlessSteelGrades, getStainlessGradeBySlug };

// Complete Stainless Steel material data for Ladhani Metal Alloys.
// Grades/forms data is centralized across stainlessSteelGrades.js and stainlessSteel.js.

export const stainlessSteelHero = {
  eyebrow: 'Ferrous & Specialty Metals • ISO 9001:2015 Certified Company',
  title: 'Stainless Steel',
  description:
    'Explore our stainless steel range across sheets, plates, coils, bars, pipes, tubes and fittings, available in different grades and specifications for industrial applications.',
  image: '/images/stainless-steel/ss-sheet.png',
};

export const stainlessSteelOverview = {
  eyebrow: 'OVERVIEW',
  heading: 'About Stainless Steel',
  paragraphs: [
    'Stainless steel is an iron-chromium alloy engineered to resist rust, oxidation, and chemical corrosion across demanding industrial environments. Depending on the chromium, nickel, and molybdenum balance—spanning 200-series, 300-series austenitic, precipitation-hardening, and 400-series ferritic/martensitic grades—stainless steel delivers dependable hygiene, strength, weldability, and elevated-temperature durability.',
    'Ladhani Metal Alloys supplies ready-stock Stainless Steel in core industrial grades (SS 304 and SS 316) across sheets, heavy plates, round/square/flat bars, pipes, tubes, fittings, and fasteners, alongside HR/CR/SS coils. Additional specialty grades, custom cut lengths via in-house band-saw cutting, and non-stock sizes can be arranged on customer order subject to availability, backed by Mill Test Certificates.',
  ],
  highlights: [
    { label: 'Confirmed Core Stock', value: 'SS 304 & SS 316' },
    { label: 'Custom Grades', value: 'Arranged on Order' },
    { label: 'Documentation', value: 'Mill Test Certificates' },
    { label: 'Cutting Facility', value: 'In-House Band-Saw Cut' },
  ],
};

// All 14 Steelco reference product forms mapped cleanly:
// - Confirmed Ladhani product forms route directly to rich detail pages.
// - Forms pending stock confirmation trigger pre-filled enquiry cleanly instead of misleading placeholder pages.
export const stainlessSteelProductForms = [
  {
    id: 'ss-form-sheet',
    name: 'SS Sheet',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-sheet.png',
    description: 'Cold-rolled and hot-rolled sheets (0.5–6 mm) with 2B, BA, and No. 4 surface finishes.',
    to: '/products/stainless-steel/sheet',
    confirmed: true,
    formDetail: {
      slug: 'sheets',
      name: 'SS Sheet',
      image: '/images/stainless-steel/ss-sheet.png',
      shortIntro:
        'Stainless Steel sheets in SS 304 & SS 316 grades with 2B, BA, and No. 4 finishes (0.5 mm – 6 mm) for commercial kitchens, chemical tanks, and cladding.',
      overview:
        'Ladhani Metal Alloys stocks Stainless Steel sheets suited to hygienic pharmaceutical equipment, commercial kitchen fabrication, dairy plants, and architectural wall cladding.',
      grades: ['SS 304', 'SS 316', 'Additional grades on order'],
      dimensions: ['Thickness: 0.5 mm – 6 mm', 'Sheet dimensions & custom shearing: Contact us for specifications'],
      finishes: ['2B Cold Rolled Finish', 'BA (Bright Annealed)', 'No. 4 Satin Polish'],
      applications: ['Pharmaceutical Equipment', 'Commercial Kitchens', 'Chemical Tanks', 'Wall Cladding'],
      specRows: [
        { label: 'Product Form', value: 'SS Sheet' },
        { label: 'Confirmed Grades', value: 'SS 304 / SS 316' },
        { label: 'Thickness Range', value: '0.5 mm – 6 mm' },
        { label: 'Surface Finishes', value: '2B, BA, No. 4' },
        { label: 'Dimensions / Width', value: 'Contact us for specifications' },
      ],
    },
  },
  {
    id: 'ss-form-plate',
    name: 'SS Plate',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-plate.png',
    description: 'Heavy hot-rolled plates (6–100 mm) for pressure vessels, reactors, and heavy engineering.',
    to: '/products/stainless-steel/plate',
    confirmed: true,
    formDetail: {
      slug: 'plates',
      name: 'SS Plate',
      image: '/images/stainless-steel/ss-plate.png',
      shortIntro:
        'Heavy-duty hot-rolled Stainless Steel plates (6 mm – 100 mm) in SS 304 and SS 316 for pressure vessels, reactors, and flanged fabrication.',
      overview:
        'Hot-rolled SS plates provide structural thickness and corrosion endurance for pressure vessels, industrial chemical reactors, base plates, and offshore modules.',
      grades: ['SS 304', 'SS 316'],
      dimensions: ['Heavy Thickness: 6 mm – 100 mm', 'Plate widths/lengths & profile cutting: Contact us for specifications'],
      finishes: ['Hot Rolled (HRAP)'],
      applications: ['Pressure Vessels', 'Chemical Reactors', 'Flanged Fabrication', 'Offshore Equipment'],
      specRows: [
        { label: 'Product Form', value: 'SS Plate' },
        { label: 'Confirmed Grades', value: 'SS 304 / SS 316' },
        { label: 'Thickness Range', value: '6 mm – 100 mm' },
        { label: 'Condition', value: 'Hot Rolled' },
        { label: 'Standards', value: 'Contact us for specifications' },
      ],
    },
  },
  {
    id: 'ss-form-coil',
    name: 'SS Coil',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/mild-steel/ms-ss-coil.png',
    description: 'HR and CR stainless steel coils for continuous roll forming, slitting, and stamping.',
    to: '/products/stainless-steel/coil',
    confirmed: true,
    formDetail: {
      slug: 'coils',
      name: 'SS Coil',
      image: '/images/mild-steel/ms-ss-coil.png',
      shortIntro:
        'Stainless Steel coils in HR and CR conditions across industrial widths for continuous manufacturing, stamping, and roll forming.',
      overview:
        'Stocked and sourced within our Sheets & Coils division, stainless steel coils support continuous automated fabrication, strip stamping, and cut-to-length lines.',
      grades: ['SS 304 / SS 316', 'HR / CR / SS Grades'],
      dimensions: ['All standard industrial widths; thickness & coil weight: Contact us for specifications'],
      finishes: ['Hot Rolled (HR)', 'Cold Rolled (CR)'],
      applications: ['Continuous Stamping', 'Roll Forming', 'Slitting & Press Work', 'Industrial Enclosures'],
      specRows: [
        { label: 'Product Form', value: 'SS Coil' },
        { label: 'Grades', value: 'SS 304 / SS 316 & SS grades' },
        { label: 'Width Range', value: 'All standard widths (Enquire for specs)' },
        { label: 'Thickness', value: 'Contact us for specifications' },
        { label: 'Condition', value: 'HR / CR / Continuous Supply' },
      ],
    },
  },
  {
    id: 'ss-form-circle',
    name: 'SS Circle',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-circle.jpg',
    description: 'Circular stainless steel blanked discs and cut circles for deep drawing and industrial forming.',
    to: '/products/stainless-steel/circle',
  },
  {
    id: 'ss-form-flat',
    name: 'SS Flat',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-flat-bar.png',
    description: 'Cut-to-size stainless steel flat bars for chemical plants, food frames, and marine fittings.',
    to: '/products/stainless-steel/flat',
    confirmed: true,
    formDetail: {
      slug: 'flat-bars',
      name: 'SS Flat Bar',
      image: '/images/stainless-steel/ss-flat-bar.png',
      shortIntro:
        'Stainless Steel flat bars in SS 304 and SS 316 across standard widths and thicknesses, supplied cut to size.',
      overview:
        'Durable corrosion-resistant flat profiles for plant structural supports, marine hardware brackets, and hygienic food-processing frames.',
      grades: ['SS 304', 'SS 316'],
      dimensions: ['All standard widths & thicknesses; custom cut-to-size options available.'],
      finishes: ['Hot Rolled / Bright (Contact us for exact finish)'],
      applications: ['Chemical Plants', 'Food Industry Frames', 'Marine Fittings', 'General Fabrication'],
      specRows: [
        { label: 'Product Form', value: 'SS Flat Bar' },
        { label: 'Confirmed Grades', value: 'SS 304 / SS 316' },
        { label: 'Size Range', value: 'All Widths & Thicknesses (Cut to Size)' },
        { label: 'Finish / Standards', value: 'Contact us for specifications' },
      ],
    },
  },
  {
    id: 'ss-form-round-bar',
    name: 'SS Round Bar',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-round-bar.png',
    description: 'Solid stainless steel round rods with custom band-saw cutting for shafts and CNC machining.',
    to: '/products/stainless-steel/round-bar',
    confirmed: true,
    formDetail: {
      slug: 'round-bars',
      name: 'SS Round Bar',
      image: '/images/stainless-steel/ss-round-bar.png',
      shortIntro:
        'Stainless Steel solid round rods and bars in SS 304 & SS 316 across all diameters with polished finish.',
      overview:
        'Supplied for CNC machining, pharmaceutical shafts, pump spindles, marine fasteners, and precision industrial engineering.',
      grades: ['SS 304', 'SS 316'],
      dimensions: ['All standard diameters stocked; custom cut lengths supplied via in-house band-saw machines.'],
      finishes: ['Polished Finish'],
      applications: ['Pharma Equipment', 'Food Processing', 'Marine Shafts', 'CNC Machining'],
      specRows: [
        { label: 'Product Form', value: 'SS Round Bar' },
        { label: 'Confirmed Grades', value: 'SS 304 / SS 316' },
        { label: 'Size Range', value: 'All Diameters' },
        { label: 'Finish', value: 'Polished Finish' },
      ],
    },
  },
  {
    id: 'ss-form-angle',
    name: 'SS Angle',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-angle.jpg',
    description: 'Equal and unequal stainless steel structural L-angles for racks, frames, and supports.',
    to: '/products/stainless-steel/angle',
  },
  {
    id: 'ss-form-channel',
    name: 'SS Channel',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-channel.jpg',
    description: 'Stainless steel U-channel and C-channel structural profiles for skids and beams.',
    to: '/products/stainless-steel/channel',
  },
  {
    id: 'ss-form-pipe-fittings',
    name: 'SS Pipe & Fittings',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-fitings.png',
    description: 'Seamless & welded process pipes paired with Class 150–3000 elbows, tees, and reducers.',
    to: '/products/stainless-steel/pipe-fittings',
    confirmed: true,
    formDetail: {
      slug: 'pipes-fittings',
      name: 'SS Pipe & Fittings',
      image: '/images/stainless-steel/ss-fitings.png',
      shortIntro:
        'Stainless Steel industrial pipes and fittings including elbows, tees, flanges, reducers, and nipples (Class 150 – 3000) in SS 304 & SS 316.',
      overview:
        'Complete stainless fluid-handling range covering round, square, and rectangular pipes paired with pressure-rated fittings for dairy, pharmaceutical, and chemical pipelines.',
      grades: ['SS 304', 'SS 316'],
      dimensions: ['Pipes: Round / Square / Rect (All Sizes)', 'Fittings: Class 150 – 3000'],
      finishes: ['Contact us for exact finish / schedule'],
      applications: ['Process Piping', 'Dairy & Food Lines', 'Oil & Gas', 'Plumbing & Fire Lines'],
      specRows: [
        { label: 'Product Form', value: 'SS Pipe & Fittings' },
        { label: 'Confirmed Grades', value: 'SS 304 / SS 316' },
        { label: 'Pipe Shapes', value: 'Round / Square / Rectangular' },
        { label: 'Pressure Class', value: 'Class 150 – 3000' },
      ],
    },
  },
  {
    id: 'ss-form-tube-fittings',
    name: 'SS Tube & Fittings',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-pipe.png',
    description: 'Exact-OD round, square & rectangular tubes for instrumentation, dairy, and heat exchange.',
    to: '/products/stainless-steel/tube-fittings',
  },
  {
    id: 'ss-form-flange',
    name: 'SS Flange',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-flange.jpg',
    description: 'Forged Weld Neck, Slip-On, Blind, Socket Weld, Threaded & Lap Joint flanges (Class 150–3000).',
    to: '/products/stainless-steel/flange',
  },
  {
    id: 'ss-form-ring',
    name: 'SS Ring',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-ring.jpg',
    description: 'Forged and machined seamless stainless steel rings tailored to drawing OD, ID & height.',
    to: '/products/stainless-steel/ring',
  },
  {
    id: 'ss-form-steam-trap',
    name: 'SS Steam Trap',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-steam-trap.jpg',
    description: 'Thermodynamic, thermostatic, and mechanical condensate traps for steam headers.',
    to: '/products/stainless-steel/steam-trap',
  },
  {
    id: 'ss-form-welding',
    name: 'Welding Consumables',
    categoryLabel: 'Stainless Steel Product',
    image: '/images/stainless-steel/ss-welding-consumables.jpg',
    description: 'Stainless coated electrodes, TIG cut filler rods, and MIG/SAW spool wires.',
    to: '/products/stainless-steel/welding-consumables',
  },
];

// Part 7: 7 product-form rows strictly limited to verified Ladhani data + honest confirmation fallbacks
export const stainlessSteelSpecRows = [
  {
    product: 'Sheets / Plates',
    slug: 'sheet',
    sizeRange: 'Contact us for specifications',
    thickness: 'Sheets: 0.5–6 mm | Plates: 6–100 mm',
    finish: '2B, BA, No. 4 (Sheets) | Hot Rolled (Plates)',
    standards: 'SS 304 / SS 316 (Contact us for full ASTM/EN specs)',
  },
  {
    product: 'Coils',
    slug: 'coil',
    sizeRange: 'All standard widths',
    thickness: 'Contact us for specifications',
    finish: 'HR / CR / SS Grades',
    standards: 'Contact us for specifications',
  },
  {
    product: 'Pipes (Seamless / ERW)',
    slug: 'pipe-fittings',
    sizeRange: 'Round / Square / Rect — All Sizes',
    thickness: 'Contact us for specifications',
    finish: 'Contact us for specifications',
    standards: 'SS 304 / SS 316 (Contact us for ASTM A312 specs)',
  },
  {
    product: 'Tubes (Seamless / Welded)',
    slug: 'tube-fittings',
    sizeRange: 'All Sizes (Enquire for exact OD)',
    thickness: 'Contact us for specifications',
    finish: 'Contact us for specifications',
    standards: 'SS 304 / SS 316 (Contact us for specifications)',
  },
  {
    product: 'Round Bars / Rods',
    slug: 'round-bar',
    sizeRange: 'All Diameters (Cut to length available)',
    thickness: 'Solid Round Section',
    finish: 'Polished Finish',
    standards: 'SS 304 / SS 316 (Contact us for ASTM A276 specs)',
  },
  {
    product: 'Fittings (Buttweld / Forged)',
    slug: 'pipe-fittings',
    sizeRange: 'Elbows, Tees, Reducers, Nipples',
    thickness: 'Class 150 – 3000',
    finish: 'Contact us for specifications',
    standards: 'SS 304 / SS 316 (Class 150 – 3000)',
  },
  {
    product: 'Flanges (Forged)',
    slug: 'flange',
    sizeRange: 'Industrial Flange Sizes (Enquire)',
    thickness: 'Class 150 – 3000',
    finish: 'Contact us for specifications',
    standards: 'SS 304 / SS 316 (Class 150 – 3000)',
  },
];

// Part 9: 8 Industry Cards aligned to industrial buyers
export const stainlessSteelIndustries = [
  { name: 'Oil & Gas', desc: 'Process pipelines, pressure vessels, and corrosive field fittings.' },
  { name: 'Petrochemical', desc: 'Chemical storage tanks, flanges, and high-pressure manifolds.' },
  { name: 'Power Generation', desc: 'Utility piping, fasteners, and heat-transfer components.' },
  { name: 'Marine & Shipbuilding', desc: 'SS 316 coastal hardware, shafts, marine railings, and fittings.' },
  { name: 'Defence & Aerospace', desc: 'Precision stainless bars, plates, and forged assemblies.' },
  { name: 'Pharmaceutical', desc: 'Hygienic SS 304/316 vessels, dairy/pharma lines, and clean finishes.' },
  { name: 'Fertilizer', desc: 'Corrosion-resistant process piping, valves, and structural frames.' },
  { name: 'EPC Contractors', desc: 'Multi-grade project supply across flat, bar, pipe, and fitting packages.' },
];

// Part 10: Certified Quality cards — strictly honest to Ladhani Metal Alloys
export const stainlessSteelQualityCards = [
  {
    title: 'EN 10204 3.1 / 3.2',
    desc: 'Mill Test Certificates (MTC) accompany every consignment; confirm exact EN 10204 3.1/3.2 standard required at order.',
  },
  {
    title: 'PMI & Spectro',
    desc: 'Grade and chemistry verification performed prior to dispatch; confirm on-site PMI/spectro inspection scope on enquiry.',
  },
  {
    title: 'Third-party Inspection',
    desc: 'Independent third-party laboratory testing and witnessing available on customer request.',
  },
  {
    title: 'Export Documentation',
    desc: 'Quality documentation support available; confirm specialized export packing and paperwork requirements before dispatch.',
  },
];

// Part 11: Related materials/alloys supported by Ladhani's catalogue
export const stainlessSteelRelatedGrades = [
  { label: 'Alloy Steel (EN24 / EN19 / D2)', to: '/products/alloy-steel' },
  { label: 'Mild Steel (IS 2062)', to: '/products/mild-steel' },
  { label: 'Carbon Steel (EN8)', to: '/products/carbon-steel' },
  { label: 'Sheets & Coils (HR / CR / SS)', to: '/products/sheets-coils' },
  { label: 'GP / GI / Hot Dip Pipes', to: '/products/gp-gi-products' },
  { label: 'Aluminium (6061 T6 / 6082)', to: '/products/aluminium' },
  { label: 'Brass (IS 319 / IS 2501)', to: '/products/brass' },
  { label: 'Copper (99.9% ETP Grade)', to: '/products/copper' },
  { label: 'Bronze & Gun Metal', to: '/products/bronze-gun-metal' },
  { label: 'Custom & Specialty Alloys (On Order)', to: '/products/other-non-ferrous-alloys' },
];

// Part 13: Exact 6 FAQ Questions
export const stainlessSteelFaqs = [
  {
    q: 'What is the difference between SS 304 and SS 316?',
    a: 'Both SS 304 and SS 316 are chromium-nickel austenitic stainless steels, but SS 316 includes 2–3% molybdenum. That molybdenum addition provides stronger resistance against chlorides, saltwater, and aggressive chemical pitting compared to SS 304, making SS 316 preferred for marine and pharmaceutical process duties.',
  },
  {
    q: 'What stainless steel grades are available?',
    a: 'Ladhani Metal Alloys maintains regular inventory in SS 304 and SS 316 across flat, bar, tubular, fitting, and fastener lines. Other grades such as SS 201, SS 202, SS 321, SS 310, SS 347, SS 317L, SS 904L, 17-4 PH, SS 410, SS 430, SS 409, and SS 441 can be arranged on customer order, subject to confirmation and availability.',
  },
  {
    q: 'What product forms are available?',
    a: 'Confirmed core forms include SS Sheets (0.5–6 mm), SS Plates (6–100 mm), SS Coils, SS Round Bars, SS Square Bars, SS Flat Bars, SS Pipes & Tubes (round, square, rectangular), SS Pipe Fittings (Class 150–3000), and SS Nut Bolts & Fasteners. Additional profiles such as angles, channels, circles, rings, or welding consumables can be enquired on order.',
  },
  {
    q: 'Can I request custom dimensions?',
    a: 'Yes. Solid bars can be precision-cut to required lengths on our in-house band-saw cutting machines, and non-standard thicknesses, widths, or special grades can be arranged on customer order subject to availability.',
  },
  {
    q: 'What mill test certificates are available?',
    a: 'Every consignment supplied by Ladhani Metal Alloys is accompanied by originating Mill Test Certificates (MTC) verifying declared grade and chemistry. Independent third-party laboratory testing and specific inspection documentation can be arranged on request.',
  },
  {
    q: 'How can I request a quotation?',
    a: 'Click any "Request a Quote" button on this page to fill in your Grade, Product Form, Size, Thickness, Quantity, and contact details—your enquiry formats cleanly and opens directly in WhatsApp (+91 94268 77168). You can also call our Bilimora sales desk at +91 94268 77168 or +91 94268 88896.',
  },
];


export function getStainlessFormBySlug(slug) {
  return stainlessSteelProductForms.find((f) => f.formDetail?.slug === slug) || null;
}
