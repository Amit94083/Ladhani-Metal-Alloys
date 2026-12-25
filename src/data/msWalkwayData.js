// Complete technical data for the MS Gratings – Walkway Panels product page.
// Verified against IS 2062:2011, IS 4759, IS 2629, BS 4592, and ANSI/NAAMM MBG 531 & MBG 532.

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

export const WALKWAY_HERO = {
  breadcrumbs: [
    { label: 'Products', to: '/products' },
    { label: 'Mild Steel (MS)', to: '/products/mild-steel' },
    { label: 'MS Gratings', to: '/products/mild-steel/ms-gratings' },
    { label: 'MS Gratings – Walkway Panels' },
  ],
  eyebrow: 'MILD STEEL PRODUCTS',
  title: 'MS Gratings – Walkway Panels',
  subheading: 'Strong. Durable. Safe Industrial Access Solutions.',
  description: [
    'Ladhani Metal Alloys supplies Mild Steel Grating Walkway Panels designed for industrial flooring, elevated platforms, factory walkways, maintenance access areas and infrastructure applications.',
    'Our walkway grating solutions can be sourced in different bearing bar sizes, spacing configurations, panel dimensions and surface finishes to suit specific project requirements.',
  ],
  highlights: [
    'Heavy-Duty Steel Construction',
    'Plain & Serrated Options',
    'Custom Panel Dimensions',
    'Multiple Surface Finishes',
    'Project-Based Sourcing',
  ],
  image: heroGratingsImg,
};

export const WALKWAY_TYPES = [
  {
    code: 'A',
    title: 'Plain MS Walkway Gratings',
    supplyStatus: 'Stock Profiles / Cut to Order',
    desc: 'Smooth top-edge bearing bars for general industrial walkways, dry interior catwalks, and utility platforms.',
    meta: 'Smooth flat bar top • Pitch 30 / 40 / 50 mm (indicative)',
    image: plainGratingImg,
    imageAlt: 'Plain mild steel walkway grating panel with smooth bearing bars',
  },
  {
    code: 'B',
    title: 'Serrated MS Walkway Gratings',
    supplyStatus: 'Arranged on Order',
    desc: 'Notched serrated bearing-bar surfaces engineered for improved slip resistance in wet, oily, and washdown industrial walkways.',
    meta: 'Serrated anti-slip tooth profile • Enhanced traction',
    image: serratedGratingImg,
    imageAlt: 'Serrated mild steel walkway grating showing notched anti-slip edges',
  },
  {
    code: 'C',
    title: 'Heavy-Duty Walkway Gratings',
    supplyStatus: 'Project-Specific on Order',
    desc: 'Deeper and thicker load-bearing bars built for applications carrying higher imposed equipment or traffic loads, subject to engineering design and load verification.',
    meta: 'Higher imposed load designs • Engineering verification required',
    image: heavyDutyGratingImg,
    imageAlt: 'Heavy-duty mild steel walkway grating panels with thick deep bearing bars',
  },
  {
    code: 'D',
    title: 'Galvanized MS Walkway Gratings',
    supplyStatus: 'Arranged on Order',
    desc: 'Hot-dip galvanized mild steel gratings providing durable zinc barrier protection for outdoor structures, humid plants, and water treatment walkways.',
    meta: 'IS 4759 / ASTM A123 reference • Corrosion protection',
    image: galvanizedGratingImg,
    imageAlt: 'Hot-dip galvanized mild steel walkway grating panel with matte zinc finish',
  },
  {
    code: 'E',
    title: 'Painted MS Walkway Gratings',
    supplyStatus: 'Arranged on Order',
    desc: 'Shop-primed or painted surface options suited for sheltered indoor walkways and colour-coded plant maintenance structures.',
    meta: 'Protective primer or epoxy system as specified',
    image: null,
    imageAlt: 'Painted MS walkway grating finish option',
    noPhotoLabel: 'Custom Primer / Industrial Paint Finish',
  },
  {
    code: 'F',
    title: 'Custom Walkway Grating Panels',
    supplyStatus: 'Sourced to Customer Drawing',
    desc: 'Walkway grating panels sourced or arranged to customer drawings, custom span lengths, pipe cutouts, skewed corners, and end-banding details.',
    meta: 'Custom cutouts, banding & panel dimensions to GA drawing',
    image: swageLockedGratingImg,
    imageAlt: 'Custom swage-locked and precision fabricated mild steel walkway grating panel',
  },
];

export const WALKWAY_COMPONENTS_GUIDE = [
  {
    term: 'Bearing Bars',
    desc: 'The main load-carrying flat steel bars running parallel to the unsupported span direction between structural beams.',
  },
  {
    term: 'Cross Bars',
    desc: 'Transverse twisted square, round, or flat bars joining and stabilizing the bearing bars at regular intervals.',
  },
  {
    term: 'Bearing Bar Pitch',
    desc: 'The centre-to-centre distance between adjacent bearing bars (commonly 30, 40, or 50 mm in indicative reference ranges).',
  },
  {
    term: 'Cross Bar Pitch',
    desc: 'The centre-to-centre spacing between adjacent transverse cross bars (typically 50 mm or 100 mm).',
  },
  {
    term: 'Bearing Bar Depth',
    desc: 'The vertical height of the bearing bar—the primary geometric factor controlling bending stiffness and load capacity.',
  },
  {
    term: 'Bearing Bar Thickness',
    desc: 'The thickness of the flat load-carrying bar (typically 3–6 mm in standard walkway ranges).',
  },
  {
    term: 'End Banding',
    desc: 'Flat steel trim bars welded across the open bearing-bar ends to close off panels, distribute edge loads, and brace cutouts.',
  },
  {
    term: 'Fixing Clips',
    desc: 'Mechanical saddle clips (M-clips), bottom clamps, and hold-down fasteners securing panels to supporting steelwork without site welding.',
  },
];

export const WALKWAY_SPECIFICATIONS = [
  { param: 'Material', value: 'Mild Steel' },
  { param: 'Common grade', value: 'IS 2062 E250 (E275 / E350 as per project requirement)' },
  { param: 'Bearing bar depth', value: '20–65 mm (indicative reference range)' },
  { param: 'Bearing bar thickness', value: '3–6 mm (indicative reference range)' },
  { param: 'Bearing bar pitch', value: '30 / 40 / 50 mm' },
  { param: 'Cross bar spacing', value: '50 / 100 mm' },
  { param: 'Cross bar type', value: 'Twisted square bar or specified profile' },
  { param: 'Panel width', value: 'Up to approximately 1000 mm in referenced ranges' },
  { param: 'Panel length', value: 'Up to approximately 6000 mm in referenced ranges' },
  { param: 'Surface', value: 'Plain / Serrated' },
  { param: 'Construction', value: 'Forge-Welded / Swage-Locked' },
  { param: 'Surface treatment', value: 'Black / Painted / Hot-Dip Galvanized' },
  { param: 'Edge finish', value: 'Banded / As specified' },
  { param: 'Panel shape', value: 'Rectangular / Custom-cut' },
  { param: 'Customization', value: 'According to approved drawings' },
];

export const LOAD_SELECTION_FACTORS = [
  'Clear support span between structural beams or ledges',
  'Bearing bar depth and thickness',
  'Bearing bar centre-to-centre spacing (pitch)',
  'Transverse cross bar spacing and joint type',
  'Uniformly distributed pedestrian or storage load',
  'Concentrated wheel, trolley, or footfall loads',
  'Allowable deflection limit for personnel comfort & code compliance',
  'Support beam seating width and fixing clip arrangements',
  'Type of traffic: maintenance foot traffic vs wheeled/equipment traffic',
];

export const LOAD_CONCEPTS = [
  {
    title: 'Uniformly Distributed Load (UDL)',
    desc: 'Total weight spread evenly across the full walkway panel area (expressed in kN/m² or kg/m²), such as distributed personnel traffic along an industrial catwalk.',
  },
  {
    title: 'Concentrated Load',
    desc: 'Focused load applied at a single narrow line or point along the span (expressed in kN/m of width or kN), such as a wheel axle, ladder foot, or maintenance hoist base.',
  },
  {
    title: 'Deflection',
    desc: 'Vertical bending displacement under load at mid-span. Applicable grating standards (such as BS 4592 and ANSI/NAAMM MBG 531) limit deflection so walkways feel rigid and safe underfoot.',
  },
  {
    title: 'Simple Span vs Continuous Span',
    desc: 'A simple-span panel rests across two end supports, while a continuous-span panel extends across three or more intermediate supports—reducing mid-span bending stress and deflection.',
  },
];

export const WALKWAY_SURFACE_FINISHES = [
  {
    code: '01',
    title: 'Black / Uncoated',
    tag: 'Self-Colour / Mill Condition',
    desc: 'Supplied in natural mild steel condition for dry indoor service or where site fabrication, welding, and field painting will follow installation.',
    image: plainGratingImg,
    imageAlt: 'Uncoated black mild steel walkway grating panel',
  },
  {
    code: '02',
    title: 'Painted',
    tag: 'Protective Coating System',
    desc: 'Protective primer or industrial paint finish applied according to project specification to shield walkway panels against shop-floor moisture and dust.',
    image: heavyDutyGratingImg,
    imageAlt: 'Finished mild steel walkway grating stack',
  },
  {
    code: '03',
    title: 'Hot-Dip Galvanized',
    tag: 'IS 4759 / IS 2629 / ASTM A123',
    desc: 'Metallurgical zinc coating for enhanced atmospheric and chemical corrosion protection across outdoor walkways. References IS 4759, IS 2629, and ASTM A123 where specified; exact coating mass/thickness depends on verified order specifications.',
    image: galvanizedGratingImg,
    imageAlt: 'Hot-dip galvanized zinc-coated mild steel walkway grating',
  },
];

export const WALKWAY_SYSTEM_COMPONENTS = [
  {
    title: '1. MS Grating Walkway Panels',
    desc: 'Primary open-grid panels cut or supplied in standard or drawing-specified walkway widths and spans.',
    image: plainGratingImg,
  },
  {
    title: '2. Industrial Platform Gratings',
    desc: 'Modular multi-panel decking systems arranged for elevated machinery and process floors.',
    image: heroGratingsImg,
  },
  {
    title: '3. Grating Stair Treads',
    desc: 'Individual step treads combining open grating bar panels with anti-slip nosing and end mounting plates.',
    image: stairTreadGratingImg,
  },
  {
    title: '4. Checker Plate Nosing',
    desc: 'Raised-pattern or perforated steel front nosing bars welded to leading stair and walkway step edges.',
    image: '/images/mild-steel/ms-chequered-plate.png',
  },
  {
    title: '5. Grating Fixing Clips',
    desc: 'Top-fitting clip assemblies designed to clamp walkway panels to structural flanges cleanly.',
    image: fixingClipsImg,
  },
  {
    title: '6. Saddle Clips',
    desc: 'M-shaped stamped steel clips straddling two adjacent bearing bars to hold gratings flat under vibration.',
    image: fixingClipsImg,
  },
  {
    title: '7. Hold-Down Bolts',
    desc: 'Threaded bolts, carriage screws, nuts, and bottom friction plates anchoring fixing clips to steel beams.',
    image: fixingClipsImg,
  },
  {
    title: '8. End Plates',
    desc: 'Pre-punched flat steel end plates welded to stair treads and removable panels for bolted stringer attachment.',
    image: stairTreadGratingImg,
  },
  {
    title: '9. Kick Plates / Toe Plates',
    desc: 'Vertical perimeter flat bars along walkway sides preventing tools and fasteners from falling off elevated platforms.',
    image: fixingClipsImg,
  },
  {
    title: '10. Supporting Steel Frames',
    desc: 'Structural IS 2062 angles, channels, and I-beams forming embedded trench curbs and elevated walkway stringers.',
    image: '/images/mild-steel/ms-beam-channel.png',
  },
  {
    title: '11. Handrail Systems',
    desc: 'Tubular stanchion and safety rail assemblies arranged subject to project specifications and fabrication scope.',
    image: null,
    noPhotoLabel: 'Subject to Project Specification',
  },
  {
    title: '12. Hinged Grating Panels',
    desc: 'Pivot-hinged removable floor hatches for valve pit, sump, and pump inspection access where specified.',
    image: trenchCoverGratingImg,
  },
];

export const WALKWAY_APPLICATIONS = [
  {
    title: 'Manufacturing Facilities',
    desc: 'Safe maintenance catwalks above production lines and CNC machinery bays.',
    image: '/gallery-assets/factory/factory-shop-floor-operations.jpg',
  },
  {
    title: 'Steel Plants',
    desc: 'High-load furnace access galleries, rolling mill catwalks, and inspection walkways.',
    image: heavyDutyGratingImg,
  },
  {
    title: 'Industrial Warehouses',
    desc: 'Mezzanine racking walkways, ventilation decks, and loading bay trench gratings.',
    image: '/gallery-assets/factory/factory-overhead-crane-floor.jpg',
  },
  {
    title: 'Power Plants',
    desc: 'Boiler staging levels, turbine hall access platforms, and utility trench walkways.',
    image: heroGratingsImg,
  },
  {
    title: 'Petrochemical Facilities',
    desc: 'Serrated anti-slip pipe-rack walkways, compressor decks, and tank stair towers.',
    image: serratedGratingImg,
  },
  {
    title: 'Water Treatment Plants',
    desc: 'Hot-dip galvanized walkway bridges over clarifiers, aeration tanks, and pump pits.',
    image: galvanizedGratingImg,
  },
  {
    title: 'Factory Maintenance Walkways',
    desc: 'Elevated service corridors over piping, conveyors, and process utilities.',
    image: plainGratingImg,
  },
  {
    title: 'Elevated Platforms',
    desc: 'Open-grid working decks providing light transmission and unobstructed airflow.',
    image: swageLockedGratingImg,
  },
  {
    title: 'Industrial Staircases',
    desc: 'Anti-slip open-grid stair treads for exterior process towers and mezzanine stairs.',
    image: stairTreadGratingImg,
  },
  {
    title: 'Drainage and Inspection Channels',
    desc: 'Removable trench and gutter covers supporting washdown drainage access.',
    image: trenchCoverGratingImg,
  },
  {
    title: 'Infrastructure Facilities',
    desc: 'Bridge inspection catwalks, utility tunnels, and public works walkways.',
    image: '/gallery-assets/products/structural-beams-channels-angles.jpg',
  },
  {
    title: 'Equipment Access Platforms',
    desc: 'Custom-cut surround decking around tanks, heat exchangers, and chillers.',
    image: warehouseFacilityImg,
  },
];

// Reuses verified IS 2062:2011 Table 2 values (distinct per grade & thickness)
export const WALKWAY_MECHANICAL_TABLE = [
  {
    grade: 'IS 2062 E250',
    qualities: 'A, BR, B0, C',
    tensileMin: '410 MPa',
    yieldUnder20: '250 MPa',
    yield20To40: '240 MPa',
    yieldOver40: '230 MPa',
    elongationMin: '23%',
  },
  {
    grade: 'IS 2062 E275',
    qualities: 'A, BR, B0, C',
    tensileMin: '430 MPa',
    yieldUnder20: '275 MPa',
    yield20To40: '265 MPa',
    yieldOver40: '255 MPa',
    elongationMin: '22%',
  },
  {
    grade: 'IS 2062 E350',
    qualities: 'A, BR, B0, C',
    tensileMin: '490 MPa',
    yieldUnder20: '350 MPa',
    yield20To40: '340 MPa',
    yieldOver40: '330 MPa',
    elongationMin: '22%',
  },
];

export const WALKWAY_QUALITY_POINTS = [
  {
    title: 'Material Grade Verification',
    desc: 'Incoming structural steel grades verified prior to dispatch against purchase order specifications.',
  },
  {
    title: 'Dimensional Checks',
    desc: 'Inspection of panel width, length, bearing bar depth/thickness, pitch spacing, and squareness.',
  },
  {
    title: 'Heat & Batch Traceability',
    desc: 'Heat and batch references maintained with source mill documentation wherever supplied.',
  },
  {
    title: 'Mill Test Certificates',
    desc: 'Mill Test Certificates (MTC) supplied with orders where provided by the originating mill.',
  },
  {
    title: 'Inspection Documentation',
    desc: 'Galvanizing thickness/uniformity or dimensional inspection logs supplied where applicable.',
  },
  {
    title: 'Third-Party Inspection',
    desc: 'Independent laboratory testing or agency witness inspection arranged subject to order terms.',
  },
];

export const WHY_LADHANI_WALKWAY = [
  {
    title: '40+ Years of Experience (Est. 1986)',
    desc: 'Established in Bilimora, Gujarat in 1986—four decades supporting industrial metal procurement.',
  },
  {
    title: 'Broad Ferrous & Non-Ferrous Portfolio',
    desc: 'One-stop sourcing alongside structural beams, channels, angles, pipes, and plates.',
  },
  {
    title: 'Custom Project-Based Sourcing',
    desc: 'Special bar sizes, pitches, cutouts, and panel layouts arranged to customer drawings.',
  },
  {
    title: 'Multiple Grades & Finishes on Request',
    desc: 'Access to IS 2062 grades in uncoated, painted, and hot-dip galvanized conditions.',
  },
  {
    title: 'Mill Test Certificates Where Available',
    desc: 'Heat-traceable MTCs and ISO 9001:2015 company quality management procedures.',
  },
  {
    title: 'Products Arranged on Order',
    desc: 'Transparent sourcing—specialized walkway variants are arranged on order subject to availability.',
  },
];

export const WALKWAY_GALLERY = [
  {
    title: 'Plain MS Grating Panels',
    caption: 'Smooth top-surface forge-welded panels for general factory walkways.',
    image: plainGratingImg,
  },
  {
    title: 'Serrated MS Grating Panels',
    caption: 'Notched anti-slip bearing bars for oil, water, and process decks.',
    image: serratedGratingImg,
  },
  {
    title: 'Galvanized Grating Walkways',
    caption: 'Hot-dip galvanized zinc-coated panels for corrosive or outdoor service.',
    image: galvanizedGratingImg,
  },
  {
    title: 'Industrial Elevated Platforms',
    caption: 'Stacked heavy bar grating panels prepared for multi-tier platform decking.',
    image: heroGratingsImg,
  },
  {
    title: 'Installed Industrial Flooring & Trench Runs',
    caption: 'Flush-seated steel grating runs installed in industrial floor channels.',
    image: trenchCoverGratingImg,
  },
  {
    title: 'Grating Stair Treads',
    caption: 'Anti-slip perforated front nosing treads with bolted side end plates.',
    image: stairTreadGratingImg,
  },
  {
    title: 'Grating Fixing Accessories',
    caption: 'M-clips (saddle clips), J-bolts, nuts, and welded perimeter kick plates.',
    image: fixingClipsImg,
  },
  {
    title: 'Heavy-Duty & Swage-Locked Stockyard View',
    caption: 'Heavy load-bearing bar gratings and precision swage-locked grid assemblies.',
    image: heavyDutyGratingImg,
  },
];

export const WALKWAY_FAQS = [
  {
    q: 'What are MS grating walkway panels?',
    a: 'MS grating walkway panels are open-grid steel flooring units constructed from parallel load-bearing mild steel flat bars joined by transverse cross bars. They allow airflow, drainage, and light transmission while carrying industrial foot or equipment loads.',
  },
  {
    q: 'What is the difference between plain and serrated grating?',
    a: 'Plain grating has smooth flat top bearing bar surfaces suitable for dry interior walkways. Serrated grating features V-notched serrations along the upper edges of the bearing bars to boost slip grip in wet, oily, or inclined environments.',
  },
  {
    q: 'Which bearing bar sizes are commonly used?',
    a: 'Indicative reference walkway grating sizes commonly range from 20 mm to 65 mm in bearing bar depth and 3 mm to 6 mm in thickness (for instance 25×3 mm, 25×5 mm, 32×5 mm, or 40×5 mm), with heavier sections specified for heavy-duty loads.',
  },
  {
    q: 'What is bearing bar pitch?',
    a: 'Bearing bar pitch is the centre-to-centre spacing between adjacent load-bearing bars—commonly 30 mm, 40 mm, or 50 mm. Smaller pitches place more bearing bars across each panel width to carry greater load and reduce slot width.',
  },
  {
    q: 'What is cross bar spacing?',
    a: 'Cross bar spacing is the centre-to-centre distance between adjacent transverse bars, typically 50 mm or 100 mm. It determines lateral bar restraint and open mesh opening dimensions.',
  },
  {
    q: 'Are galvanized walkway gratings available?',
    a: 'Yes. Hot-dip galvanized mild steel walkway gratings can be arranged where specified, referencing standards such as IS 4759, IS 2629, and ASTM A123. Coating thickness requirements are confirmed per project order.',
  },
  {
    q: 'Can walkway panels be customized?',
    a: 'Yes. Panels can be arranged to project dimensions including custom spans, widths, skewed ends, circular pipe cutouts, welded end banding, and perimeter toe/kick plates according to approved drawings.',
  },
  {
    q: 'What is the difference between forge-welded and swage-locked grating?',
    a: 'Forge-welded grating fuses twisted square cross bars into bearing bars via high-current pressure welding for permanent rigidity. Swage-locked grating mechanically presses cross bars into punched bearing bar slots for clean architectural joints without weld beads.',
  },
  {
    q: 'How is grating load capacity calculated?',
    a: 'Load capacity is determined by structural engineers based on the clear support span, bearing bar depth and thickness, bearing bar pitch, steel yield grade (e.g., IS 2062 E250 or E350), load type (UDL vs concentrated), and allowable deflection limits in standards like ANSI/NAAMM MBG 531, MBG 532, or BS 4592.',
  },
  {
    q: 'What is the purpose of grating fixing clips?',
    a: 'Fixing clips (such as M-clips or saddle clips paired with hold-down bolts) mechanically clamp walkway panels onto supporting steel beam flanges without requiring field welding, simplifying future panel removal for maintenance.',
  },
  {
    q: 'Can MS gratings be used for industrial staircases?',
    a: 'Yes. Grating stair treads are specifically sized steps built from open bar grating with anti-slip perforated or chequered front nosing bars and drilled end plates for bolting to staircase stringers.',
  },
  {
    q: 'Are Mill Test Certificates available?',
    a: 'Yes, Mill Test Certificates (MTC) are provided where supplied for traceable structural steel lots. Additional third-party testing or galvanizing records can be arranged subject to prior order terms.',
  },
  {
    q: 'Can grating panels be supplied according to project drawings?',
    a: 'Yes. Share your General Arrangement (GA) layout, panel numbering schedule, cutout dimensions, and edge-banding specs through our enquiry form or WhatsApp so we can arrange custom sourcing.',
  },
  {
    q: 'How can I request a quotation?',
    a: 'Complete the "Get a Quote for MS Walkway Gratings" form on this page with your dimensions, grade, finish, and quantity. Clicking "Request a Quote" generates a formatted WhatsApp enquiry addressed directly to +91 94268 77168.',
  },
];
