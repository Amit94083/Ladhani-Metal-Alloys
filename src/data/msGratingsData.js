// Technical specifications, IS 2062:2011 material data, surface finishes, forms,
// applications, quality commitments, and FAQs for the MS Gratings product page.
// Reference standards: IS 2062:2011 (Structural Steel), IS 4759 & IS 2629 (Galvanizing).

import heroGratingsImg from '@/assets/ms-gratings/hero-ms-gratings.jpg';
import plainGratingImg from '@/assets/ms-gratings/grating-plain.jpg';
import serratedGratingImg from '@/assets/ms-gratings/grating-serrated.jpg';
import swageLockedGratingImg from '@/assets/ms-gratings/grating-swage-locked.jpg';
import heavyDutyGratingImg from '@/assets/ms-gratings/grating-heavy-duty.jpg';
import stairTreadGratingImg from '@/assets/ms-gratings/grating-stair-tread.jpg';
import trenchCoverGratingImg from '@/assets/ms-gratings/grating-trench-cover.jpg';
import galvanizedGratingImg from '@/assets/ms-gratings/grating-galvanized.jpg';
import fixingClipsImg from '@/assets/ms-gratings/grating-fixing-clips.jpg';
import warehouseFacilityImg from '@/assets/warehouse-facility.jpg';

export { heroGratingsImg };

export const MS_GRATINGS_HERO = {
  breadcrumbs: [
    { label: 'Products', to: '/products' },
    { label: 'Mild Steel (MS)', to: '/products/mild-steel' },
    { label: 'MS Gratings' },
  ],
  eyebrow: 'Mild Steel (MS) • Structural Grid Flooring',
  title: 'Mild Steel (MS) Gratings',
  subtitle: 'Reliable Strength. Durable Performance. Industrial-Grade Solutions.',
  description:
    'Ladhani Metal Alloys supplies Mild Steel Gratings for industrial flooring, walkways, platforms, staircases, drainage systems and infrastructure applications. Available in different configurations, dimensions and surface finishes, our MS gratings can be sourced according to project requirements.',
  highlights: [
    'Multiple Grating Types',
    'Custom Dimensions Available',
    'Plain & Serrated Finishes',
    'Material Test Certificates Subject to Supply',
  ],
  image: heroGratingsImg,
};

export const MS_GRATINGS_TYPES = [
  {
    code: 'A',
    title: 'Plain MS Gratings',
    supplyStatus: 'Standard Panels / Cut to Order',
    desc: 'Smooth-top bearing bars joined with cross bars for general industrial flooring, mezzanine decks, and walkway applications.',
    specSummary: 'Surface: Flat Smooth Top • Pitch: 30 / 40 / 50 mm (Indicative)',
    image: plainGratingImg,
    imageAlt: 'Plain forge-welded mild steel grating panel showing smooth flat-top bearing bars',
  },
  {
    code: 'B',
    title: 'Serrated MS Gratings',
    supplyStatus: 'Available on Order',
    desc: 'V-notched bearing bars engineered to provide improved slip resistance in wet, oily, greasy, and heavy-process environments.',
    specSummary: 'Surface: Serrated Anti-Slip • Ideal for wet & oil-prone decks',
    image: serratedGratingImg,
    imageAlt: 'Serrated mild steel anti-slip grating showing V-notched top edges on bearing bars',
  },
  {
    code: 'C',
    title: 'Forge-Welded MS Gratings',
    supplyStatus: 'Standard / Custom on Order',
    desc: 'Bearing bars and twisted square cross bars permanently fused via electro-pressure forge welding to create a rigid structural panel.',
    specSummary: 'Joint: Electro-Pressure Forge Welded • Rigid monolithic grid',
    image: heroGratingsImg,
    imageAlt: 'Stacked forge-welded mild steel grating panels in stockyard warehouse',
  },
  {
    code: 'D',
    title: 'Swage-Locked MS Gratings',
    supplyStatus: 'Available on Order',
    desc: 'Cross bars mechanically swage-locked under cold pressure into slotted bearing bars for uniform grid geometry without weld beads.',
    specSummary: 'Joint: Mechanically Swage-Locked • Clean architectural lines',
    image: swageLockedGratingImg,
    imageAlt: 'Swage-locked mild steel grating panel showing mechanically pressed cross bars',
  },
  {
    code: 'E',
    title: 'Heavy-Duty MS Gratings',
    supplyStatus: 'Project-Specific on Order',
    desc: 'Built with deeper, thicker load-bearing bars for higher load requirements, subject to engineering calculations and approved load specifications.',
    specSummary: 'Heavy bars & load specs • Engineered for fork-lift / road trenches',
    image: heavyDutyGratingImg,
    imageAlt: 'Heavy-duty mild steel grating panels with extra-deep thick bearing bars on pallets',
  },
  {
    code: 'F',
    title: 'Stair Treads',
    supplyStatus: 'Available on Order',
    desc: 'Pre-sized grating stair tread panels configurable with perforated or chequered anti-slip front nosing and drilled end plates.',
    specSummary: 'Config: Bolted or Welded • Custom tread width & anti-slip nosing',
    image: stairTreadGratingImg,
    imageAlt: 'Mild steel grating stair tread with anti-slip front nosing and side end plates',
  },
  {
    code: 'G',
    title: 'Trench and Drain Covers',
    supplyStatus: 'Available on Order',
    desc: 'Mild steel grating panels and matching structural seat frames suited for drainage channels, inspection trenches, and floor sumps.',
    specSummary: 'Seated Frame Option • Designed for drainage & inspection trenches',
    image: trenchCoverGratingImg,
    imageAlt: 'Mild steel grating trench and drain cover installed over concrete channel',
  },
  {
    code: 'H',
    title: 'Custom MS Gratings',
    supplyStatus: 'Sourced to Customer Drawing',
    desc: 'Panels fabricated or sourced to customer GA drawings with circular pipe cutouts, skewed corners, end banding, and kick plates.',
    specSummary: 'Drawing-Led Supply • Non-standard sizes, cutouts & end banding',
    image: fixingClipsImg,
    imageAlt: 'Custom mild steel grating edge detail with kick plate and fixing clips',
  },
];

export const MS_GRATINGS_SPECIFICATIONS = [
  { attribute: 'Material', details: 'Mild Steel (Low-Carbon Structural Steel)' },
  { attribute: 'Common Grade', details: 'IS 2062 E250 (E275 / E350 as per requirement)' },
  { attribute: 'Bearing Bar Depth', details: '25–65 mm (indicative; deeper sections subject to confirmation)' },
  { attribute: 'Bearing Bar Thickness', details: '3–6 mm (indicative; heavier bars available on request)' },
  { attribute: 'Bearing Bar Pitch', details: '30 / 40 / 50 mm (center-to-center, or as specified)' },
  { attribute: 'Cross Bar Spacing', details: '50 / 100 mm (center-to-center, or as specified)' },
  { attribute: 'Cross Bar Type', details: 'Twisted square bar or as specified' },
  { attribute: 'Standard Reference Panel Size', details: '1000 × 5800 mm (custom cut sizes available on order)' },
  { attribute: 'Surface Type', details: 'Plain / Serrated' },
  { attribute: 'Manufacturing Type', details: 'Forge-Welded / Swage-Locked' },
  { attribute: 'Surface Finish', details: 'Black / Painted / Hot-Dip Galvanized (IS 4759)' },
  { attribute: 'Customization', details: 'As per customer drawing' },
];

export const MS_GRATINGS_GRADES_OVERVIEW = [
  {
    grade: 'IS 2062 E250',
    subQualities: 'Qualities A, BR, B0, C',
    summary:
      'Primary structural mild steel grade with 250 MPa minimum yield strength (< 20 mm) and reliable weldability for walkways, platforms, and trench covers.',
    usageNote: 'Common baseline structural grade for industrial steel gratings.',
  },
  {
    grade: 'IS 2062 E275',
    subQualities: 'Qualities A, BR, B0, C',
    summary:
      'Intermediate medium-tensile structural grade offering 275 MPa minimum yield strength (< 20 mm) when higher span stiffness is specified.',
    usageNote: 'Selected as per structural engineering specification and order availability.',
  },
  {
    grade: 'IS 2062 E350',
    subQualities: 'Qualities A, BR, B0, C',
    summary:
      'High-tensile structural steel grade delivering 350 MPa minimum yield strength (< 20 mm) for heavy-duty platforms and high-load trench designs.',
    usageNote: 'Subject to approved load specifications and Mill Test Certificate verification.',
  },
];

// IS 2062:2011 Table 2 — Mechanical Properties (Hot-Rolled Medium & High Tensile Structural Steel)
export const MS_GRATINGS_MECHANICAL_PROPERTIES = [
  {
    grade: 'IS 2062 E250',
    qualities: 'A, BR, B0, C',
    tensileMin: '410 MPa',
    yieldUnder20: '250 MPa',
    yield20To40: '240 MPa',
    yieldOver40: '230 MPa',
    elongationMin: '23%',
    notes: 'Sub-qualities B0 (0°C) & C (−20°C) carry impact test requirements.',
  },
  {
    grade: 'IS 2062 E275',
    qualities: 'A, BR, B0, C',
    tensileMin: '430 MPa',
    yieldUnder20: '275 MPa',
    yield20To40: '265 MPa',
    yieldOver40: '255 MPa',
    elongationMin: '22%',
    notes: 'Increased yield margin over E250 for heavier structural spans.',
  },
  {
    grade: 'IS 2062 E350',
    qualities: 'A, BR, B0, C',
    tensileMin: '490 MPa',
    yieldUnder20: '350 MPa',
    yield20To40: '340 MPa',
    yieldOver40: '330 MPa',
    elongationMin: '22%',
    notes: 'Micro-alloyed structural grade for heavy-duty platforms & load bays.',
  },
];

// IS 2062:2011 Table 1 — Ladle Chemical Composition (% Max limits)
export const MS_GRATINGS_CHEMICAL_COMPOSITION = [
  {
    grade: 'E250 — Quality A',
    cMax: '0.23 Max',
    mnMax: '1.50 Max',
    siMax: '0.40 Max',
    sMax: '0.045 Max',
    pMax: '0.045 Max',
    ceMax: '0.42 Max',
  },
  {
    grade: 'E250 — Quality BR / B0',
    cMax: '0.22 Max',
    mnMax: '1.50 Max',
    siMax: '0.40 Max',
    sMax: '0.045 Max',
    pMax: '0.045 Max',
    ceMax: '0.41 Max',
  },
  {
    grade: 'E250 — Quality C',
    cMax: '0.20 Max',
    mnMax: '1.50 Max',
    siMax: '0.40 Max',
    sMax: '0.040 Max',
    pMax: '0.040 Max',
    ceMax: '0.39 Max',
  },
  {
    grade: 'E275 — Quality A / BR',
    cMax: '0.22 Max',
    mnMax: '1.50 Max',
    siMax: '0.40 Max',
    sMax: '0.045 Max',
    pMax: '0.045 Max',
    ceMax: '0.42 Max',
  },
  {
    grade: 'E275 — Quality B0',
    cMax: '0.22 Max',
    mnMax: '1.50 Max',
    siMax: '0.40 Max',
    sMax: '0.040 Max',
    pMax: '0.040 Max',
    ceMax: '0.42 Max',
  },
  {
    grade: 'E275 — Quality C',
    cMax: '0.20 Max',
    mnMax: '1.50 Max',
    siMax: '0.40 Max',
    sMax: '0.040 Max',
    pMax: '0.040 Max',
    ceMax: '0.41 Max',
  },
  {
    grade: 'E350 — Quality A / BR / B0',
    cMax: '0.20 Max',
    mnMax: '1.55 Max',
    siMax: '0.45 Max',
    sMax: '0.045 Max',
    pMax: '0.045 Max',
    ceMax: '0.50 Max',
  },
  {
    grade: 'E350 — Quality C',
    cMax: '0.20 Max',
    mnMax: '1.55 Max',
    siMax: '0.45 Max',
    sMax: '0.040 Max',
    pMax: '0.040 Max',
    ceMax: '0.47 Max',
  },
];

export const MS_GRATINGS_SURFACE_FINISHES = [
  {
    number: '01',
    title: 'Black / Uncoated Finish',
    standardTag: 'Mill-Scale / Self-Colour',
    desc: 'Supplied in uncoated black steel condition without additional surface coating—preferred when panels will undergo further on-site welding, cutting, or site painting.',
    details: [
      'Natural hot-rolled structural mill finish',
      'Allows post-delivery fabrication and welding',
      'Cost-effective option for dry sheltered indoor use',
    ],
    image: plainGratingImg,
    imageAlt: 'Uncoated black finish mild steel bar grating panel',
  },
  {
    number: '02',
    title: 'Painted Finish',
    standardTag: 'Project Primer / Topcoat',
    desc: 'Protective shop primer or industrial paint system applied according to project specification, reducing surface oxidation during site storage and installation.',
    details: [
      'Red-oxide primer or epoxy systems as specified',
      'Colour & DFT thickness per customer requirement',
      'Suitable for light indoor or coated industrial steelwork',
    ],
    image: heavyDutyGratingImg,
    imageAlt: 'Coated and finished mild steel bar grating panels stacked neatly',
  },
  {
    number: '03',
    title: 'Hot-Dip Galvanized Finish',
    standardTag: 'IS 4759 / IS 2629 Practice',
    desc: 'Metallurgical zinc coating for improved corrosion protection in outdoor, coastal, chemical, and drainage applications where specified. Galvanizing is executed in reference to IS 4759 and IS 2629 practices.',
    details: [
      'Protective zinc barrier against atmospheric corrosion',
      'Performed to IS 4759 & IS 2629 practices where specified',
      'Zinc coating mass/micron thickness confirmed per order',
    ],
    image: galvanizedGratingImg,
    imageAlt: 'Hot-dip galvanized mild steel grating showing matte zinc spangle finish beside black grating',
  },
];

export const MS_GRATINGS_AVAILABLE_FORMS = [
  {
    title: 'Walkway Grating Panels',
    badge: 'Standard & Custom Widths',
    desc: 'Open-grid pedestrian panels offering slip safety, drainage, and ventilation across plant access routes.',
    image: plainGratingImg,
  },
  {
    title: 'Industrial Platform Gratings',
    badge: 'Structural Framing Ready',
    desc: 'Load-rated flooring panels sized for mezzanine levels, pipe-rack bridges, and equipment operating decks.',
    image: heroGratingsImg,
  },
  {
    title: 'Stair Treads',
    badge: 'With Anti-Slip Nosing',
    desc: 'Grating stair treads available with diamond/chequered front nosing bars and drilled bolt-on end plates.',
    image: stairTreadGratingImg,
  },
  {
    title: 'Trench Covers',
    badge: 'Channel & Sump Fitting',
    desc: 'Heavy-load trench grating assemblies tailored to clear trench widths with optional angle-iron seating frames.',
    image: trenchCoverGratingImg,
  },
  {
    title: 'Drainage Covers',
    badge: 'Plain / Serrated Options',
    desc: 'Corrosion-protected storm water and process floor drain covers permitting rapid surface water runoff.',
    image: galvanizedGratingImg,
  },
  {
    title: 'Heavy-Duty Grating Panels',
    badge: 'High Load Specs',
    desc: 'Deep, thick bearing bar panels engineered for fork-lift bays, truck crossings, and heavy equipment areas.',
    image: heavyDutyGratingImg,
  },
  {
    title: 'Custom-Cut Grating Panels',
    badge: 'To Approved Drawing',
    desc: 'Panels notched, band-welded, or cut cleanly to accommodate vertical pipes, columns, and irregular floor layouts.',
    image: swageLockedGratingImg,
  },
  {
    title: 'Kick Plates',
    badge: 'Toe-Board Edge Protection',
    desc: 'Vertical steel flat-bar toe plates welded along platform openings and walkway edges to prevent falling tools.',
    image: serratedGratingImg,
  },
  {
    title: 'Grating Fixing Accessories',
    badge: 'Saddle Clips / M-Clips',
    desc: 'Galvanized or stainless steel M-clips (saddle clips), bottom clamps, and fasteners to lock panels onto steel beams.',
    image: fixingClipsImg,
  },
];

export const MS_GRATINGS_APPLICATIONS = [
  {
    title: 'Manufacturing Plants',
    desc: 'Production floor decking, assembly accessways, and machine maintenance platforms.',
    image: '/gallery-assets/factory/factory-shop-floor-operations.jpg',
  },
  {
    title: 'Warehouses',
    desc: 'Mezzanine storage floors, inspection catwalks, and loading bay trench drainage.',
    image: '/gallery-assets/factory/factory-overhead-crane-floor.jpg',
  },
  {
    title: 'Power Plants',
    desc: 'Boiler house galleries, turbine hall access platforms, and cable trench covers.',
    image: heavyDutyGratingImg,
  },
  {
    title: 'Petrochemical Facilities',
    desc: 'Serrated non-slip process walkways, pipe-rack bridges, and tank stair towers.',
    image: serratedGratingImg,
  },
  {
    title: 'Water Treatment Plants',
    desc: 'Hot-dip galvanized walkway spans, pump station decks, and effluent sump covers.',
    image: galvanizedGratingImg,
  },
  {
    title: 'Industrial Platforms',
    desc: 'Elevated equipment servicing floors requiring open light and air circulation.',
    image: heroGratingsImg,
  },
  {
    title: 'Factory Walkways',
    desc: 'Safe elevated pedestrian routes separating personnel foot traffic across plants.',
    image: plainGratingImg,
  },
  {
    title: 'Drainage Systems',
    desc: 'Storm-water channel covers and industrial washdown drain trenches.',
    image: trenchCoverGratingImg,
  },
  {
    title: 'Infrastructure Projects',
    desc: 'Bridge inspection catwalks, metro utility trenches, and municipal civil works.',
    image: '/gallery-assets/products/structural-beams-channels-angles.jpg',
  },
  {
    title: 'Commercial & Industrial Buildings',
    desc: 'Plant room mezzanine flooring, rooftop HVAC service walkways, and external stairs.',
    image: warehouseFacilityImg,
  },
];

export const MS_GRATINGS_QUALITY_PILLARS = [
  {
    title: 'Grade Verification',
    desc: 'Structural mild steel grade checks prior to dispatch so supplied materials align with purchase specifications.',
  },
  {
    title: 'Material Traceability',
    desc: 'Batch and mill documentation maintained against source producers wherever applicable to the order.',
  },
  {
    title: 'Mill Test Certificates',
    desc: 'Mill Test Certificates (MTC) supplied with traceable orders where provided by the originating mill or producer.',
  },
  {
    title: 'Dimensional Inspection',
    desc: 'Pre-dispatch inspection covering panel length, width, bearing bar depth, bar thickness, and cross-bar pitch.',
  },
  {
    title: 'Third-Party Inspection',
    desc: 'Independent laboratory testing or agency witness inspection arranged subject to prior order agreement.',
  },
  {
    title: 'Galvanizing Documentation',
    desc: 'Hot-dip galvanizing test documentation and IS 4759 coating verification records supplied where specified.',
  },
];

export const MS_GRATINGS_FAQS = [
  {
    q: 'What are Mild Steel Gratings?',
    a: 'Mild Steel Gratings are open-grid metal flooring panels manufactured by joining parallel load-bearing steel flat bars with transverse cross bars. They deliver high structural load capacity while allowing airflow, light transmission, and fluid drainage.',
  },
  {
    q: 'What is the difference between plain and serrated MS gratings?',
    a: 'Plain MS gratings feature flat, smooth top edges on the bearing bars for clean walking surfaces in general dry areas. Serrated MS gratings have V-shaped teeth notched along the upper edges of the bearing bars to improve slip grip in wet, oily, or inclined environments.',
  },
  {
    q: 'What is forge-welded grating?',
    a: 'Forge-welded grating is produced by pressing twisted square cross bars into load-bearing bars using simultaneous high electric current and hydraulic pressure. This fuses every bar junction into a solid, rigid grid panel.',
  },
  {
    q: 'What is swage-locked grating?',
    a: 'Swage-locked grating is made by inserting cross bars through pre-punched slots in the load-bearing bars and cold-pressing (swaging) them under mechanical pressure so the grid locks tightly without weld spatter.',
  },
  {
    q: 'What bearing bar sizes are available?',
    a: 'Common indicative bearing bar depths span 25 mm to 65 mm and thicknesses range from 3 mm to 6 mm (such as 25×3 mm, 25×5 mm, 30×5 mm, or 40×5 mm). Deeper or thicker sections for heavy-duty loading can be arranged on order subject to engineering requirements.',
  },
  {
    q: 'What is bearing bar pitch?',
    a: 'Bearing bar pitch refers to the center-to-center spacing between adjacent load-bearing bars—typically 30 mm, 40 mm, or 50 mm. A tighter pitch increases the number of bearing bars per metre of width for greater load support and narrower open slots.',
  },
  {
    q: 'Can MS gratings be hot-dip galvanized?',
    a: 'Yes. Uncoated mild steel gratings can be supplied hot-dip galvanized to IS 4759 (following IS 2629 hot-dip galvanizing practices) for corrosion protection where specified. Specific zinc coating mass depends on steel section thickness and order confirmation.',
  },
  {
    q: 'Can MS gratings be customized according to drawings?',
    a: 'Yes. Panels can be sourced or customized to approved customer drawings—including custom lengths and widths, circular pipe cutouts, skewed trims, end banding, welded toe/kick plates, and bolted stair tread end plates.',
  },
  {
    q: 'How do I select the correct grating for a specific load?',
    a: 'Correct sizing depends on the clear unsupported span, bearing bar depth and thickness, bearing bar pitch, steel grade (e.g., IS 2062 E250 or E350), and whether loads are pedestrian uniform loads or heavy wheel loads. Share your span and load criteria so our team can assist.',
  },
  {
    q: 'Are Mill Test Certificates available?',
    a: 'Yes, Mill Test Certificates (MTC) are provided where supplied for the ordered structural grade lot. Independent third-party inspection and galvanizing documentation can also be arranged on prior agreement.',
  },
  {
    q: 'Can MS grating panels be used for industrial walkways?',
    a: 'Yes. Industrial plant walkways, mezzanine decks, pipe-rack maintenance paths, and machinery access platforms are primary applications for plain and serrated MS gratings.',
  },
  {
    q: 'How can I request a quotation?',
    a: 'Fill out the "Looking for the Right MS Grating?" quotation form on this page with your grating type, grade, dimensions, finish, and quantity—submitting opens a pre-formatted WhatsApp enquiry addressed directly to +91 94268 77168.',
  },
];
