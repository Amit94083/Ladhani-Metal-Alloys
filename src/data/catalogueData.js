import zincNonFerrousImg from '@/assets/zinc-non-ferrous.jpg';
import heroGratingsImg from '@/assets/ms-gratings/hero-ms-gratings.jpg';

const ARRANGED_ON_REQUEST = 'Available dimensions and grades can be arranged on request, subject to availability.';

// Verified material categories structured for the 3-level catalogue:
// 1) /products -> Ferrous & Non-Ferrous categories
// 2) /products/:categorySlug -> Category detail, grades, product forms & technical specs
// 3) /products/:categorySlug/:productSlug -> Individual product detail page (with product-specific specSheet)
export const catalogueCategories = [
  // ═══════════════════════════════════════════════════════════════════════════
  // A. FERROUS METALS
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: 'stainless-steel',
    homeSectionId: 'stainless',
    name: 'Stainless Steel',
    shortName: 'Stainless Steel (SS)',
    metalType: 'Ferrous',
    shortDesc:
      'Stockist & supplier of SS 304 and SS 316 sheets, heavy plates, round/square/flat bars, pipes, fittings, and fasteners, plus specialty grades on order.',
    heroImage: '/images/stainless-steel/ss-sheet.png',
    about: {
      whatIs:
        'Stainless steel is a chromium-bearing iron alloy containing at least 10.5% chromium to form a self-healing passive oxide layer that resists corrosion, staining, and oxidation.',
      characteristics: [
        'Strong resistance to oxidation, pitting, and chemical attack in process, food, pharma, and coastal environments.',
        'Clean industrial surface finishes (2B, BA, No. 4, HRAP No. 1, and Bright Drawn) suited to sanitary and architectural work.',
        'Reliable weldability and ductility across austenitic SS 304 / 304L and molybdenum-alloyed SS 316 / 316L.',
      ],
      commonUses:
        'Used extensively in pharmaceutical machinery, dairy and food processing lines, chemical storage tanks, commercial kitchens, architectural fabrication, and process piping.',
      whyChoose:
        'As an ISO 9001:2015 certified stockist and supplier, Ladhani Metal Alloys maintains core inventory in SS 304 / 316 and arranges specialty stainless grades on customer order with Mill Test Certificates where available.',
    },
    grades: [
      {
        name: 'SS 304 / 304L',
        standard: 'ASTM A240 / A276 / A312',
        summary:
          'Primary stocked austenitic stainless steel offering balanced corrosion resistance, formability, and weldability.',
        availability: 'Ready Stock (Core Sizes)',
      },
      {
        name: 'SS 316 / 316L',
        standard: 'Marine & Process Grade',
        summary:
          'Molybdenum-alloyed austenitic grade with improved chloride pitting resistance for chemical, pharma, and coastal plants.',
        availability: 'Ready Stock (Core Sizes)',
      },
      {
        name: 'SS 201 / 202 / 310S / 321 / 410 / 430',
        standard: 'Specialty Grades on Request',
        summary:
          'Heat-resisting, ferritic, martensitic, and 200-series stainless steel grades arranged on customer order subject to availability.',
        availability: 'Arranged on Order',
      },
    ],
    industries: ['food-pharma', 'marine', 'plumbing', 'construction', 'oil-gas', 'fabrication'],
    relatedSlugs: ['mild-steel', 'alloy-steel', 'sheets-coils'],
    products: [
      {
        slug: 'sheets',
        name: 'SS Sheets',
        formLabel: 'Sheets',
        image: '/images/stainless-steel/ss-sheet.png',
        shortIntro:
          'Cold-rolled Stainless Steel sheets (0.5 mm – 6 mm) conforming to ASTM A240 / A480 in SS 304 and SS 316 with 2B, BA, and No. 4 finishes.',
        overview:
          'Flat-rolled Stainless Steel sheets supplied by Ladhani Metal Alloys for sanitary equipment, commercial kitchens, chemical tanks, and cladding. Core stock focuses on SS 304 / 304L and SS 316 / 316L from 0.5 mm to 6 mm thickness; special alloys and sheet sizes are arranged on order.',
        grades: ['SS 304 / 304L', 'SS 316 / 316L', 'Specialty Grades on Order'],
        sizeRange: '1000×2000 mm / 1250×2500 mm (Indicative) / Custom Cut',
        thickness: '0.5 mm – 6 mm',
        finish: '2B, BA, No. 4, PVC-Coated (Option)',
        standard: 'ASTM A240 / ASME SA240 / ASTM A480',
        specSheet: [
          { param: 'Product Form', value: 'Cold-Rolled Stainless Steel Flat Sheet (up to 6 mm)' },
          { param: 'Thickness Range', value: '0.5 mm – 6 mm (stocked gauges; specialty gauges on order)' },
          { param: 'Width & Length', value: 'Common references: 1000×2000 mm, 1250×2500 mm, 1500×3000 mm; custom shearing available' },
          { param: 'Core Grades', value: 'SS 304 / 304L, SS 316 / 316L (other ASTM grades arranged on request)' },
          { param: 'Surface Finishes', value: '2B (Cold Rolled), BA (Bright Annealed), No. 4 (Brushed), No. 8 (Mirror on order)' },
          { param: 'Applicable Standards', value: 'ASTM A240 / ASME SA240, ASTM A480 tolerances' },
          { param: 'Supply Scope', value: 'Ready stock in core sizes • Custom sourcing on order subject to availability' },
        ],
        dimensions: [
          'Thickness range: 0.5 mm – 6 mm in core austenitic grades.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['2B Cold Rolled Finish', 'BA (Bright Annealed)', 'No. 4 Satin Brushed Finish'],
        applications: ['food-pharma', 'construction', 'fabrication'],
        faqs: [
          {
            q: 'Which stainless steel sheet grades are stocked?',
            a: 'We regularly supply SS 304 / 304L and SS 316 / 316L sheets in 0.5 mm to 6 mm thickness. Additional grades (SS 202, SS 310S, SS 430, etc.) can be arranged on order subject to availability.',
          },
          {
            q: 'What surface finishes are available on SS Sheets?',
            a: 'SS Sheets are commonly supplied in 2B, BA, and No. 4 brushed finishes. Contact our team to confirm current widths, lengths, and protective PVC masking options.',
          },
        ],
      },
      {
        slug: 'plates',
        name: 'SS Plates',
        formLabel: 'Plates',
        image: '/images/stainless-steel/ss-plate.png',
        shortIntro:
          'Hot-rolled, annealed and pickled (HRAP) Stainless Steel plates (6 mm – 100 mm) per ASTM A240 for vessels, reactors, and structural bases.',
        overview:
          'Heavy-gauge Stainless Steel plates stocked in SS 304 / 304L and SS 316 / 316L for chemical reactors, pressure vessels, heat exchanger tube sheets, and heavy flanges, with Mill Test Certificates supplied where available.',
        grades: ['SS 304 / 304L', 'SS 316 / 316L', 'Special Grades on Order'],
        sizeRange: 'Standard Mill Plates & Custom Cut Blanks',
        thickness: '6 mm – 100 mm',
        finish: 'HRAP (No. 1 Hot Rolled Annealed & Pickled)',
        standard: 'ASTM A240 / ASME SA240',
        specSheet: [
          { param: 'Product Form', value: 'Heavy Hot-Rolled Stainless Steel Plate (6 mm and above)' },
          { param: 'Thickness Range', value: '6 mm – 100 mm (thicker plates/slabs arranged on order)' },
          { param: 'Width & Length', value: '1250×2500 mm, 1500×3000 mm, 2000×6000 mm (ref.) / Custom cut' },
          { param: 'Surface Finish', value: 'No. 1 / HRAP (Hot Rolled, Annealed & Pickled)' },
          { param: 'Applicable Standards', value: 'ASTM A240 / ASME SA240, ASTM A480' },
          { param: 'Supply Scope', value: 'Core stock in 304/316 • Cut pieces & specialty grades on order' },
        ],
        dimensions: [
          'Plate thickness reference: 6 mm – 100 mm.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled, Annealed & Pickled (HRAP / No. 1)'],
        applications: ['food-pharma', 'oil-gas', 'marine'],
        faqs: [
          {
            q: 'What thickness range is supplied for SS Plates?',
            a: 'SS Plates cover 6 mm to 100 mm thickness in SS 304 / 304L and SS 316 / 316L, with thicker sections arranged on order.',
          },
          {
            q: 'Are Mill Test Certificates provided with SS Plates?',
            a: 'Yes, Mill Test Certificates (MTC) are provided where supplied for traceable consignments, and third-party inspection can be arranged on request.',
          },
        ],
      },
      {
        slug: 'round-bars',
        name: 'SS Round Bars / Rods',
        formLabel: 'Round Bars',
        image: '/images/stainless-steel/ss-round-bar.png',
        shortIntro:
          'Solid Stainless Steel round bars per ASTM A276 / A484 in SS 304 and SS 316 with Bright Drawn, Peeled, or Polished surface condition.',
        overview:
          'Stainless Steel solid round bars supplied in core grades SS 304 / 304L and SS 316 / 316L for CNC turning, pump shafts, agitator rods, and valve stems. In-house band-saw cutting supports cut-to-length supply.',
        grades: ['SS 304 / 304L', 'SS 316 / 316L', 'ASTM A276 / A479'],
        sizeRange: 'Dia: 6 mm – 200 mm+ (Subject to Stock)',
        thickness: 'Solid Round Bar',
        finish: 'Bright / Centreless Ground / Black',
        standard: 'ASTM A276 / ASTM A484 / IS 6603',
        specSheet: [
          { param: 'Product Form', value: 'Solid Cylindrical Round Bar / Rod' },
          { param: 'Diameter Range', value: 'Common bar diameters stocked (exact stocked OD & special diameters confirmed on enquiry)' },
          { param: 'Length', value: 'Standard ~3 m / 6 m mill lengths or band-saw cut-to-length' },
          { param: 'Grades', value: 'SS 304 / 304L, SS 316 / 316L (other grades on customer order)' },
          { param: 'Surface Condition', value: 'Cold Drawn Bright, Centreless Ground, Turned/Peeled, Hot Rolled Black' },
          { param: 'Applicable Standards', value: 'ASTM A276, ASTM A479, ASTM A484 tolerances, IS 6603' },
        ],
        dimensions: [
          'Standard round bar diameters in 3–6 m lengths or band-saw cut lengths.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Cold Drawn Bright', 'Centreless Ground & Polished', 'Hot Rolled / Peeled'],
        applications: ['food-pharma', 'marine', 'fabrication', 'machinery'],
        faqs: [
          {
            q: 'Are cut-to-length SS Round Bars available?',
            a: 'Yes, solid SS round bars can be cut to required project lengths on our band-saw machines.',
          },
        ],
      },
      {
        slug: 'square-bars',
        name: 'SS Square Bars',
        formLabel: 'Square Bars',
        image: '/images/stainless-steel/ss-square-bar.png',
        shortIntro:
          'Cold-drawn bright and hot-rolled SS 304 / 316 square bars per ASTM A276 for machine keys, architectural frames, and hardware.',
        overview:
          'Precision-drawn and hot-rolled Stainless Steel square bars offering uniform cross-section geometry for fabrication, shaft keys, and plant fixtures.',
        grades: ['SS 304 / 304L', 'SS 316 / 316L'],
        sizeRange: 'Standard Square Sections (Indicative)',
        thickness: 'Solid Square Profile',
        finish: 'Cold Drawn Bright / HRAP',
        standard: 'ASTM A276 / ASTM A484',
        specSheet: [
          { param: 'Product Form', value: 'Solid Square Bar' },
          { param: 'Side Dimensions', value: 'Common standard square section sizes; special sizes arranged on order' },
          { param: 'Length', value: 'Standard ~3 m / 6 m lengths or custom cut' },
          { param: 'Manufacturing Process', value: 'Cold Drawn Bright or Hot Rolled Pickled' },
          { param: 'Applicable Standards', value: 'ASTM A276 / ASTM A484' },
        ],
        dimensions: [
          'Standard square cross-sections in ~3–6 m lengths.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Cold Drawn Bright', 'Hot Rolled, Annealed & Pickled'],
        applications: ['construction', 'fabrication'],
        faqs: [
          {
            q: 'Where are SS Square Bars typically used?',
            a: 'They are commonly used for machine keys, sanitary equipment frames, stainless grilles, and heavy structural fixtures.',
          },
        ],
      },
      {
        slug: 'flat-bars',
        name: 'SS Flat Bars',
        formLabel: 'Flats',
        image: '/images/stainless-steel/ss-flat-bar.png',
        shortIntro:
          'SS 304 and SS 316 flat bars per ASTM A276 / A484 for structural brackets, food-grade skids, and earthing/process supports.',
        overview:
          'Hot-rolled, sheared-and-edged, or cold-drawn Stainless Steel flat bars supplied in core grades SS 304 and SS 316 across varied widths and thicknesses.',
        grades: ['SS 304 / 304L', 'SS 316 / 316L'],
        sizeRange: 'Width: 12–150 mm+ (Indicative) • Custom Cut',
        thickness: '3 mm – 25 mm (Indicative)',
        finish: 'HRAP / Sheared & Pickled / Cold Drawn',
        standard: 'ASTM A276 / ASTM A240 / ASTM A484',
        specSheet: [
          { param: 'Product Form', value: 'Stainless Steel Rectangular Flat Bar' },
          { param: 'Width Range', value: 'Indicative 12 mm – 150 mm+ (confirm stocked width at enquiry)' },
          { param: 'Thickness Range', value: 'Indicative 3 mm – 25 mm (heavier/thinner sections on order)' },
          { param: 'Length', value: 'Standard 3–6 m lengths or cut-to-length' },
          { param: 'Supply Condition', value: 'Hot Rolled Pickled (HRAP), Sheared Edge-Conditioned, or Cold Drawn' },
          { param: 'Applicable Standards', value: 'ASTM A276, ASTM A240, ASTM A484' },
        ],
        dimensions: [
          'Available across standard structural & fabrication flat bar widths and thicknesses.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Pickled (HRAP)', 'Sheared & Conditioned / Bright Drawn'],
        applications: ['food-pharma', 'marine', 'fabrication'],
        faqs: [
          {
            q: 'Can SS Flat Bars be cut to length?',
            a: 'Yes, cut-to-length supply is available on request. Share your required width, thickness, and length to confirm stock.',
          },
        ],
      },
      {
        slug: 'pipes-tubes',
        name: 'SS Pipes & Tubes',
        formLabel: 'Pipes & Tubes',
        image: '/images/stainless-steel/ss-pipe.png',
        shortIntro:
          'Seamless and ERW welded SS 304 / 316 round pipes (ASTM A312), instrumentation/sanitary tubes (A269/A249), and square/rect tubes (A554).',
        overview:
          'Stainless Steel pipes (ordered by Nominal Pipe Size & Schedule) and tubes (ordered by exact OD & wall gauge) stocked in SS 304 / 304L and SS 316 / 316L for process piping, dairy lines, and handrails.',
        grades: ['SS 304 / 304L', 'SS 316 / 316L'],
        sizeRange: 'Round NPS (1/2"–12"+ ref.) • Square / Rect Tubes',
        thickness: 'Sch 10S / 40S / 80S & Tube SWG',
        finish: 'Pickled & Annealed / 180–600 Grit Polish',
        standard: 'ASTM A312 / A269 / A249 / A554',
        specSheet: [
          { param: 'Product Forms', value: 'Process Pipes (NPS) & Mechanical/Sanitary Tubes (OD)' },
          { param: 'Profiles', value: 'Round, Square, and Rectangular Hollow Sections' },
          { param: 'Size / Schedule / Wall', value: 'Pipe schedules Sch 5S / 10S / 40S / 80S; Tube ODs & SWG wall per order' },
          { param: 'Manufacturing Type', value: 'Seamless or ERW Welded, Solution Annealed & Pickled' },
          { param: 'Applicable Standards', value: 'ASTM A312 (Pipes), ASTM A249 / A269 (Tubing), ASTM A554 (Square/Rect)' },
        ],
        dimensions: [
          'Standard 6 m single random lengths (custom cut lengths available).',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Annealed & Pickled', '180–600 Grit Satin / Mirror Polish'],
        applications: ['food-pharma', 'plumbing', 'construction'],
        faqs: [
          {
            q: 'What is the difference between ASTM A312 SS Pipes and ASTM A269 Tubes?',
            a: 'ASTM A312 pipes are specified by Nominal Pipe Size (NPS) and Schedule thickness, whereas ASTM A269/A554 tubes are ordered by exact outside diameter (OD) and wall thickness in mm or SWG.',
          },
        ],
      },
      {
        slug: 'pipe-fittings',
        name: 'SS Pipe Fittings',
        formLabel: 'Pipe Fittings',
        image: '/images/stainless-steel/ss-fitings.png',
        shortIntro:
          'SS 304 and SS 316 buttweld fittings (ASME B16.9), forged fittings (B16.11 Class 3000), and flanges (B16.5 Class 150–3000).',
        overview:
          'Stainless Steel elbows, tees, concentric/eccentric reducers, caps, unions, nipples, and flanges in SS 304 / 304L and SS 316 / 316L for process and utility lines.',
        grades: ['SS 304 / 304L', 'SS 316 / 316L'],
        sizeRange: 'NPS 1/2" to 12"+ (Class 150 – 3000)',
        thickness: 'Sch 10S / 40S / 80S & Forged Classes',
        finish: 'Pickled / Machined',
        standard: 'ASME B16.9 / B16.11 / B16.5 / ASTM A403 / A182',
        specSheet: [
          { param: 'Fitting Types', value: 'Elbows (45°/90°), Tees, Reducers, Stub Ends, Couplings, Nipples, Flanges' },
          { param: 'Pressure Ratings / Sch', value: 'Buttweld (Sch 10S/40S/80S); Forged Socket/NPT (Class 3000); Flanges (Class 150–3000)' },
          { param: 'End Connections', value: 'Buttweld Beveled, Screwed NPT/BSP, Socket Weld, Raised Face / Flat Face' },
          { param: 'Applicable Standards', value: 'ASME B16.9 / ASTM A403, ASME B16.11 / ASTM A182, ASME B16.5' },
        ],
        dimensions: [
          'Nominal bore fittings and flanges matched cleanly to ASTM A312 pipes.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Annealed & Pickled', 'CNC Precision Machined'],
        applications: ['food-pharma', 'plumbing', 'oil-gas'],
        faqs: [
          {
            q: 'Which end connections are supported for SS Pipe Fittings?',
            a: 'We supply buttweld fittings (ASME B16.9), threaded BSP/NPT & socket-weld forged fittings (ASME B16.11), and flanges (ASME B16.5).',
          },
        ],
      },
      {
        slug: 'nut-bolts-fasteners',
        name: 'SS Nut Bolt & Fasteners',
        formLabel: 'Fasteners',
        image: '/images/stainless-steel/ss-nut-boult.png',
        shortIntro:
          'ISO 3506 A2-70 (SS 304) and A4-70 / A4-80 (SS 316) hex bolts, nuts, washers, and threaded studs across Metric & Imperial threads.',
        overview:
          'Stainless Steel industrial fasteners offering vibration security and corrosion protection in chemical plants, coastal installations, and cleanrooms.',
        grades: ['SS 304 (A2-70)', 'SS 316 (A4-70 / A4-80)'],
        sizeRange: 'Metric (M4–M36+) & Imperial (UNC / UNF / BSW)',
        thickness: 'Hex Bolts, Nuts, Washers, Studs, Screws',
        finish: 'Passivated Self-Colour Finish',
        standard: 'ISO 3506 / DIN 933 / 934 / 912 / ASTM A193 B8/B8M',
        specSheet: [
          { param: 'Fastener Types', value: 'Hex Bolts, Allen Socket Cap Screws, Hex/Nylock Nuts, Plain/Spring Washers, Studs' },
          { param: 'Material & Property Class', value: 'SS 304 (A2-70), SS 316 (A4-70 / A4-80), ASTM A193 Gr. B8 / B8M' },
          { param: 'Thread Systems', value: 'ISO Metric Coarse/Fine, Imperial UNC / UNF / BSW' },
          { param: 'Applicable Standards', value: 'ISO 3506, DIN 933 / 934 / 912 / 125 / 127, ASTM A193 / A194' },
        ],
        dimensions: [
          'Metric and Imperial diameters across standard fastener lengths.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Bright Passivated Self-Colour Finish'],
        applications: ['construction', 'food-pharma', 'marine'],
        faqs: [
          {
            q: 'Do you supply both A2 (SS 304) and A4 (SS 316) fasteners?',
            a: 'Yes, A2-70 (SS 304) and marine-grade A4-70 / A4-80 (SS 316) fasteners are supplied across Metric and Imperial standards.',
          },
        ],
      },
      {
        slug: 'coils',
        name: 'SS Coils',
        formLabel: 'Coils',
        image: '/images/mild-steel/ms-ss-coil.png',
        shortIntro:
          'Hot-rolled and cold-rolled Stainless Steel coils (ASTM A240 / A480) in standard mill widths and custom slit strips for forming and stamping.',
        overview:
          'Continuous Stainless Steel coils arranged in SS 304, SS 316, SS 201/202, and ferritic 400-series grades for press stamping, welded tube mills, and strip slitting.',
        grades: ['SS 304 / 304L', 'SS 316 / 316L', 'SS 201 / 430 (On Order)'],
        sizeRange: '1000 / 1250 / 1500 mm Widths & Slit Strips',
        thickness: '0.3 mm – 6 mm (Indicative)',
        finish: 'Cold Rolled (2B/BA) / Hot Rolled (No. 1)',
        standard: 'ASTM A240 / ASTM A480',
        specSheet: [
          { param: 'Product Form', value: 'Continuous Stainless Steel Master Coils & Slit Coils' },
          { param: 'Thickness Range', value: 'Indicative 0.3 mm – 6.0 mm across CR and HR conditions' },
          { param: 'Width Options', value: 'Standard 1000 / 1250 / 1500 mm or custom slit widths arranged on order' },
          { param: 'Surface Finishes', value: '2B, BA, No. 4 (CR) and No. 1 HRAP (HR)' },
          { param: 'Applicable Standards', value: 'ASTM A240 / ASTM A480' },
        ],
        dimensions: [
          'Coil ID typically 508 mm / 610 mm; master coil weight & slit width confirmed per order.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Cold Rolled (2B / BA)', 'Hot Rolled Pickled (No. 1)'],
        applications: ['fabrication', 'automobile'],
        faqs: [
          {
            q: 'Can SS Coils be supplied in narrow slit widths?',
            a: 'Custom slit strip widths can be arranged on customer order subject to thickness and quantity confirmation.',
          },
        ],
      },
      {
        slug: 'circles',
        name: 'SS Circles & Blanks',
        formLabel: 'Circles',
        image: '/images/stainless-steel/ss-circle.jpg',
        shortIntro:
          'Stainless Steel circular blanks and discs arranged to customer diameter and thickness under ASTM A240 for vessels, flanges, and utensils.',
        overview:
          'Custom-cut or blanked Stainless Steel circles arranged on order in SS 304, SS 316, SS 202, and SS 430 across cold-rolled and hot-rolled plate gauges.',
        grades: ['SS 304 / 304L', 'SS 316 / 316L', 'SS 202 / 430 (On Order)'],
        sizeRange: 'Custom Diameters (On Order)',
        thickness: '0.5 mm – 50 mm+ (Sheet to Heavy Plate)',
        finish: '2B / BA / HRAP No. 1',
        standard: 'ASTM A240 / ASTM A480',
        specSheet: [
          { param: 'Product Form', value: 'Circular Blanks & Discs' },
          { param: 'Diameter Range', value: 'Cut/blanked to customer OD drawing specifications' },
          { param: 'Thickness Range', value: 'Sheet gauges (0.5–6 mm) & heavy plate circles (6–50 mm+ on order)' },
          { param: 'Surface Finishes', value: '2B, BA, or HRAP (No. 1)' },
          { param: 'Applicable Standards', value: 'ASTM A240 / ASTM A480' },
        ],
        dimensions: [
          'Custom diameters and center holes supplied against customer drawing.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['2B Cold Rolled', 'BA (Bright Annealed)', 'HRAP (No. 1)'],
        applications: ['food-pharma', 'fabrication'],
        faqs: [
          {
            q: 'Are stainless steel circles stocked or cut to order?',
            a: 'Custom diameter and thickness circles are arranged on customer order to match your exact blank specifications.',
          },
        ],
      },
    ],
  },

  {
    slug: 'mild-steel',
    homeSectionId: 'ms',
    name: 'Mild Steel',
    shortName: 'Mild Steel (MS)',
    metalType: 'Ferrous',
    shortDesc:
      'Stockist & supplier of IS 2062 structural beams, channels, angles, round/square/hex/flat/bright/black bars, pipes, plates, chequered plates, and MS gratings.',
    heroImage: '/images/mild-steel/ms-beam-channel.png',
    about: {
      whatIs:
        'Mild Steel (low-carbon structural steel) combines reliable strength, ductility, and clean weldability without complex pre-heating across construction, machinery framing, and industrial fabrication.',
      characteristics: [
        'Good weldability, formability, and machinability across hot-rolled, cold-drawn bright, structural section, and hollow pipe forms.',
        'Core structural grades (IS 2062 E250 / E350) sourced from reputed Indian mills including TATA and Jindal where applicable.',
        'In-house band-saw cutting in Bilimora for solid bars, heavy rounds, and structural cut pieces.',
      ],
      commonUses:
        'Essential across building construction, PEB sheds, bridges, machinery framing, industrial walkway gratings, scaffolding, and general metal fabrication.',
      whyChoose:
        'Ladhani Metal Alloys is an ISO 9001:2015 certified stockist and supplier carrying ready stock of core MS profiles while arranging specialty sizes and custom gratings on order.',
    },
    grades: [
      {
        name: 'IS 2062 E250 / E350',
        standard: 'Structural Steel Standard',
        summary:
          'Primary structural Mild Steel standard for bars, plates, angles, channels, I-beams, and gratings.',
        availability: 'Ready Stock (Core Sizes)',
      },
      {
        name: 'IS 1732 / IS 280 / IS 9550',
        standard: 'Hex Bar, Wire & Bright Bar Standards',
        summary:
          'IS 1732 steel bars for bolts/nuts, IS 280 general engineering MS wire, and IS 9550 cold-drawn bright bars.',
        availability: 'Ready Stock / On Order',
      },
      {
        name: 'IS 4923 / IS 1239 / IS 3502',
        standard: 'Hollow Sections, Pipes & Chequered Plates',
        summary:
          'IS 4923 SHS/RHS tubes, IS 1239 Part 1 MS round pipes, and IS 3502 anti-skid floor plates.',
        availability: 'Ready Stock (Core Sizes)',
      },
    ],
    industries: ['construction', 'fabrication', 'machinery', 'automobile', 'plumbing', 'agriculture'],
    relatedSlugs: ['carbon-steel', 'gp-gi-products', 'sheets-coils'],
    products: [
      {
        slug: 'round-bars',
        name: 'MS Round Bar',
        formLabel: 'Round Bars',
        image: '/images/mild-steel/ms-round-bar.png',
        shortIntro:
          'Hot-rolled Mild Steel solid round bars (Dia: 3 mm – 450 mm) conforming to IS 2062 for machining, forging, and structural tie rods.',
        overview:
          'Solid cylindrical Mild Steel round bars spanning thin 3 mm wire rods through heavy 450 mm diameter bars. Supplied by Ladhani Metal Alloys in full ~6 m mill lengths or cut cleanly to project length on double-column band-saw machines.',
        grades: ['IS 2062 E250', 'IS 1732'],
        sizeRange: 'Dia: 3 mm – 450 mm',
        thickness: 'Solid Cylindrical Bar',
        finish: 'Hot Rolled Black Mill Finish / Cut to Length',
        standard: 'IS 2062 / IS 1732',
        specSheet: [
          { param: 'Product Form', value: 'Solid Mild Steel Round Bar' },
          { param: 'Diameter Range', value: '3 mm – 450 mm (stocked core sizes; special diameters arranged on request)' },
          { param: 'Length', value: 'Standard ~6 m mill lengths or band-saw cut-to-length pieces' },
          { param: 'Steel Grade', value: 'IS 2062 E250 (other structural/carbon grades on order)' },
          { param: 'Manufacturing Process', value: 'Hot Rolled (heavy diameters rolled / forged)' },
          { param: 'Surface Condition', value: 'Hot Rolled Black Mill Finish' },
          { param: 'Applicable Standards', value: 'IS 2062:2011, IS 1732, IS 1852 (rolling & cutting tolerances)' },
        ],
        dimensions: [
          'Diameter range: 3 mm – 450 mm (custom band-saw cut lengths available).',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Mill Finish', 'Cut-to-Length Ends'],
        applications: ['construction', 'fabrication', 'machinery'],
        faqs: [
          {
            q: 'What diameter range is available for MS Round Bar?',
            a: 'We supply MS Round Bars from 3 mm up to 450 mm diameter in IS 2062 grade, with cut-to-length cutting available on our band-saw machines.',
          },
          {
            q: 'Can heavy diameter MS bars be ordered cut to exact piece lengths?',
            a: 'Yes, specify your required diameter and exact cut length when enquiring.',
          },
        ],
      },
      {
        slug: 'square-bars',
        name: 'MS Square Bar',
        formLabel: 'Square Bars',
        image: '/images/mild-steel/ms-square-bar.png',
        shortIntro:
          'IS 2062 hot-rolled MS square bars for structural fabrication, ornamental gates, machine bases, and forging stock.',
        overview:
          'Solid square cross-section Mild Steel bars offering crisp weld edges and straightness across fabrication shops, window/fence grids, and heavy equipment builds.',
        grades: ['IS 2062 E250'],
        sizeRange: 'Side: 10×10 mm – 100×100 mm+ (Indicative)',
        thickness: 'Solid Square Bar',
        finish: 'Hot Rolled Mill Finish',
        standard: 'IS 2062 / IS 1732',
        specSheet: [
          { param: 'Product Form', value: 'Solid Mild Steel Square Bar' },
          { param: 'Side Dimensions', value: 'Indicative 10×10 mm upwards (stocked sizes & special sections confirmed at enquiry)' },
          { param: 'Length', value: 'Standard ~6 m lengths or cut to size' },
          { param: 'Steel Grade', value: 'IS 2062 E250' },
          { param: 'Surface Condition', value: 'Hot Rolled Black Mill Finish' },
          { param: 'Applicable Standards', value: 'IS 2062:2011, IS 1852 tolerances' },
        ],
        dimensions: [
          'Standard square bar side widths in ~6 m mill lengths or cut-to-length.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Mill Finish'],
        applications: ['construction', 'fabrication'],
        faqs: [
          {
            q: 'Are custom cut lengths available for MS Square Bars?',
            a: 'Yes, MS Square Bars can be supplied in full ~6 m lengths or cut cleanly to project dimensions.',
          },
        ],
      },
      {
        slug: 'hexagon-bars',
        name: 'MS Hexagon Bar',
        formLabel: 'Hexagon Bars',
        image: '/images/mild-steel/ms-hex-bar.png',
        shortIntro:
          'Mild Steel hexagonal bars under IS 1732 / IS 2062 for anchor nuts, hex bolts, spindles, and CNC machined parts.',
        overview:
          'Hexagonal Mild Steel solid bars enabling economical bolt-head and hex-nut machining without milling all six flats from round stock.',
        grades: ['IS 1732', 'IS 2062'],
        sizeRange: 'Across-Flats (AF): Standard Sizes',
        thickness: 'Solid Hexagonal Bar',
        finish: 'Hot Rolled / Cold Drawn',
        standard: 'IS 1732 / IS 1852',
        specSheet: [
          { param: 'Product Form', value: 'Solid Mild Steel Hexagonal Bar' },
          { param: 'Across-Flats (AF)', value: 'Standard metric & imperial AF sizes (subject to current stock)' },
          { param: 'Length', value: 'Standard ~3–6 m lengths or cut pieces' },
          { param: 'Manufacturing Process', value: 'Hot Rolled or Cold Drawn Bright (depending on AF size)' },
          { param: 'Applicable Standards', value: 'IS 1732 (steel for bolts/nuts), IS 1852' },
        ],
        dimensions: [
          'Standard across-flat (AF) hexagonal profiles.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Mill Finish', 'Cold Drawn Clean Finish'],
        applications: ['fabrication', 'automobile', 'machinery'],
        faqs: [
          {
            q: 'Which standard governs MS Hexagon Bars?',
            a: 'Industrial hex fastener stock commonly references IS 1732 alongside IS 1852 dimensional tolerances.',
          },
        ],
      },
      {
        slug: 'flat-bars',
        name: 'MS Flat Bar',
        formLabel: 'Flats',
        image: '/images/mild-steel/ms-flat-bar.png',
        shortIntro:
          'IS 2062 Mild Steel flat bars from 20×3 mm up to 300×50 mm (indicative) for structural gussets, frames, gratings, and general fabrication.',
        overview:
          'Rectangular Mild Steel flat bars spanning narrow 20×3 mm strips through heavy 300×50 mm structural flats for brackets, grating bearing bars, and heavy welded base frames.',
        grades: ['IS 2062 E250'],
        sizeRange: 'Width: 20 mm – 300 mm (Indicative)',
        thickness: '3 mm – 50 mm (Indicative)',
        finish: 'Hot Rolled Mill Finish / Cut to Length',
        standard: 'IS 2062 / IS 1730 / IS 1852',
        specSheet: [
          { param: 'Product Form', value: 'Hot-Rolled Mild Steel Flat Bar' },
          { param: 'Width Range', value: '20 mm – 300 mm (common reference range)' },
          { param: 'Thickness Range', value: '3 mm – 50 mm (common reference range)' },
          { param: 'Length', value: 'Standard ~6 m mill lengths or cut to length' },
          { param: 'Grade', value: 'IS 2062 E250 (higher strength E350 on request)' },
          { param: 'Applicable Standards', value: 'IS 2062, IS 1730 (flat dimensions), IS 1852' },
        ],
        dimensions: [
          'Width × thickness reference range: 20×3 mm – 300×50 mm.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Mill Finish'],
        applications: ['construction', 'fabrication'],
        faqs: [
          {
            q: 'What is the typical size range for MS Flat Bars?',
            a: 'Common flat sizes run from 20×3 mm up to 300×50 mm under IS 2062 / IS 1730, with custom widths cut on order.',
          },
        ],
      },
      {
        slug: 'bright-bars',
        name: 'MS Bright Bar',
        formLabel: 'Bright Bars',
        image: '/images/mild-steel/ms-bright-bar.png',
        shortIntro:
          'Cold-drawn and turned Mild Steel bright bars (IS 9550) in Round, Square, and Hex shapes for precision CNC machining.',
        overview:
          'Descaled, cold-drawn or peeled Mild Steel bright bars offering smooth bright finish and tight h9/h11 dimensional tolerance for high-speed CNC collets, pins, and automotive parts.',
        grades: ['IS 9550 / IS 2062', 'EN1A / Free Cutting (On Order)'],
        sizeRange: 'Round / Square / Hex — Close Tolerance',
        thickness: 'Solid Cold-Drawn Bar',
        finish: 'Cold Drawn Bright / Turned & Polished',
        standard: 'IS 9550 / EN 10277 / DIN 1013',
        specSheet: [
          { param: 'Product Form', value: 'Cold Drawn / Turned Bright Bar' },
          { param: 'Cross-Section Shapes', value: 'Round, Square, Hexagonal, and Flat' },
          { param: 'Dimensional Tolerance', value: 'Tight cold-drawn tolerances (e.g. h9 / h11 subject to grade & size)' },
          { param: 'Length', value: 'Standard ~3 m – 6 m straight bars' },
          { param: 'Surface Finish', value: 'Scale-free Bright Drawn or Centreless Ground' },
          { param: 'Applicable Standards', value: 'IS 9550 (bright steel bars), EN1A / IS 2062 / EN8 where specified' },
        ],
        dimensions: [
          'Round, square, and hexagonal profiles supplied in close-tolerance diameters.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Cold Drawn Bright Finish', 'Turned & Polished'],
        applications: ['automobile', 'machinery', 'fabrication'],
        faqs: [
          {
            q: 'Why choose MS Bright Bar instead of Black Bar?',
            a: 'Bright bars undergo descaling and cold drawing or peeling for tight OD tolerances and smooth finish, ready for automated CNC collet chucks.',
          },
        ],
      },
      {
        slug: 'black-bars',
        name: 'MS Black Bar',
        formLabel: 'Black Bars',
        image: '/images/mild-steel/ms-black-bar.png',
        shortIntro:
          'Hot-rolled IS 2062 MS black bars in Round, Square, and Flat shapes for structural welding, forging, and heavy fabrication.',
        overview:
          'As-rolled hot-rolled Mild Steel black bars maintaining structural toughness and weldability for anchor bolts, civil construction, and heavy fabricated frames.',
        grades: ['IS 2062 E250'],
        sizeRange: 'Round / Square / Flat Sections',
        thickness: 'Solid Hot-Rolled Bar',
        finish: 'As-Rolled Black Mill Scale',
        standard: 'IS 2062:2011 / IS 1852',
        specSheet: [
          { param: 'Product Form', value: 'Hot-Rolled Black Bar (Round, Square, Flat)' },
          { param: 'Dimensions', value: 'Standard rolled structural bar sizes; band-saw cut pieces on order' },
          { param: 'Grade', value: 'IS 2062 E250' },
          { param: 'Surface Condition', value: 'Hot Rolled Black (Mill Scale Finish)' },
          { param: 'Applicable Standards', value: 'IS 2062:2011, IS 1852 tolerances' },
        ],
        dimensions: [
          'Round, square, and flat hot-rolled bar sections.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Black Finish'],
        applications: ['construction', 'fabrication'],
        faqs: [
          {
            q: 'When is MS Black Bar preferred?',
            a: 'Black bars are economical and well suited to structural welding, anchor bolts, forging blanks, and general construction where bright tolerance is unnecessary.',
          },
        ],
      },
      {
        slug: 'wire',
        name: 'MS Wire',
        formLabel: 'Wire',
        image: '/images/mild-steel/ms-wire.png',
        shortIntro:
          'IS 280 Mild Steel wire in annealed HB/HBA and galvanized options in coils for construction rebar binding, fencing, and mesh.',
        overview:
          'Pliable Mild Steel wire conforming to IS 280 supplied in catchweight coils for concrete rebar tying, chain-link fencing, nail forming, and woven wire mesh.',
        grades: ['IS 280'],
        sizeRange: 'Standard SWG / mm Gauges (Coil & Bundle)',
        thickness: '0.9 mm – 6.0 mm+ (Indicative)',
        finish: 'Annealed Black / Bright / GI',
        standard: 'IS 280 (Mild Steel Wire)',
        specSheet: [
          { param: 'Product Form', value: 'Drawn Mild Steel Wire (Coils / Bundles)' },
          { param: 'Wire Diameter / Gauge', value: 'Common SWG / mm gauges (e.g. 8–22 SWG ref.; special gauges on order)' },
          { param: 'Condition Options', value: 'Hard Bright (HB), Annealed (HBA), or Galvanized Wire (IS 280)' },
          { param: 'Applicable Standards', value: 'IS 280 (Mild steel wire for general engineering)' },
        ],
        dimensions: [
          'Supplied in standard coils across construction and industrial gauges.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Black Soft Annealed', 'Hard Drawn / Galvanized'],
        applications: ['construction', 'agriculture'],
        faqs: [
          {
            q: 'In what packaging is MS Wire supplied?',
            a: 'IS 280 MS Wire is commonly supplied in coils or bundles across binding and fencing gauges.',
          },
        ],
      },
      {
        slug: 'plates-sheets',
        name: 'MS Plates & Sheets',
        formLabel: 'Plates & Sheets',
        image: '/images/mild-steel/ms-plate.png',
        shortIntro:
          'Hot-rolled MS plates (IS 2062) and Cold-rolled MS sheets (IS 513) from 0.5 mm to 200 mm sourced from TATA and Jindal mills.',
        overview:
          'Flat Mild Steel plates and sheets covering thin cold-rolled electrical panels (IS 513) through hot-rolled sheets (IS 1079) and heavy structural base plates up to 200 mm thick (IS 2062 E250 / E350).',
        grades: ['IS 2062 E250 / E350', 'IS 1079 (HR)', 'IS 513 (CR)'],
        sizeRange: '1250×2500 / 1500×3000 / 2000×6000 mm+ (Ref.)',
        thickness: '0.5 mm – 200 mm',
        finish: 'Hot Rolled (HR) / Cold Rolled (CRCA)',
        standard: 'IS 2062 / IS 1079 / IS 513',
        specSheet: [
          { param: 'Product Forms', value: 'CR Sheets (< 3.15 mm), HR Sheets (< 5 mm), Structural HR Plates (5 – 200 mm)' },
          { param: 'Thickness Range', value: 'CR: 0.5–3.15 mm • HR Plates: 5–200 mm (cut-to-size available)' },
          { param: 'Width & Length', value: 'Standard mill widths (1250 / 1500 / 2000 / 2500 mm) or custom profiles' },
          { param: 'Grades & Origin', value: 'IS 2062 E250 / E350, IS 1079, IS 513 (Jindal / TATA origin where stocked)' },
          { param: 'Rolling Condition', value: 'Hot Rolled (HR) or Cold Rolled Close Annealed (CRCA)' },
        ],
        dimensions: [
          'Thickness: 0.5 mm – 200 mm across HR and CR flat steel ranges.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled (HR Mill Scale)', 'Cold Rolled Matte / Oiled (CRCA)'],
        applications: ['construction', 'fabrication', 'machinery'],
        faqs: [
          {
            q: 'Which standards apply to MS Plates and CR Sheets?',
            a: 'Heavy structural plates conform to IS 2062 (E250/E350), hot-rolled sheets to IS 1079, and cold-rolled sheets to IS 513.',
          },
        ],
      },
      {
        slug: 'angles-channels-beams',
        name: 'MS Angles, Channels & I-Beams',
        formLabel: 'Angles & Channels',
        image: '/images/mild-steel/ms-beam-channel.png',
        shortIntro:
          'Structural IS 2062 / IS 808 equal & unequal MS Angles (ISA), Channels (ISMC), and I-Beams (ISMB) for PEB sheds, bridges, and trusses.',
        overview:
          'Indian Standard hot-rolled structural sections—including ISA equal/unequal angles, ISMC parallel/tapered flange channels, and ISMB/NPB I-beams—for civil construction, equipment frames, and roof trusses.',
        grades: ['IS 2062 E250 / E350'],
        sizeRange: 'ISA Angles • ISMC Channels • ISMB / NPB Beams',
        thickness: 'Standard IS 808 Web & Flange Sections',
        finish: 'Hot Rolled Structural Mill Finish',
        standard: 'IS 2062:2011 / IS 808 (Dimensions)',
        specSheet: [
          { param: 'Section Profiles', value: 'Equal & Unequal Angles (ISA), Channels (ISMC), Joists / I-Beams (ISMB / NPB)' },
          { param: 'Section Dimensions', value: 'Full Indian Standard (IS 808) nominal heights, flange widths, and web/leg thicknesses' },
          { param: 'Length', value: 'Standard ~6 m / 12 m lengths or cut to size' },
          { param: 'Steel Grade', value: 'IS 2062 E250 (E350 arranged on request)' },
          { param: 'Applicable Standards', value: 'IS 2062 (Steel Quality), IS 808 (Hot-Rolled Section Dimensions)' },
        ],
        dimensions: [
          'Stocked across mainstream ISMC, ISMB, and ISA section sizes.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Structural Mill Finish'],
        applications: ['construction', 'fabrication'],
        faqs: [
          {
            q: 'Which dimensions govern MS Angles, ISMC Channels, and ISMB Beams?',
            a: 'Their geometric dimensions, web thicknesses, and flange widths are standardized under IS 808, with steel quality under IS 2062.',
          },
        ],
      },
      {
        slug: 'square-pipes',
        name: 'MS Square Pipe',
        formLabel: 'Pipes',
        image: '/images/mild-steel/ms-square-pipe.png',
        shortIntro:
          'IS 4923 Mild Steel Square Hollow Sections (SHS) in YSt 210 / 240 / 310 grades for structural frames, sheds, and railings.',
        overview:
          'Electric Resistance Welded (ERW) Mild Steel Square Hollow Sections delivering uniform wall thickness and torsional stiffness for trusses, solar mounts, gates, and industrial supports.',
        grades: ['IS 4923 (YSt 210 / YSt 240 / YSt 310)'],
        sizeRange: '12×12 mm – 150×150 mm+ (Indicative)',
        thickness: '1.2 mm – 8.0 mm+ Wall (Indicative)',
        finish: 'Black ERW / Self-Colour (Oiled/Primer)',
        standard: 'IS 4923 (Hollow Steel Sections)',
        specSheet: [
          { param: 'Product Form', value: 'Square Hollow Section (SHS)' },
          { param: 'Side Dimensions', value: 'Common structural SHS sizes from 12×12 mm upward (exact stock verified on enquiry)' },
          { param: 'Wall Thickness', value: 'Light, Medium & Heavy structural wall gauges per IS 4923' },
          { param: 'Manufacturing Type', value: 'Cold-Formed Electric Resistance Welded (ERW)' },
          { param: 'Length', value: 'Standard ~6 m lengths or cut to length' },
          { param: 'Applicable Standards', value: 'IS 4923 (Steel Hollow Sections for Structural Use)' },
        ],
        dimensions: [
          'Standard ~6 m length across stocked SHS sizes and gauges.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Black ERW Mill Finish', 'Shop Oiled / Primer (On Order)'],
        applications: ['construction', 'fabrication'],
        faqs: [
          {
            q: 'Which Indian Standard covers MS Square Pipes?',
            a: 'Structural square hollow sections conform to IS 4923 (YSt 210, YSt 240, YSt 310, YSt 355 grades).',
          },
        ],
      },
      {
        slug: 'rectangular-pipes',
        name: 'MS Rectangular Pipe',
        formLabel: 'Pipes',
        image: '/images/mild-steel/ms-rectangular-pipe.png',
        shortIntro:
          'IS 4923 Mild Steel Rectangular Hollow Sections (RHS) for PEB purlins, structural columns, mezzanine joists, and framing.',
        overview:
          'High bending-stiffness Rectangular Hollow Sections (RHS) formed via ERW welding for structural purlins, door/window frames, and heavy shed girders.',
        grades: ['IS 4923 (YSt 210 / YSt 240 / YSt 310)'],
        sizeRange: '40×20 mm – 200×100 mm+ (Indicative)',
        thickness: '1.6 mm – 8.0 mm+ Wall (Indicative)',
        finish: 'Black ERW Mill Finish',
        standard: 'IS 4923 (Hollow Steel Sections)',
        specSheet: [
          { param: 'Product Form', value: 'Rectangular Hollow Section (RHS)' },
          { param: 'Cross Sections', value: 'Mainstream structural RHS sections (special sections on order)' },
          { param: 'Wall Thickness', value: 'Multiple IS 4923 structural wall thicknesses' },
          { param: 'Manufacturing Type', value: 'Cold-Formed Electric Resistance Welded (ERW)' },
          { param: 'Length', value: 'Standard ~6 m lengths or cut-to-length' },
          { param: 'Applicable Standards', value: 'IS 4923' },
        ],
        dimensions: [
          'Standard ~6 m length across rectangular dimensions.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Black ERW Mill Finish'],
        applications: ['construction', 'fabrication'],
        faqs: [
          {
            q: 'Are MS Rectangular Pipes available cut to length?',
            a: 'Yes, standard ~6 m lengths and cut-to-length supply can be arranged.',
          },
        ],
      },
      {
        slug: 'round-pipes',
        name: 'MS Round Pipe',
        formLabel: 'Pipes',
        image: '/images/mild-steel/ms-round-pipe.png',
        shortIntro:
          'ERW Mild Steel round pipes (15NB – 300NB) conforming to IS 1239 Part 1 (Light/Medium/Heavy) and IS 1161 for fluid and structural lines.',
        overview:
          'Round Mild Steel ERW pipes supplied across 15 NB to 300 NB diameters for water supply, air/gas lines, scaffolding (IS 1161), and heavy process conduits (IS 3589 for larger bores).',
        grades: ['IS 1239 Part 1 (A/B/C)', 'IS 1161', 'IS 3589 (Large Dia)'],
        sizeRange: 'NB: 15NB – 300NB (OD ~21.3–323.9 mm)',
        thickness: '1.2 mm – 12 mm (Light / Medium / Heavy)',
        finish: 'Black ERW / Beveled or Threaded Ends',
        standard: 'IS 1239 Part 1 / IS 1161 / IS 3589',
        specSheet: [
          { param: 'Product Form', value: 'Circular Mild Steel ERW Pipe' },
          { param: 'Nominal Bore / OD', value: '15 NB to 300 NB (larger IS 3589 diameters arranged on order)' },
          { param: 'Wall Thickness / Class', value: '1.2 mm – 12 mm (Light Class A, Medium Class B, Heavy Class C)' },
          { param: 'Manufacturing Type', value: 'Electric Resistance Welded (ERW) / Seamless on request' },
          { param: 'Length & Ends', value: 'Standard ~6 m random lengths; Plain, Beveled, or Threaded & Socketed' },
          { param: 'Applicable Standards', value: 'IS 1239 Part 1 (fluid), IS 1161 (structural), IS 3589 (water/sewage)' },
        ],
        dimensions: [
          'Nominal Bore: 15NB – 300NB; wall thickness: 1.2 mm – 12 mm across classes.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Black ERW Mill Varnished / Uncoated'],
        applications: ['construction', 'plumbing', 'fabrication'],
        faqs: [
          {
            q: 'What do Class A, B, and C mean on IS 1239 MS Pipes?',
            a: 'Under IS 1239 Part 1, Light (Class A), Medium (Class B), and Heavy (Class C) define wall thickness tolerances for a given Nominal Bore.',
          },
        ],
      },
      {
        slug: 'chequered-plates',
        name: 'MS Chequered Plate',
        formLabel: 'Plates',
        image: '/images/mild-steel/ms-chequered-plate.png',
        shortIntro:
          'Anti-skid IS 3502 hot-rolled Mild Steel diamond / tear-drop chequered plates for industrial flooring, ramps, and stair landings.',
        overview:
          'Hot-rolled Mild Steel plates featuring a raised non-slip tread lug pattern compliant with IS 3502 for dock levellers, factory walkways, truck beds, and platform decking.',
        grades: ['IS 3502', 'IS 2062 Base Quality'],
        sizeRange: '1250×2500 / 1500×3000 mm+ (Ref.)',
        thickness: '3.0 mm – 10.0 mm+ Base Thickness (Indicative)',
        finish: 'Hot Rolled Anti-Skid Raised Pattern',
        standard: 'IS 3502 / IS 2062',
        specSheet: [
          { param: 'Product Form', value: 'Raised-Pattern Floor Plate (Diamond / Tear-Drop)' },
          { param: 'Base Thickness', value: 'Common thicknesses 3 mm – 10 mm+ (plus lug projection height)' },
          { param: 'Standard Sheet Size', value: '1250×2500 mm, 1500×3000 mm (custom cutting on request)' },
          { param: 'Applicable Standards', value: 'IS 3502 (Steel Chequered Plates), IS 2062 steel quality' },
        ],
        dimensions: [
          'Standard sheet thicknesses stocked; exact base gauge confirmed on enquiry.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Raised Anti-Skid Surface'],
        applications: ['construction', 'fabrication'],
        faqs: [
          {
            q: 'Where are MS Chequered Plates commonly installed?',
            a: 'They are widely installed on industrial walkways, loading dock ramps, truck floors, mezzanine stairs, and utility trench covers.',
          },
        ],
      },
      {
        slug: 'ms-gratings',
        name: 'MS Gratings',
        categoryLabel: 'Mild Steel Product',
        formLabel: 'Gratings',
        image: heroGratingsImg,
        shortIntro:
          'Plain, serrated, forge-welded, swage-locked, and heavy-duty Mild Steel (MS) grating panels for walkways, platforms, stair treads, and drainage trenches.',
        overview:
          'Open-grid Mild Steel gratings manufactured from IS 2062 structural bearing bars and cross bars, supplied in uncoated black, painted, or hot-dip galvanized (IS 4759) finishes.',
        grades: ['IS 2062 E250', 'IS 2062 E275', 'IS 2062 E350'],
        sizeRange: '1000 × 5800 mm (Indicative) / Custom',
        thickness: 'Bar Depth: 25–65 mm • Thickness: 3–6 mm (Indicative)',
        finish: 'Black / Painted / Hot-Dip Galvanized (IS 4759)',
        standard: 'IS 2062 / IS 4759',
        dimensions: [
          'Indicative bearing bar depth 25–65 mm, thickness 3–6 mm, pitch 30/40/50 mm, cross bar spacing 50/100 mm; custom sizes to drawing.',
        ],
        finishes: ['Black / Uncoated', 'Painted', 'Hot-Dip Galvanized (IS 4759)'],
        applications: ['construction', 'fabrication', 'machinery'],
        faqs: [
          {
            q: 'What types of Mild Steel Gratings do you supply?',
            a: 'We supply plain, serrated, forge-welded, swage-locked, heavy-duty panels, stair treads, trench covers, and custom-cut MS gratings according to requirements.',
          },
        ],
      },
      {
        slug: 'ms-gratings-walkway-panels',
        name: 'MS Gratings – Walkway Panels',
        categoryLabel: 'Mild Steel Product',
        formLabel: 'Walkway Gratings',
        image: heroGratingsImg,
        shortIntro:
          'Mild Steel Grating Walkway Panels in plain, serrated, galvanized, painted, and custom configurations for elevated platforms and industrial walkways.',
        overview:
          'Open-grid IS 2062 mild steel walkway panels arranged with customizable bearing bar sizes, pitches, cross bar spacing, end banding, and fixing clips.',
        grades: ['IS 2062 E250', 'IS 2062 E275', 'IS 2062 E350'],
        sizeRange: 'Up to ~1000 × 6000 mm (Indicative) / Custom',
        thickness: 'Bar Depth: 20–65 mm • Thickness: 3–6 mm (Indicative)',
        finish: 'Black / Painted / Hot-Dip Galvanized (IS 4759 / ASTM A123)',
        standard: 'IS 2062 / IS 4759 / BS 4592 / ANSI NAAMM MBG 531',
        dimensions: [
          'Indicative bearing bar depth 20–65 mm, thickness 3–6 mm, pitch 30/40/50 mm, cross bar spacing 50/100 mm; custom sizes to approved drawings.',
        ],
        finishes: ['Black / Uncoated', 'Painted', 'Hot-Dip Galvanized'],
        applications: ['construction', 'fabrication', 'machinery'],
        faqs: [
          {
            q: 'Can MS grating walkway panels be customized to drawings?',
            a: 'Yes, walkway grating panels can be arranged in custom spans, widths, cutouts, end banding, and galvanized or painted finishes.',
          },
        ],
      },
    ],
  },

  {
    slug: 'carbon-steel',
    homeSectionId: null,
    name: 'Carbon Steel',
    shortName: 'Carbon Steel',
    metalType: 'Ferrous',
    shortDesc:
      'EN8 (080M40 / C45) medium-carbon engineering bars, IS 2062 / IS 513 carbon plates & sheets, cold-drawn bright bars, and IS 1239 / seamless pipes.',
    heroImage: '/images/alloy-steel/en8-en36-en41b.jpg',
    about: {
      whatIs:
        'Carbon Steel relies primarily on controlled carbon content (typically 0.15% to 0.60%) to balance tensile strength, hardness, and wear resistance for mechanical components, pressure plates, and piping.',
      characteristics: [
        'Spans weldable structural plates (IS 2062) and cold-rolled sheets (IS 513) to heat-treatable medium-carbon bars (EN8 / C45).',
        'Improved tensile strength and surface hardenability compared with standard mild steel.',
        'Sourced from reputed mills with Mill Test Certificates where available, plus specialty grades arranged on order.',
      ],
      commonUses:
        'Selected for shafts, axles, gears, connecting rods, machine bases, boilers/pressure vessels (on order), and heavy engineering structures.',
      whyChoose:
        'Ladhani Metal Alloys acts as an ISO 9001:2015 certified stockist and supplier providing core engineering carbon steels alongside custom project sourcing.',
    },
    grades: [
      {
        name: 'EN8 / C45 / 45C8',
        standard: 'BS 970 080M40 / AISI 1045 / IS 1570',
        summary:
          'Medium carbon steel offering high tensile strength and good surface hardenability for shafts, spindles, and studs.',
        availability: 'Ready Stock (Core Sizes)',
      },
      {
        name: 'IS 2062 / IS 513',
        standard: 'Structural Plates & CR Sheets',
        summary:
          'Hot-rolled carbon plates and cold-rolled IS 513 sheets for machine housings, enclosures, and fabrication.',
        availability: 'Ready Stock',
      },
      {
        name: 'ASTM A106 / A516 (On Request)',
        standard: 'Seamless Pipes & Boiler Plates',
        summary:
          'Seamless process pipes and boiler/pressure vessel carbon plates arranged on order subject to availability.',
        availability: 'Arranged on Order',
      },
    ],
    industries: ['machinery', 'automobile', 'construction', 'fabrication', 'oil-gas'],
    relatedSlugs: ['alloy-steel', 'mild-steel', 'sheets-coils'],
    products: [
      {
        slug: 'round-bars',
        name: 'EN8 Carbon Steel Bars',
        formLabel: 'Round Bars',
        image: '/images/alloy-steel/en8-en36-en41b.jpg',
        shortIntro:
          'Medium-carbon EN8 (BS 970 080M40 / IS 1570 45C8 / AISI 1045) engineering steel bars for high-strength shafts, axles, and machined components.',
        overview:
          'Medium-carbon EN8 engineering bars stocked across core round diameters for axles, spindles, connecting rods, and gears requiring greater strength and wear resistance than mild steel. Band-saw cut lengths available.',
        grades: ['EN8 (080M40)', '45C8 (IS 1570)', 'AISI 1045 / C45 (Equiv.)'],
        sizeRange: 'Dia: 16 mm – 300 mm+ (Subject to Stock)',
        thickness: 'Solid Round / Bright / Black Bar',
        finish: 'Hot Rolled Black / Normalized / Bright Peeled',
        standard: 'BS 970 080M40 (EN8) / IS 1570 Part 2 (45C8) / DIN C45',
        specSheet: [
          { param: 'Product Form', value: 'Medium-Carbon Engineering Round Bar' },
          { param: 'Equivalent Standards', value: 'BS 970 080M40 (EN8), IS 1570 45C8, AISI 1045, DIN 1.0503 (C45)' },
          { param: 'Diameter Range', value: 'Standard industrial diameters stocked; heavy/special diameters on request' },
          { param: 'Length', value: 'Standard mill bars or band-saw cut-to-length pieces' },
          { param: 'Delivery Condition', value: 'Hot Rolled Black, Normalized, or Turned/Peeled Bright' },
        ],
        dimensions: [
          'Standard stocked round bar diameters with in-house band-saw cutting.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Black Finish', 'Turned / Cold Drawn Bright Finish'],
        applications: ['automobile', 'machinery'],
        faqs: [
          {
            q: 'What are the standard equivalents of EN8 Carbon Steel?',
            a: 'EN8 corresponds closely to BS 970 080M40, Indian Standard IS 1570 45C8, AISI 1045, and DIN C45 (subject to exact mill chemical tolerances).',
          },
        ],
      },
      {
        slug: 'plates',
        name: 'Carbon Steel Plates & Sheets',
        formLabel: 'Plates & Sheets',
        image: '/images/mild-steel/ms-plate.png',
        shortIntro:
          'Structural IS 2062 HR plates and IS 513 CR sheets (0.5 mm – 200 mm), plus ASTM A516 Gr. 60/70 pressure plates on order.',
        overview:
          'Carbon steel flat-rolled plates and sheets covering IS 2062 E250/E350 structural plates and IS 513 CR sheets from TATA/Jindal mills, plus specialty boiler quality plates arranged on request.',
        grades: ['IS 2062 E250 / E350', 'IS 513 (CR)', 'ASTM A516 Gr. 70 (On Order)'],
        sizeRange: 'Standard Mill Plates & Custom Cut Sizes',
        thickness: '0.5 mm – 200 mm',
        finish: 'Hot Rolled (HR) / Cold Rolled (CR)',
        standard: 'IS 2062 / IS 513 / ASTM A516 (BQ On Order)',
        specSheet: [
          { param: 'Product Form', value: 'Carbon Steel Hot-Rolled Plate & Cold-Rolled Sheet' },
          { param: 'Thickness Range', value: 'CR Sheets: 0.5–3.15 mm • HR Plates: 5–200 mm' },
          { param: 'Standard Grades', value: 'IS 2062 E250/E350, IS 513 (D/DD); ASTM A516 Gr. 60/70 arranged on order' },
          { param: 'Supply Origin', value: 'TATA / Jindal / approved domestic & imported mills' },
        ],
        dimensions: [
          'Thickness: 0.5 mm – 200 mm across HR and CR conditions.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled (HR)', 'Cold Rolled (CRCA)'],
        applications: ['construction', 'fabrication', 'machinery'],
        faqs: [
          {
            q: 'Can ASTM A516 Boiler Quality (BQ) plates be arranged?',
            a: 'Yes, ASTM A516 Gr. 60/70 and other pressure-vessel grades can be arranged on order subject to availability.',
          },
        ],
      },
      {
        slug: 'bright-bars',
        name: 'Cold Drawn Carbon Bright Bars',
        formLabel: 'Bright Bars',
        image: '/images/mild-steel/ms-bright-bar.png',
        shortIntro:
          'Precision cold-drawn bright bars (IS 9550) in C45 / EN8 / EN1A in Round, Square, and Hex profiles for automated CNC production.',
        overview:
          'Cold-drawn carbon steel bright bars combining tight dimensional tolerances and scale-free surfaces for high-speed lathes, spindles, and threaded fasteners.',
        grades: ['EN8 / C45', 'EN1A / Free Cutting', 'IS 9550'],
        sizeRange: 'Round / Square / Hex — Close Tolerance',
        thickness: 'Solid Bright Drawn / Peeled Bar',
        finish: 'Cold Drawn / Turned & Polished',
        standard: 'IS 9550 / BS 970 / EN 10277',
        specSheet: [
          { param: 'Product Form', value: 'Cold Drawn / Peeled Carbon Steel Bright Bar' },
          { param: 'Profiles', value: 'Round, Square, and Hexagonal cross-sections' },
          { param: 'Tolerance Standard', value: 'Close drawn tolerances (h9 / h11 subject to size and grade)' },
          { param: 'Applicable Standards', value: 'IS 9550, BS 970 (EN8 / EN1A / EN9), EN 10277' },
        ],
        dimensions: [
          'Standard round, square, and hexagonal bright bar diameters.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Cold Drawn Bright Finish', 'Centreless Ground (On Order)'],
        applications: ['automobile', 'machinery', 'fabrication'],
        faqs: [
          {
            q: 'Which carbon grades are available as bright bars?',
            a: 'Low-carbon (IS 2062 / EN1A) and medium-carbon (EN8 / C45) bright bars are supplied depending on size requirements.',
          },
        ],
      },
      {
        slug: 'pipes',
        name: 'Carbon Steel Pipes (IS 1239 / Seamless)',
        formLabel: 'Pipes',
        image: '/images/mild-steel/ms-round-pipe.png',
        shortIntro:
          'ERW IS 1239 round pipes (15NB–300NB) plus ASTM A106 Gr. B / API 5L seamless process pipes arranged on project order.',
        overview:
          'Stocked ERW low-carbon IS 1239 industrial pipes for utilities and water lines, alongside high-temperature seamless carbon steel pipes (ASTM A106 Gr. B) arranged for refinery and boiler projects.',
        grades: ['IS 1239 Part 1 (ERW)', 'ASTM A106 Gr. B (Seamless On Order)'],
        sizeRange: '15NB – 300NB+',
        thickness: '1.2 mm – 12 mm / Sch 40, Sch 80',
        finish: 'Black Coated / Plain / Beveled Ends',
        standard: 'IS 1239 / IS 3589 / ASTM A106 Gr. B / API 5L',
        specSheet: [
          { param: 'Product Form', value: 'ERW Welded & Seamless Carbon Steel Round Pipe' },
          { param: 'Diameter / Bore', value: '15 NB to 300 NB+ (larger bores & thick schedules on order)' },
          { param: 'Wall / Schedule', value: 'IS 1239 Light/Med/Heavy (1.2–12 mm); ASME Sch 40 / Sch 80 / XS on order' },
          { param: 'Manufacturing Type', value: 'ERW (Stocked IS 1239) • Seamless Hot-Finished (A106 Gr. B on order)' },
          { param: 'End Finish', value: 'Plain End, Beveled End, or Screwed & Socketed' },
        ],
        dimensions: [
          'Stocked ERW pipes across 15NB–300NB; seamless ASTM schedules arranged on request.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Black Mill Varnished', 'Beveled / Threaded Ends'],
        applications: ['construction', 'plumbing', 'fabrication'],
        faqs: [
          {
            q: 'Do you supply both ERW IS 1239 pipes and Seamless ASTM A106 pipes?',
            a: 'We stock IS 1239 ERW pipes regularly and arrange ASTM A106 Gr. B / API 5L seamless carbon pipes on customer order.',
          },
        ],
      },
    ],
  },

  {
    slug: 'alloy-steel',
    homeSectionId: 'alloy',
    name: 'Alloy Steel',
    shortName: 'Alloy Steel',
    metalType: 'Ferrous',
    shortDesc:
      'Stockist & supplier of tool, die, bearing, case-hardening, nitriding, and high-tensile steels: WPS (1.2550), D2 (1.2379), OHNS/O1, EN31, EN24/EN19, EN36, EN41B & EN353.',
    heroImage: '/images/alloy-steel/en24-en19.jpg',
    about: {
      whatIs:
        'Alloy & Tool Steels incorporate controlled additions of chromium, molybdenum, nickel, vanadium, and tungsten to achieve deep hardenability, high tensile toughness, wear life, and edge retention.',
      characteristics: [
        'Distinct cold-work die steels (D2 / 1.2379, OHNS / O1 / 1.2510), shock-resisting tool steel (WPS / 1.2550 / AISI S1), and high-carbon chromium bearing steel (EN31 / 52100).',
        'Engineering high-tensile Cr-Mo / Ni-Cr-Mo steels (EN19 / 4140, EN24 / 4340), case-hardening steels (EN36, EN353), and nitriding grade (EN41B).',
        'In-house double-column band-saw cutting to deliver exact block and bar lengths without waste.',
      ],
      commonUses:
        'Widely machined into blanking dies, cold-work punches, plastic mould parts, ball bearings, shafts, connecting rods, heavy drivetrain gears, and extruder screws.',
      whyChoose:
        'Ladhani Metal Alloys stocks major die & engineering alloy steel grades in Bilimora with Mill Test Certificates where supplied and fast band-saw cutting.',
    },
    grades: [
      {
        name: 'EN24 / EN19 (4340 / 4140)',
        standard: 'BS 970 817M40 & 709M40',
        summary: 'High-tensile Ni-Cr-Mo and Cr-Mo engineering steels for heavy shafts, gears, axles, and pins.',
        availability: 'Ready Stock (Core Sizes)',
      },
      {
        name: 'WPS (1.2550) / D2 (1.2379) / O1 (1.2510)',
        standard: 'DIN / AISI Tool & Die Steels',
        summary: 'Wear-resistant and shock-resisting tool steels for punches, blanking dies, shear blades, and gauges.',
        availability: 'Ready Stock (Core Sizes)',
      },
      {
        name: 'EN31 / EN36 / EN41B / EN353',
        standard: 'Bearing, Case-Hardening & Nitriding Steels',
        summary: 'Specialized alloy steels for bearing races, case-hardened pinions, and nitrided extruder barrels.',
        availability: 'Ready Stock / Cut to Order',
      },
    ],
    industries: ['machinery', 'automobile', 'fabrication', 'aerospace'],
    relatedSlugs: ['carbon-steel', 'mild-steel', 'stainless-steel'],
    products: [
      {
        slug: 'wps-grade',
        name: 'WPS Grade Tool Steel',
        formLabel: 'Tool Steel',
        image: '/images/alloy-steel/wps-grade.jpg',
        shortIntro:
          'Shock-resisting WPS alloy tool steel (DIN 1.2550 / 60WCrV7 / AISI S1 equiv.) in Round, Flat, and Square bars for heavy punches and shear blades.',
        overview:
          'Tungsten-chromium alloyed WPS shock-resisting tool steel favored for punches, thick-plate shear blades, chisels, and die blocks subjected to heavy impact loads.',
        grades: ['WPS (DIN 1.2550 / 60WCrV7 / AISI S1)'],
        sizeRange: 'Round, Square & Flat — Core Tool-Room Sizes',
        thickness: 'Solid Bar / Pre-Cut Block',
        finish: 'Annealed / Black Rolled / Pre-Hardened (Batch Dependent)',
        standard: 'DIN EN ISO 4957 (1.2550) / ASTM A681 (S1)',
        specSheet: [
          { param: 'Trade / Standard Designation', value: 'WPS Tool Steel — DIN 1.2550 (60WCrV7) / AISI S1 Equiv.' },
          { param: 'Shapes Supplied', value: 'Round Bars, Square Bars, and Flat Bars / Blocks' },
          { param: 'Dimensions', value: 'Core tool-room diameters & flat blocks; special sizes arranged on order' },
          { param: 'Typical Delivery Condition', value: 'Soft Annealed or Peeled/Black finish (confirm condition at order)' },
          { param: 'Applicable Standards', value: 'DIN 1.2550 / ASTM A681 S1' },
        ],
        dimensions: [
          'Round, square, and flat bar profiles cut to size via band-saw.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Annealed Mill Finish / Peeled (Subject to Stock)'],
        applications: ['fabrication', 'machinery'],
        faqs: [
          {
            q: 'Which standard corresponds to WPS tool steel in India?',
            a: 'WPS generally corresponds to DIN 1.2550 (60WCrV7) / AISI S1 tungsten-chrome shock-resisting tool steel, used for shear blades, punches, and chisels.',
          },
        ],
      },
      {
        slug: 'd2-grade',
        name: 'D2 Grade High Cr-Mo Steel',
        formLabel: 'Tool Steel',
        image: '/images/alloy-steel/d2-grade.jpg',
        shortIntro:
          'High-carbon, high-chromium (HCHCr) AISI D2 / DIN 1.2379 cold-work die steel for blanking dies, trim dies, and industrial slitter blades.',
        overview:
          'Air-hardening 12% chromium cold-work tool steel (AISI D2 / DIN 1.2379) delivering extreme abrasive wear resistance and edge retention across high-volume press tooling.',
        grades: ['AISI D2 / DIN 1.2379 / BS BD2 / HCHCr'],
        sizeRange: 'Round Bars & Flat / Square Die Blocks',
        thickness: 'Solid Bar / Custom Cut Block',
        finish: 'Soft Annealed (Machinable) • Black / Machined',
        standard: 'ASTM A681 (D2) / DIN 1.2379 (X155CrVMo12-1)',
        specSheet: [
          { param: 'Designations', value: 'AISI D2, DIN 1.2379 (X155CrVMo12-1), BS BD2, Indian HCHCr D2' },
          { param: 'Available Forms', value: 'Round Bars and Rectangular / Square Flat Blocks' },
          { param: 'Delivery Condition', value: 'Soft Annealed for machining prior to customer heat-treatment' },
          { param: 'Band-Saw Processing', value: 'Cut-to-size die pieces and discs supplied in Bilimora' },
          { param: 'Applicable Standards', value: 'ASTM A681 Type D2 / DIN EN ISO 4957 (1.2379)' },
        ],
        dimensions: [
          'Stocked across common die-room rounds and flat blocks.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Annealed Mill Finish / Clean Peeled'],
        applications: ['fabrication', 'machinery', 'automobile'],
        faqs: [
          {
            q: 'Is D2 Grade supplied in annealed condition for CNC machining?',
            a: 'Yes, D2 / 1.2379 is typically supplied in soft annealed condition so die makers can machine it before final vacuum or oil hardening.',
          },
        ],
      },
      {
        slug: 'osns-en31',
        name: 'OSNS / EN31 Bearing & Die Steel',
        formLabel: 'Bearing & Die Steel',
        image: '/images/alloy-steel/osns-en31.jpg',
        shortIntro:
          'High-carbon chromium EN31 (52100 / 100Cr6) bearing steel alongside OHNS / OSNS (O1 / 1.2510) oil-hardening die steel in solid rounds and flats.',
        overview:
          'Stocked for high-hardness rollers, spindles, and precision gauges: EN31 (BS 970 534A99 / AISI 52100 / DIN 1.3505) provides exceptional rolling-contact fatigue life, while OHNS / O1 (DIN 1.2510) excels in oil-hardened non-shrinking dies.',
        grades: ['EN31 (52100 / 100Cr6)', 'OHNS / OSNS (O1 / 1.2510)'],
        sizeRange: 'Core Round Diameters & Tool Flats',
        thickness: 'Solid Bar',
        finish: 'Hot Rolled / Annealed / Bright Peeled',
        standard: 'BS 970 534A99 (EN31) / DIN 1.3505 / ASTM A295 (52100)',
        specSheet: [
          { param: 'EN31 Designation', value: 'BS 970 534A99 / AISI 52100 / DIN 1.3505 (100Cr6) Bearing Steel' },
          { param: 'OHNS / OSNS Reference', value: 'AISI O1 / DIN 1.2510 Oil-Hardening Non-Shrinking Steel' },
          { param: 'Dimensions', value: 'Standard round diameters & flats; band-saw cutting to exact piece length' },
          { param: 'Supply Condition', value: 'Spheroidized Annealed / Black Rolled / Bright Turned (confirm at order)' },
        ],
        dimensions: [
          'Stocked round diameters with custom cut-to-length capability.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled / Annealed', 'Bright Peeled (Selected Sizes)'],
        applications: ['automobile', 'machinery'],
        faqs: [
          {
            q: 'What is the difference between EN31 and OHNS?',
            a: 'EN31 (52100 / 100Cr6) is a high-carbon chromium rolling-bearing steel, whereas OHNS (O1 / 1.2510) includes manganese and tungsten for minimal dimensional distortion during oil quenching of dies.',
          },
        ],
      },
      {
        slug: 'en24-en19',
        name: 'EN24 / EN19 High-Tensile Steel',
        formLabel: 'Engineering Steel',
        image: '/images/alloy-steel/en24-en19.jpg',
        shortIntro:
          'High-tensile EN24 (4340 / 34CrNiMo6) and EN19 (4140 / 42CrMo4) alloy steel bars for heavy-duty shafts, gears, studs, and axles.',
        overview:
          'Quench-and-temperable Ni-Cr-Mo (EN24) and Cr-Mo (EN19) engineering steel bars combining high yield strength with shock resistance across heavy machinery and automotive drivetrains.',
        grades: ['EN24 (817M40 / 4340)', 'EN19 (709M40 / 4140)'],
        sizeRange: 'Core Round & Heavy Shaft Diameters',
        thickness: 'Solid Round / Flat Bar',
        finish: 'Annealed / Hardened & Tempered (QT) / Black',
        standard: 'BS 970 (817M40 / 709M40) / AISI 4340 & 4140 / DIN 1.6582 & 1.7225',
        specSheet: [
          { param: 'EN19 Equivalents', value: 'BS 970 709M40, AISI 4140, DIN 1.7225 (42CrMo4), IS 40Cr4Mo3' },
          { param: 'EN24 Equivalents', value: 'BS 970 817M40, AISI 4340 (approx.), DIN 1.6582 (34CrNiMo6), IS 40Ni4Cr4Mo3' },
          { param: 'Dimensions', value: 'Wide range of solid round diameters; cut-to-length on double-column band-saw' },
          { param: 'Condition Options', value: 'Hot Rolled, Annealed, or Quenched & Tempered (confirm condition at enquiry)' },
        ],
        dimensions: [
          'Core round bar diameters stocked; heavy shafts cut to exact customer length.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Black', 'Quenched & Tempered (Condition T/U on order)'],
        applications: ['automobile', 'aerospace', 'machinery'],
        faqs: [
          {
            q: 'When should I pick EN24 vs EN19?',
            a: 'EN19 (4140) is a Cr-Mo steel suited for high-tensile shafts and studs, while EN24 (34CrNiMo6 / 4340) adds nickel for deeper hardenability and impact toughness in large-section heavy shafts and gears.',
          },
        ],
      },
      {
        slug: 'en8-en36-en41b',
        name: 'EN8 / EN36 / EN41B Steel',
        formLabel: 'Engineering Steel',
        image: '/images/alloy-steel/en8-en36-en41b.jpg',
        shortIntro:
          'Specialized engineering steels covering EN8 (080M40), EN36 (case-hardening 655M13), and EN41B (nitriding 905M31 / 1.8550).',
        overview:
          'Dedicated machinery grades for distinct metallurgical duties: EN8 medium-carbon strength, EN36 nickel-chrome case-hardening toughness, and EN41B aluminium-bearing nitriding steel for extreme surface hardness.',
        grades: ['EN8 (080M40 / C45)', 'EN36 (655M13)', 'EN41B (905M31 / 1.8550)'],
        sizeRange: 'Standard Engineering Round Diameters',
        thickness: 'Solid Round Bar',
        finish: 'Hot Rolled / Normalized / Bright Peeled',
        standard: 'BS 970 (080M40 / 655M13 / 905M31) / IS 1570 / DIN 1.8550',
        specSheet: [
          { param: 'EN8 (BS 970 080M40)', value: 'Medium Carbon Steel (~45C8 / AISI 1045) for shafts, axles & studs' },
          { param: 'EN36 (BS 970 655M13)', value: 'Ni-Cr Case-Hardening Steel (15Ni13Cr3Mo2) for heavy-duty gear teeth' },
          { param: 'EN41B (BS 970 905M31)', value: 'Nitriding Steel (DIN 1.8550 / 34AlCrMo5) for extruder screws & pins' },
          { param: 'Cut-to-Size Supply', value: 'Band-saw cut pieces arranged against diameter and length requirements' },
        ],
        dimensions: [
          'Stocked across mainstream bar diameters; special diameters arranged on order.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Mill Finish', 'Bright Peeled (Subject to Grade)'],
        applications: ['automobile', 'machinery'],
        faqs: [
          {
            q: 'What makes EN41B suitable for plastic extruder screws?',
            a: 'EN41B (DIN 1.8550 / BS 970 905M31) contains aluminium that reacts during gas nitriding to produce a very hard, wear-resistant outer case with minimal distortion.',
          },
        ],
      },
      {
        slug: 'en353-si1620',
        name: 'EN353 / SI1620 Steel',
        formLabel: 'Gear & Tool Steel',
        image: '/images/alloy-steel/en353-si1620.jpg',
        shortIntro:
          'EN353 (815M17) Ni-Cr-Mo case-hardening gear steel and SI1620 (DIN 1.1620 / C70W2) low-alloy carbon tool steel for gears, hammers, and cutters.',
        overview:
          'Engineered separately for drivetrain and tooling loads: EN353 provides a hard carburized gear case with a ductile core, while SI1620 (DIN 1.1620 / C70W2) offers resilient edge toughness for forging hammers and hand tools.',
        grades: ['EN353 (BS 970 815M17)', 'SI1620 (DIN 1.1620 / C70W2)'],
        sizeRange: 'Standard Bar Sections',
        thickness: 'Solid Round / Flat Bar',
        finish: 'Hot Rolled / Annealed Condition',
        standard: 'BS 970 815M17 (EN353) / DIN 1.1620 (C70W2)',
        specSheet: [
          { param: 'EN353 (BS 970 815M17)', value: 'Case-hardening Ni-Cr-Mo alloy steel (IS 15NiCr1Mo12) for gears & pinions' },
          { param: 'SI1620 (DIN 1.1620)', value: 'C70W2 carbon tool steel for heavy hammers, dies, and paper/knife blades' },
          { param: 'Dimensions', value: 'Available in standard round/flat profiles; custom cut lengths supplied' },
        ],
        dimensions: [
          'Stocked across common gear-blank and tool-room sizes.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled / Soft Annealed'],
        applications: ['automobile', 'machinery'],
        faqs: [
          {
            q: 'What is the distinction between EN353 and SI1620?',
            a: 'EN353 (BS 970 815M17) is a case-hardening alloy steel for carburized gears and shafts, while SI1620 (DIN 1.1620 / C70W2) is a carbon tool steel used in forging tools and blades.',
          },
        ],
      },
      {
        slug: 'o1-d1',
        name: 'O1 / D1 Oil-Hardening Tool Steel',
        formLabel: 'Tool Steel',
        image: '/images/alloy-steel/o1-d1.jpg',
        shortIntro:
          'AISI O1 (DIN 1.2510 / OHNS) oil-hardening non-shrinking tool steel and cold-work die grades for gauges, slitter cutters, and punches.',
        overview:
          'Dimensionally predictable oil-hardening cold-work tool steels valued by precision toolmakers for low distortion during quenching, clean machinability, and sharp cutting-edge retention.',
        grades: ['AISI O1 (DIN 1.2510 / OHNS)', 'Cold-Work D-Series'],
        sizeRange: 'Core Rounds & Flats',
        thickness: 'Solid Bar / Flat Stock',
        finish: 'Annealed (Oil-Hardening Tool Steel)',
        standard: 'ASTM A681 (O1) / DIN 1.2510 (100MnCrW4)',
        specSheet: [
          { param: 'Standard Designation', value: 'ASTM A681 Type O1 / DIN 1.2510 (100MnCrW4) / Trade Name: OHNS' },
          { param: 'Related Die Grades', value: 'Cold-work D-series (D2 / D3) also arranged for heavy wear tooling' },
          { param: 'Delivery Condition', value: 'Spheroidized Annealed for precision machining' },
          { param: 'Cut-to-Length', value: 'Cut cleanly to blank length on band-saw machines' },
        ],
        dimensions: [
          'Core tool-room rounds and flat bar sizes.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Annealed Mill Finish / Clean Ground Stock (On Order)'],
        applications: ['fabrication', 'machinery'],
        faqs: [
          {
            q: 'Why do tool rooms choose O1 oil-hardening steel?',
            a: 'AISI O1 / DIN 1.2510 minimizes warping and shrinkage during oil quenching, making it ideal for precision gauges, punches, and cutting blades.',
          },
        ],
      },
    ],
  },

  {
    slug: 'gp-gi-products',
    homeSectionId: 'pipes',
    name: 'GP / GI / Hot Dip Products',
    shortName: 'GP / GI / Hot Dip Pipes',
    metalType: 'Ferrous',
    shortDesc:
      'Authorised stockist of APL Apollo make GP hollow sections (IS 4923), GI pipes (IS 1239 Part 1), and Hot-Dip Galvanized (HDG) structural pipes.',
    heroImage: '/images/GP-%20GI%20%20Hot%20Dip%20Pipes/pipe-gi.jpg',
    about: {
      whatIs:
        'Pre-Galvanized (GP) hollow sections and Hot-Dip Galvanized Iron (GI / HDG) steel pipes feature protective zinc coatings that shield mild steel substrates against atmospheric moisture and rust.',
      characteristics: [
        'Authorised dealer supply of genuine APL Apollo make GP and GI/HDG pipes.',
        'Available across round water/utility pipes (IS 1239) and square/rectangular pre-galvanized structural hollow tubes (IS 4923).',
        'Long outdoor corrosion resistance for agriculture, solar mounting, fencing, fire lines, and sheds.',
      ],
      commonUses:
        'Widely installed in potable water plumbing, agricultural irrigation, fire-fighting risers, solar panel mounting structures, scaffolding, and industrial sheds.',
      whyChoose:
        'Ladhani Metal Alloys is an ISO 9001:2015 certified stockist and authorised APL Apollo dealer carrying ready stock in Bilimora.',
    },
    grades: [
      {
        name: 'GP Pre-Galvanized (Apollo)',
        standard: 'IS 4923 / Pre-Galvanized Hollow Sections',
        summary: 'Zinc-coated square, rectangular, and round pipes for solar structures, purlins, and gates.',
        availability: 'Ready Stock',
      },
      {
        name: 'GI Pipe (IS 1239 Part 1)',
        standard: 'Light (A) / Medium (B) / Heavy (C)',
        summary: 'Hot-dip galvanized round steel pipes for water distribution, agriculture, and fire lines.',
        availability: 'Ready Stock',
      },
      {
        name: 'HDG Structural / Process Pipes',
        standard: 'IS 1239 / IS 1161 / IS 4759',
        summary: 'Heavy zinc-coated hot-dip galvanized pipes for demanding coastal, petrochemical, and scaffold duties.',
        availability: 'Ready Stock / On Order',
      },
    ],
    industries: ['plumbing', 'construction', 'agriculture', 'oil-gas', 'fabrication'],
    relatedSlugs: ['mild-steel', 'roofing-sheets', 'sheets-coils'],
    products: [
      {
        slug: 'gp-pipes',
        name: 'GP Pipe (General Purpose)',
        formLabel: 'GP Pipes',
        image: '/images/GP-%20GI%20%20Hot%20Dip%20Pipes/pipe-gp.jpg',
        shortIntro:
          'APL Apollo make pre-galvanized GP square, rectangular, and round pipes (IS 4923 / IS 1239) for solar structures, purlins, and general engineering.',
        overview:
          'Pre-galvanized General Purpose (GP) hollow sections rolled from zinc-coated strip for lightweight corrosion protection across industrial fabrication, furniture, gates, and solar arrays.',
        grades: ['APL Apollo Make', 'IS 4923 / Pre-Galvanized'],
        sizeRange: 'Square, Rect & Round Hollow Sizes',
        thickness: 'Standard Light & Medium Wall Gauges',
        finish: 'Pre-Galvanized Zinc Finish',
        standard: 'IS 4923 / IS 1239 / APL Apollo Spec',
        specSheet: [
          { param: 'Product Form', value: 'Pre-Galvanized ERW Hollow Section (Square / Rectangular / Round)' },
          { param: 'Make', value: 'Authorised APL Apollo Make' },
          { param: 'Outside Size / Section', value: 'Mainstream square, rectangular, and NB sections (confirm exact gauge at order)' },
          { param: 'Manufacturing Process', value: 'ERW Formed from Pre-Galvanized Zinc-Coated Strip' },
          { param: 'Applicable Standards', value: 'IS 4923 (SHS/RHS), IS 1161 / IS 1239 (Round)' },
        ],
        dimensions: [
          'Stocked in standard ~6 m lengths across mainstream Apollo GP sizes.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Bright Pre-Galvanized Finish'],
        applications: ['plumbing', 'construction', 'agriculture'],
        faqs: [
          {
            q: 'Which brand do you supply for GP Pipes?',
            a: 'We are an authorised stockist of genuine APL Apollo make GP Pipes.',
          },
        ],
      },
      {
        slug: 'gi-pipes',
        name: 'GI Pipe (Galvanized Iron)',
        formLabel: 'GI Pipes',
        image: '/images/GP-%20GI%20%20Hot%20Dip%20Pipes/pipe-gi.jpg',
        shortIntro:
          'IS 1239 Part 1 Hot-Dip Galvanized Iron (GI) round pipes in Light, Medium, and Heavy classes for water supply, fire fighting, and agriculture.',
        overview:
          'Round mild steel pipes galvanized by hot-dipping after welding in accordance with IS 1239 Part 1, available with plain ends or screwed & socketed threads.',
        grades: ['IS 1239 Part 1 (Class A / B / C)', 'APL Apollo Make'],
        sizeRange: '15 NB – 150 NB+ (Larger IS 3589 on Order)',
        thickness: 'Light (Yellow), Medium (Blue), Heavy (Red)',
        finish: 'Hot-Dip Galvanized + Chromate/Passivated',
        standard: 'IS 1239 Part 1 / IS 4759',
        specSheet: [
          { param: 'Product Form', value: 'Circular Galvanized Iron (GI) ERW Pipe' },
          { param: 'Nominal Bore (NB)', value: 'Commonly 15 NB – 150 NB (larger IS 3589 sizes on order)' },
          { param: 'Wall Thickness Class', value: 'Light (Class A), Medium (Class B), Heavy (Class C) per IS 1239' },
          { param: 'End Condition', value: 'Plain End or Screwed BSP & Socketed' },
          { param: 'Applicable Standards', value: 'IS 1239 Part 1, IS 4759 (galvanizing quality)' },
        ],
        dimensions: [
          'Standard ~6 m lengths across Class A, Class B, and Class C wall gauges.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot-Dip Galvanized Zinc Coating'],
        applications: ['plumbing', 'agriculture', 'construction'],
        faqs: [
          {
            q: 'Are GI Pipes available in Screwed & Socketed ends?',
            a: 'Yes, IS 1239 GI Pipes are supplied with both Plain Ends and Screwed & Socketed ends depending on pipe class and order requirement.',
          },
        ],
      },
      {
        slug: 'hdg-pipes',
        name: 'Hot Dip Galvanized Pipe (HDG)',
        formLabel: 'HDG Pipes',
        image: '/images/GP-%20GI%20%20Hot%20Dip%20Pipes/pipe-hdg.png',
        shortIntro:
          'Heavy-duty Hot-Dip Galvanized pipes conforming to IS 1239 / IS 1161 / IS 4759 for coastal structures, scaffolding, and industrial utilities.',
        overview:
          'Thickly zinc-coated HDG structural and process pipes delivering durable protection in corrosive chemical plants, petrochemical refineries, and coastal outdoor works.',
        grades: ['HDG Grade', 'IS 1239 / IS 1161 / APL Apollo'],
        sizeRange: '15 NB – 300 NB (Subject to Requirement)',
        thickness: 'Medium / Heavy Wall Schedules',
        finish: 'Heavy Hot-Dip Galvanized (IS 4759)',
        standard: 'IS 1239 / IS 1161 / IS 4759 / IS 2629',
        specSheet: [
          { param: 'Product Form', value: 'Heavy Hot-Dip Galvanized Structural / Utility Pipe' },
          { param: 'Diameter & Wall', value: 'Selected per IS 1239 Class B/C or IS 1161 / IS 3589 requirement' },
          { param: 'Coating Standard', value: 'Hot-dip galvanized referencing IS 4759 / IS 2629 (exact GSM confirmed per order)' },
          { param: 'Make', value: 'APL Apollo / certified domestic mills' },
        ],
        dimensions: [
          'Standard ~6 m lengths; specific zinc coating mass confirmed per order.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot-Dip Galvanized Finish'],
        applications: ['construction', 'oil-gas', 'fabrication'],
        faqs: [
          {
            q: 'How does HDG Pipe differ from GP Pipe?',
            a: 'GP pipes are welded from pre-galvanized strip, whereas HDG pipes are dipped in molten zinc after pipe fabrication (referencing IS 4759) to deliver a heavier coating across the weld seam.',
          },
        ],
      },
    ],
  },

  {
    slug: 'sheets-coils',
    homeSectionId: 'sheets',
    name: 'Sheets & Coils',
    shortName: 'Sheets & Coils',
    metalType: 'Ferrous',
    shortDesc:
      'Stockist of TATA and Jindal MS Hot-Rolled (HR) sheets & plates (IS 2062 / IS 1079), Cold-Rolled (CR) IS 513 sheets, and HR/CR/SS industrial coils.',
    heroImage: '/images/mild-steel/ms-ss-coil.png',
    about: {
      whatIs:
        'Flat-rolled sheets, heavy plates, and master/slit coils support press-shop stamping, electrical control panels, continuous roll-forming mills, and heavy structural fabrication.',
      characteristics: [
        'Hot-Rolled (HR) sheets and plates from 1.6 mm to 100 mm (IS 2062 / IS 1079).',
        'Cold-Rolled Close-Annealed (CRCA) sheets (0.5 mm – 3.15 mm) under IS 513 for clean forming and painting.',
        'MS HR, MS CR, and Stainless Steel coils sourced from TATA, Jindal, and certified mills.',
      ],
      commonUses:
        'Supplied to electrical panel builders, automotive stampers, pipe/section roll-forming units, and heavy fabricators.',
      whyChoose:
        'Ladhani Metal Alloys is an ISO 9001:2015 certified stockist supplying full sheets, cut blanks, and industrial coils with Mill Test Certificates where available.',
    },
    grades: [
      {
        name: 'IS 2062 / IS 1079 (HR)',
        standard: 'Jindal / TATA Hot Rolled',
        summary: 'Hot-rolled steel sheets and structural plates (1.6 mm – 100 mm) for fabrication and tanks.',
        availability: 'Ready Stock',
      },
      {
        name: 'IS 513 (CRCA)',
        standard: 'Cold Rolled Drawing Quality',
        summary: 'Smooth cold-rolled sheets (0.5 mm – 3.15 mm) in D / DD / EDD formability grades.',
        availability: 'Ready Stock',
      },
      {
        name: 'HR / CR / SS Coils',
        standard: 'Master & Slit Coil Supply',
        summary: 'Continuous industrial coils in HR, CR, and SS grades arranged across standard and custom slit widths.',
        availability: 'Ready Stock / On Order',
      },
    ],
    industries: ['construction', 'fabrication', 'automobile', 'electrical'],
    relatedSlugs: ['mild-steel', 'stainless-steel', 'roofing-sheets'],
    products: [
      {
        slug: 'hr-sheets-plates',
        name: 'MS HR Sheet / Plate',
        formLabel: 'Sheets & Plates',
        image: '/images/mild-steel/ms-HR-Sheet-plate.png',
        shortIntro:
          'Hot-rolled Mild Steel sheets (IS 1079) and structural plates (IS 2062) from 1.6 mm to 100 mm sourced from Jindal and TATA.',
        overview:
          'Hot-rolled flat mild steel covering 1.6–4.9 mm sheets (IS 1079) and 5–100 mm plates (IS 2062 E250 / E350) for welding, tanks, machine bases, and structural gussets.',
        grades: ['IS 2062 E250 / E350', 'IS 1079'],
        sizeRange: '1250×2500 / 1500×3000 / 1500×6000 mm+ (Ref.)',
        thickness: '1.6 mm – 100 mm',
        finish: 'Hot Rolled (Black Mill Finish / HRPO on Order)',
        standard: 'IS 2062 / IS 1079',
        specSheet: [
          { param: 'Product Form', value: 'Hot-Rolled Carbon Steel Sheet & Structural Plate' },
          { param: 'Thickness Range', value: '1.6 mm – 100 mm (sheets < 5 mm; structural plates 5 – 100 mm)' },
          { param: 'Width & Length', value: 'Standard mill sheet/plate sizes (custom cutting available)' },
          { param: 'Make / Origin', value: 'Jindal / TATA origin (subject to batch availability)' },
          { param: 'Applicable Standards', value: 'IS 2062 (Plates), IS 1079 (HR Sheets & Strips)' },
        ],
        dimensions: [
          'Thickness: 1.6 mm – 100 mm across HR sheets and structural plates.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled Black Finish', 'Pickled & Oiled (HRPO on Order)'],
        applications: ['construction', 'fabrication'],
        faqs: [
          {
            q: 'Are TATA and Jindal IS 2062 HR plates available?',
            a: 'Yes, we stock TATA and Jindal sourced HR sheets and IS 2062 plates with Mill Test Certificates where available.',
          },
        ],
      },
      {
        slug: 'cr-sheets',
        name: 'MS CR Sheet',
        formLabel: 'Sheets',
        image: '/images/mild-steel/ms-CRC-Sheet.png',
        shortIntro:
          'IS 513 Cold-Rolled Close-Annealed (CRCA) steel sheets (0.5 mm – 3.15 mm) in D / DD / EDD grades for enclosures and precision stamping.',
        overview:
          'Smooth, scale-free cold-rolled steel sheets conforming to IS 513 delivering close thickness control and crisp bending/deep-drawing capability for electrical switchgear, lockers, and auto stampings.',
        grades: ['IS 513 (O / D / DD / EDD)'],
        sizeRange: '1000×2000 / 1220×2440 / 1250×2500 mm (Ref.)',
        thickness: '0.5 mm – 3.15 mm',
        finish: 'Cold Rolled Matte / Bright / Oiled',
        standard: 'IS 513 Part 1 (CRCA)',
        specSheet: [
          { param: 'Product Form', value: 'Cold-Rolled Close-Annealed (CRCA) Steel Sheet' },
          { param: 'Thickness Range', value: '0.5 mm – 3.15 mm' },
          { param: 'Sheet Dimensions', value: 'Common standard sizes: 4×8 ft (1220×2440 mm), 1250×2500 mm (custom cut on request)' },
          { param: 'Formability Grades', value: 'Commercial (O), Drawing (D), Deep Drawing (DD), EDD per IS 513' },
          { param: 'Surface Finish', value: 'Dull Matte (powder-coat/paint ready) & lightly oiled' },
        ],
        dimensions: [
          'Thickness: 0.5 mm – 3.15 mm across IS 513 CRCA grades.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Cold Rolled Matte / Lightly Oiled'],
        applications: ['automobile', 'fabrication', 'electrical'],
        faqs: [
          {
            q: 'Which IS 513 grades are suited for bending and deep drawing?',
            a: 'Ordinary (O) and Drawing (D) suit standard panel bending, while Deep Drawing (DD) and Extra Deep Drawing (EDD) handle severe stamping.',
          },
        ],
      },
      {
        slug: 'ms-ss-coils',
        name: 'MS / SS Coils',
        formLabel: 'Coils',
        image: '/images/mild-steel/ms-ss-coil.png',
        shortIntro:
          'Continuous HR, CR (IS 1079 / IS 513), and Stainless Steel (ASTM A240 SS 304/316) coils in master or slit widths for forming lines.',
        overview:
          'Industrial continuous steel coils spanning Hot-Rolled, Cold-Rolled, and Stainless Steel grades supplied for high-volume roll forming, pipe mills, and slitting presses.',
        grades: ['IS 1079 (HR)', 'IS 513 (CR)', 'ASTM A240 (SS 304 / 316)'],
        sizeRange: '1000 / 1250 / 1500 mm & Slit Coils',
        thickness: '0.3 mm – 10 mm+ (Grade Dependent)',
        finish: 'HR / CRCA / SS 2B & No. 1',
        standard: 'IS 1079 / IS 513 / ASTM A240',
        specSheet: [
          { param: 'Product Form', value: 'Continuous Industrial Metal Coil (Full Master / Custom Slit)' },
          { param: 'Available Materials', value: 'MS Hot Rolled (IS 1079), MS Cold Rolled (IS 513), Stainless Steel (ASTM A240)' },
          { param: 'Coil Width & ID', value: 'Standard 1000 / 1250 / 1500 mm (508 / 610 mm ID ref.); custom slitting on order' },
          { param: 'Supply Terms', value: 'Core specs stocked; coil weights & slit widths confirmed on order' },
        ],
        dimensions: [
          'Master coils and slit strips arranged across HR, CR, and SS gauges.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot Rolled', 'Cold Rolled', 'Stainless Steel 2B / HRAP'],
        applications: ['fabrication', 'automobile'],
        faqs: [
          {
            q: 'Can coils be cut into narrower strips or levelled into sheets?',
            a: 'Custom slit coil widths and cut-to-length sheets can be arranged subject to thickness and order volume.',
          },
        ],
      },
    ],
  },

  {
    slug: 'roofing-sheets',
    homeSectionId: 'roofing',
    name: 'Roofing Sheets',
    shortName: 'Roofing Sheets',
    metalType: 'Ferrous',
    shortDesc:
      'Stockist & supplier of TATA Durashine colour-coated sheets, SWASTIK fibre-cement sheets, IS 277 GI corrugated sheets, and PPGI / AZ150 Galvalume profiles.',
    heroImage: '/images/roofing/durashine-roofing-sheet.jpg',
    about: {
      whatIs:
        'Industrial and commercial roofing sheets deliver weatherproof overhead coverage, structural wind-load span performance, and corrosion protection across factory PEB sheds, godowns, and farm buildings.',
      characteristics: [
        'Genuine TATA Durashine colour-coated AZ150 steel roofing sheets across standard colours and profiles.',
        'SWASTIK brand fibre-cement corrugated sheets conforming to applicable BIS fibre-cement standards.',
        'IS 277 galvanized iron corrugated sheets (0.35 mm – 1.2 mm ref.) and custom-length PPGI / IS 14246 / IS 15965 sheets.',
      ],
      commonUses:
        'Installed on industrial PEB factory sheds, warehouse roofs, wall cladding panels, poultry/dairy farms, and commercial structures.',
      whyChoose:
        'Ladhani Metal Alloys is a stockist and supplier of trusted national roofing brands—arranging custom cut lengths and fixing accessories subject to availability.',
    },
    grades: [
      {
        name: 'TATA Durashine',
        standard: 'IS 15965 AZ150 Color-Coated',
        summary: 'Pre-painted aluminium-zinc coated TATA Durashine sheets across standard industrial profiles.',
        availability: 'Ready Stock / Project Cut Lengths',
      },
      {
        name: 'PPGI / Galvalume (IS 14246 / IS 15965)',
        standard: 'Pre-Painted & Bare Galvalume',
        summary: 'Custom cut-to-length trapezoidal roofing and wall cladding sheets arranged per shed layout.',
        availability: 'Ready Stock / Cut to Order',
      },
      {
        name: 'IS 277 GI & SWASTIK Fibre Cement',
        standard: 'IS 277 & IS 14862 / Fibre Cement',
        summary: 'Classic IS 277 zinc-coated GI corrugated sheets and SWASTIK fibre-cement corrugated sheets.',
        availability: 'Ready Stock',
      },
    ],
    industries: ['roofing', 'construction', 'agriculture', 'fabrication'],
    relatedSlugs: ['gp-gi-products', 'sheets-coils', 'mild-steel'],
    products: [
      {
        slug: 'durashine-roofing-sheets',
        name: 'Durashine Roofing Sheet',
        formLabel: 'Roofing Sheets',
        image: '/images/roofing/durashine-roofing.jpg',
        shortIntro:
          'Genuine TATA Durashine colour-coated AZ150 aluminium-zinc steel roofing sheets in multiple profiles and standard industrial colours.',
        overview:
          'Factory-roll-formed TATA Durashine colour-coated Al-Zn steel sheets supplied by Ladhani Metal Alloys for durable, fade-resistant PEB industrial roofing and wall cladding.',
        grades: ['TATA Durashine (AZ150 Substrate)'],
        sizeRange: 'Trapezoidal / Tile Profiles • Custom & Std Lengths',
        thickness: '0.40 mm – 0.60 mm TCT (Indicative TATA Options)',
        finish: 'Color-Coated Silicone Modified Polyester / Super Polyester',
        standard: 'IS 15965 / TATA Durashine Spec',
        specSheet: [
          { param: 'Product & Brand', value: 'TATA Durashine Colour-Coated Steel Roofing Sheet (Stockist Supply)' },
          { param: 'Base Substrate', value: 'Aluminium-Zinc Coated Steel (AZ150 / IS 15965 Ref.)' },
          { param: 'Total Coated Thickness', value: 'Standard TATA gauges (typically 0.45 / 0.50 mm TCT; confirm at order)' },
          { param: 'Lengths & Colours', value: 'Standard stock lengths & custom cut lengths across Durashine colour chart' },
        ],
        dimensions: [
          'Standard and custom shed lengths across TATA Durashine profiles.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Color-Coated High-Durability Paint System'],
        applications: ['roofing', 'construction'],
        faqs: [
          {
            q: 'Are genuine TATA Durashine sheets available in multiple colours?',
            a: 'Yes, TATA Durashine colour-coated sheets are supplied across multiple standard architectural colours and lengths, subject to availability.',
          },
        ],
      },
      {
        slug: 'swastik-cement-sheets',
        name: 'SWASTIK Cement Sheet / Roof',
        formLabel: 'Cement Sheets',
        image: '/images/roofing/swastik-cement-sheet.jpg',
        shortIntro:
          'SWASTIK fibre-cement corrugated roofing sheets for industrial warehouses, godowns, workshops, and agricultural sheds.',
        overview:
          'SWASTIK brand fibre-cement corrugated sheets providing acoustic damping against rain noise, thermal insulation, and non-corrosive longevity in humid or chemical-fume zones.',
        grades: ['SWASTIK Fibre Cement'],
        sizeRange: 'Standard Lengths (e.g. 1.75 m – 3.0 m / 6–10 ft ref.)',
        thickness: 'Nominal 6 mm Corrugated Profile (Ref.)',
        finish: 'Natural Grey Fibre Cement Corrugated',
        standard: 'SWASTIK Brand / Applicable BIS Fibre-Cement Standard',
        specSheet: [
          { param: 'Product & Brand', value: 'SWASTIK Fibre-Cement Corrugated Roofing Sheet (Stockist Supply)' },
          { param: 'Nominal Thickness', value: 'Nominal ~6 mm corrugated profile (confirm exact batch spec)' },
          { param: 'Standard Lengths', value: 'Common standard lengths stocked (e.g. 6 ft, 8 ft, 10 ft / metric equiv.)' },
          { param: 'Accessories', value: 'Matching ridge caps & J-hook bolts arranged as required' },
        ],
        dimensions: [
          'Standard commercial roofing lengths in corrugated profile.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Natural Fibre Cement Finish'],
        applications: ['roofing', 'construction', 'agriculture'],
        faqs: [
          {
            q: 'Where are SWASTIK Cement Sheets most suitable?',
            a: 'They are widely chosen for factory sheds, agricultural buildings, godowns, and chemical-fume environments requiring thermal and acoustic insulation.',
          },
        ],
      },
      {
        slug: 'gi-corrugated-sheets',
        name: 'GI Corrugated Roofing Sheet',
        formLabel: 'GI Roofing',
        image: '/images/roofing/gi-corrugated-sheet.jpg',
        shortIntro:
          'IS 277 hot-dip zinc-coated Galvanized Iron (GI) corrugated sheets (0.35 mm – 1.2 mm indicative) for sheds and fencing.',
        overview:
          'Classic sinusoidal-corrugated galvanized steel sheets conforming to IS 277, combining rigid weather protection with straightforward fastening across sheds, site barriers, and farm roofs.',
        grades: ['IS 277 (Z120 / Z180 / Z275 Subject to Order)'],
        sizeRange: 'Standard Lengths (8 ft – 12 ft+ / Metric Ref.)',
        thickness: '0.35 mm – 1.2 mm (Indicative Range)',
        finish: 'Hot-Dip Zinc Coated Spangle Finish',
        standard: 'IS 277 (Galvanized Steel Sheets)',
        specSheet: [
          { param: 'Product Form', value: 'Galvanized Corrugated Steel Roofing Sheet' },
          { param: 'Thickness Range', value: '0.35 mm – 1.2 mm (confirm exact BMT/TCT gauge at enquiry)' },
          { param: 'Zinc Coating Grades', value: 'IS 277 coating classes (e.g. Z120 / Z180 / Z275 subject to stock)' },
          { param: 'Profile & Lengths', value: 'Sinusoidal corrugated / plain sheets in standard lengths' },
          { param: 'Applicable Standards', value: 'IS 277:2018 (Galvanized Plain and Corrugated Steel Sheets)' },
        ],
        dimensions: [
          'Thickness range: 0.35 mm – 1.2 mm; lengths confirmed at enquiry.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot-Dip Zinc Coated Galvanized'],
        applications: ['roofing', 'construction', 'agriculture'],
        faqs: [
          {
            q: 'What thickness options are available in GI Corrugated Roofing Sheets?',
            a: 'Indicative GI corrugated thicknesses span 0.35 mm to 1.2 mm under IS 277, depending on gauge and zinc coating selection.',
          },
        ],
      },
      {
        slug: 'ppgi-galvalume-sheets',
        name: 'PPGI / Galvalume Profile Sheet',
        formLabel: 'Profile Sheets',
        image: '/images/roofing/ppgi-profile-sheet.jpg',
        shortIntro:
          'Pre-painted Galvanized (IS 14246) & AZ150 Bare/Pre-Painted Galvalume (IS 15965) trapezoidal profile sheets in custom cut lengths.',
        overview:
          'Trapezoidal steel roofing and wall-cladding panels formed from IS 14246 PPGI or IS 15965 Al-Zn Galvalume (AZ150) coils, cut to custom roof-slope lengths to minimize end overlaps on PEB buildings.',
        grades: ['PPGI (IS 14246)', 'PPGL / AZ150 Galvalume (IS 15965)'],
        sizeRange: 'Trapezoidal Profile • Custom Lengths',
        thickness: '0.40 mm – 0.60 mm+ TCT (Indicative)',
        finish: 'Pre-Painted / Bare AZ150 Galvalume',
        standard: 'IS 14246 (PPGI) / IS 15965 (Al-Zn PPGL)',
        specSheet: [
          { param: 'Product Form', value: 'Trapezoidal Roll-Formed Roofing & Wall Cladding Sheet' },
          { param: 'Substrate Options', value: 'PPGI (Pre-Painted Galvanized, IS 14246) & PPGL / AZ150 Galvalume (IS 15965)' },
          { param: 'Thickness Range', value: 'Commonly 0.40 mm – 0.60 mm+ TCT (confirm exact yield & BMT)' },
          { param: 'Length', value: 'Custom cut-to-length panels arranged to fit PEB purlin spans' },
        ],
        dimensions: [
          'Custom cut-to-length trapezoidal sheets (effective cover width typically ~1000–1020 mm ref.).',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Pre-Painted Color-Coated', 'Bare Metallic Al-Zn Galvalume'],
        applications: ['roofing', 'construction', 'fabrication'],
        faqs: [
          {
            q: 'What is the difference between PPGI (IS 14246) and PPGL / Galvalume (IS 15965)?',
            a: 'PPGI uses a pure zinc-coated steel base (IS 14246), whereas PPGL / Galvalume uses an aluminium-zinc alloy coating (e.g. AZ150 under IS 15965) for enhanced cut-edge and atmospheric protection.',
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // B. NON-FERROUS METALS
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: 'brass',
    homeSectionId: 'brass',
    name: 'Brass',
    shortName: 'Brass',
    metalType: 'Non-Ferrous',
    shortDesc:
      'Stockist of IS 319 Free-Cutting Brass round, square & hex rods, IS 407 engineering brass tubes, and IS 410 sheets, plates & flats.',
    heroImage: '/images/brass/brass-square-hex-rod.jpg',
    about: {
      whatIs:
        'Brass is a high-machinability copper-zinc alloy prized for clean chip breaking, corrosion resistance, conductivity, and cold formability.',
      characteristics: [
        'Free-cutting IS 319 leaded brass delivers fast automatic lathe turning and clean internal/external threading.',
        'Drawn brass pipes and tubes (IS 407 / IS 1545) suited to heat exchangers, fittings, and pneumatic lines.',
        'Wrought brass sheets, strips, and plates (IS 410) supplied in Soft, Half-Hard, and Hard tempers.',
      ],
      commonUses:
        'Widely machined into electrical terminal pins, plumbing valves, CNC fasteners, condenser tubes, radiator fins, and architectural hardware.',
      whyChoose:
        'Ladhani Metal Alloys is an ISO 9001:2015 certified stockist supplying genuine brass bars, tubes, and flat stock with Mill Test Certificates where available.',
    },
    grades: [
      {
        name: 'IS 319 Type I / II',
        standard: 'Free-Cutting Brass Rods & Sections',
        summary: 'Standard free-machining brass for rapid CNC turning, electrical pins, nuts, and valve bodies.',
        availability: 'Ready Stock (Core Sizes)',
      },
      {
        name: 'IS 407 / IS 1545',
        standard: 'Wrought & Condenser Brass Tubes',
        summary: 'Seamless brass tubes for general engineering, plumbing, heat exchangers, and pneumatic hardware.',
        availability: 'Ready Stock / On Order',
      },
      {
        name: 'IS 410',
        standard: 'Wrought Brass Sheet, Strip & Foil',
        summary: 'Precision rolled brass sheets (0.3 mm – 25 mm ref.) in soft and hard tempers for stamping and electricals.',
        availability: 'Ready Stock / On Order',
      },
    ],
    industries: ['electrical', 'plumbing', 'fabrication', 'hvac', 'construction'],
    relatedSlugs: ['copper', 'bronze-gun-metal', 'aluminium'],
    products: [
      {
        slug: 'round-rods',
        name: 'Brass Round Rod',
        formLabel: 'Round Rods',
        image: '/images/brass/brass-round-rod.jpg',
        shortIntro:
          'IS 319 Free-Cutting Brass solid round rods in Extruded / Cold-Drawn bright finish for CNC automatic turning and electrical pins.',
        overview:
          'Free-machining copper-zinc-lead alloy solid rods conforming to IS 319 Type I / Type II (comparable to C36000 / CuZn39Pb3) for high-speed Swiss/CNC lathes, terminal pins, and threaded connectors.',
        grades: ['IS 319 (Type I / Type II)', 'C36000 / CuZn39Pb3 (Equiv.)'],
        sizeRange: 'Dia: 3 mm – 100 mm+ (Indicative Stock & Order)',
        thickness: 'Solid Round Rod',
        finish: 'Extruded & Cold-Drawn Bright Finish',
        standard: 'IS 319 (Free Cutting Brass Bars, Rods & Sections)',
        specSheet: [
          { param: 'Product Form', value: 'Solid Free-Cutting Brass Round Rod' },
          { param: 'Diameter Range', value: 'Core machining diameters stocked; larger/special ODs arranged on request' },
          { param: 'Length', value: 'Standard ~3 m / 3.6 m (10–12 ft) rods or custom cut' },
          { param: 'Grade & Standard', value: 'IS 319 Type I / II (CuZn39Pb3 / C36000 equiv.)' },
          { param: 'Surface Finish', value: 'Bright Drawn / Extruded Straight Finish' },
        ],
        dimensions: [
          'Core free-cutting brass diameters in ~3–3.6 m lengths.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Bright Drawn Finish', 'Extruded Mill Finish'],
        applications: ['electrical', 'fabrication', 'plumbing'],
        faqs: [
          {
            q: 'Is IS 319 Brass Round Rod suitable for high-speed CNC turning?',
            a: 'Yes, IS 319 leaded free-cutting brass is specifically engineered for crisp chip breaking on high-speed CNC and automatic lathes.',
          },
        ],
      },
      {
        slug: 'square-hex-rods',
        name: 'Brass Square / Hex Rod',
        formLabel: 'Square & Hex Rods',
        image: '/images/brass/brass-square-hex-rod.jpg',
        shortIntro:
          'IS 319 Free-Cutting Brass square and hexagonal solid bars for industrial hex nuts, cable glands, valves, and electrical hardware.',
        overview:
          'Extruded and cold-drawn hexagonal and square brass profiles that reduce machining waste when producing hex cable glands, hydraulic nuts, and valve bodies.',
        grades: ['IS 319'],
        sizeRange: 'Square & Hex AF — Standard Sizes',
        thickness: 'Solid Extruded / Drawn Profile',
        finish: 'Bright Drawn / Clean Mill Finish',
        standard: 'IS 319 (Free Cutting Brass Sections)',
        specSheet: [
          { param: 'Product Form', value: 'Brass Solid Square & Hexagonal Rods' },
          { param: 'Across-Flats / Side', value: 'Standard metric & imperial AF sizes (confirm stocked AF at order)' },
          { param: 'Length', value: 'Standard ~3 m / 3.6 m rods or cut pieces' },
          { param: 'Applicable Standard', value: 'IS 319 (Free Cutting Brass Bars, Rods & Sections)' },
        ],
        dimensions: [
          'Hexagonal across-flat and square cross-sections in standard lengths.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Cold Drawn Bright Finish', 'Extruded Clean Finish'],
        applications: ['plumbing', 'fabrication'],
        faqs: [
          {
            q: 'Where are Brass Hex Rods most commonly used?',
            a: 'Hexagonal brass rods are widely machined into cable glands, pipe unions, flare nuts, electrical earthing studs, and valve fittings.',
          },
        ],
      },
      {
        slug: 'pipes-tubes',
        name: 'Brass Pipe / Tube',
        formLabel: 'Pipes & Tubes',
        image: '/images/brass/brass-pipe-tube.jpg',
        shortIntro:
          'Wrought round and square Brass tubes conforming to IS 407 / IS 1545 for heat exchangers, sugar/chemical condensers, and plumbing.',
        overview:
          'Seamless drawn Brass tubes conforming to IS 407 (General Engineering Brass Tubes) and IS 1545 (Admiralty / Aluminium Brass Condenser Tubes on order) for heat transfer, instrumentation, and architectural uses.',
        grades: ['IS 407 (63/37 / 70/30)', 'IS 1545 (Condenser Grade On Order)'],
        sizeRange: 'Round & Square OD (Standard Tube Sizes)',
        thickness: 'Standard SWG / mm Wall Gauges',
        finish: 'Annealed / Half-Hard Drawn Bright',
        standard: 'IS 407 (Brass Tubes) / IS 1545 (Condenser Tubes)',
        specSheet: [
          { param: 'Product Form', value: 'Seamless Wrought Brass Round & Square Tubes' },
          { param: 'Outside Diameter (OD)', value: 'Mainstream engineering tube ODs (special ODs arranged on order)' },
          { param: 'Wall Thickness', value: 'Standard SWG / mm wall gauges' },
          { param: 'Alloy & Temper', value: 'IS 407 / IS 1545 in Annealed or Half-Hard Drawn temper' },
        ],
        dimensions: [
          'Round and square brass tubes in standard ODs and wall gauges.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Drawn Bright / Clean Annealed'],
        applications: ['plumbing', 'hvac', 'fabrication'],
        faqs: [
          {
            q: 'Which Indian Standard applies to Brass Pipes & Tubes?',
            a: 'General engineering brass tubes are governed by IS 407, while specialized heat-exchanger/condenser brass tubes fall under IS 1545.',
          },
        ],
      },
      {
        slug: 'sheets-plates',
        name: 'Brass Sheet / Plate',
        formLabel: 'Sheets & Plates',
        image: '/images/brass/brass-sheet-plate.jpg',
        shortIntro:
          'IS 410 wrought Brass sheets, strips, and plates (0.3 mm – 25 mm indicative) in Soft and Hard tempers for stamping, contacts, and shim stock.',
        overview:
          'Precision cold-rolled and hot-rolled Brass sheets, strips, and plates conforming to IS 410 (63/37 or 70/30 Cu-Zn alloys) for deep-drawn components, electrical contacts, heat-exchanger baffles, and architecture.',
        grades: ['IS 410 (CuZn30 / CuZn37)', 'C26000 / C26800 (Equiv.)'],
        sizeRange: 'Standard 4×2 ft / 1220×2440 mm (Ref.) & Cut Pieces',
        thickness: '0.3 mm – 25 mm (Indicative)',
        finish: 'Soft (O) / Half-Hard / Hard Temper',
        standard: 'IS 410 (Cold-Rolled Brass Sheet, Strip & Foil)',
        specSheet: [
          { param: 'Product Form', value: 'Brass Flat Sheet, Strip, Shim Foil & Plate' },
          { param: 'Thickness Range', value: '0.3 mm – 25 mm (indicative span across sheets, strips, and heavy plates)' },
          { param: 'Standard Dimensions', value: 'Commercial sheet sizes (e.g. 600×1200 mm / 1220×2440 mm) & custom cut blanks' },
          { param: 'Temper Condition', value: 'Soft (Annealed), Half-Hard, Hard' },
          { param: 'Applicable Standard', value: 'IS 410 / ASTM B36 (C26000 / C26800 ref.)' },
        ],
        dimensions: [
          'Thickness reference: 0.3 mm – 25 mm; custom blanking available on request.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Bright Annealed Soft Temper', 'Half-Hard / Hard Cold Rolled'],
        applications: ['electrical', 'fabrication'],
        faqs: [
          {
            q: 'Which temper should I order for deep drawing vs flat punching?',
            a: 'Soft (Annealed) temper suits deep drawing and complex bending, while Half-Hard or Hard temper maintains flatness during clean blanking and punching.',
          },
        ],
      },
      {
        slug: 'flats-profiles',
        name: 'Brass Flat / Profile',
        formLabel: 'Flats & Profiles',
        image: '/images/brass/brass-flat-profile.jpg',
        shortIntro:
          'IS 319 / IS 410 extruded and drawn Brass flat bars and architectural strips cut cleanly to project length.',
        overview:
          'Clean square-edged Brass flat bars supplied for electrical switchgear contacts, busbars, decorative inlays, and precision mechanical guides.',
        grades: ['IS 319 / IS 410'],
        sizeRange: 'Standard Width × Thickness Flats',
        thickness: 'Cold Drawn / Extruded / Sheared Flat',
        finish: 'Mill Finish / Bright Drawn',
        standard: 'IS 319 / IS 410',
        specSheet: [
          { param: 'Product Form', value: 'Brass Flat Bar & Extruded Strip Profile' },
          { param: 'Width & Thickness', value: 'Standard flat cross-sections; custom slit/cut flats on request' },
          { param: 'Length', value: 'Standard ~3 m lengths or cut to customer size' },
          { param: 'Applicable Standards', value: 'IS 319 (extruded/machinable flats), IS 410 (rolled strips)' },
        ],
        dimensions: [
          'Stocked flat bars with custom cut-to-length capability.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Bright Drawn', 'As-Extruded Clean Finish'],
        applications: ['electrical', 'fabrication', 'construction'],
        faqs: [
          {
            q: 'Are Brass Flat Bars available cut to custom length?',
            a: 'Yes, brass flat bars can be supplied cut to required lengths subject to section availability.',
          },
        ],
      },
    ],
  },

  {
    slug: 'copper',
    homeSectionId: 'copper',
    name: 'Copper',
    shortName: 'Copper',
    metalType: 'Non-Ferrous',
    shortDesc:
      'Stockist of 99.9% ETP Copper rods (IS 613), solid drawn copper tubes (IS 2501 / HVAC), IS 3043 earthing strips & rods, and IS 1897 / IS 1972 sheets.',
    heroImage: '/images/Copper/copper-sheet.png',
    about: {
      whatIs:
        'Electrolytic Tough Pitch (ETP) Copper delivers high electrical conductivity (~100% IACS), superior thermal transfer, and clean cold formability.',
      characteristics: [
        'High-purity ~99.9% ETP Copper rods, square busbars, hex profiles, and flat earthing strips (IS 613 / IS 1897).',
        'Solid drawn seamless copper pipes & tubes per IS 2501 alongside HVAC/refrigeration ASTM B68/B280 tubes.',
        'Dedicated IS 3043 grounding conductors (earthing rods, plates, and flat strips).',
      ],
      commonUses:
        'Critical in power distribution switchgear, busbars, lightning protection & earthing grids, HVAC refrigeration coils, medical gas pipelines, and transformers.',
      whyChoose:
        'Ladhani Metal Alloys is an ISO 9001:2015 certified stockist supplying high-conductivity ETP copper with Mill Test Certificates where available.',
    },
    grades: [
      {
        name: 'Cu-ETP 99.9% (IS 613 / IS 1897)',
        standard: 'Electrical Rods, Bars & Strips',
        summary: 'High-conductivity Electrolytic Tough Pitch copper for busbars, commutators, lugs, and earthing.',
        availability: 'Ready Stock',
      },
      {
        name: 'IS 2501 / ASTM B280 (DHP Copper)',
        standard: 'Solid Drawn Copper Tubes',
        summary: 'Phosphorus-deoxidized seamless copper tubes for HVAC, refrigeration, plumbing, and heat exchangers.',
        availability: 'Ready Stock / On Order',
      },
      {
        name: 'IS 3043 / IS 1972',
        standard: 'Earthing Grids & Engineering Sheets',
        summary: 'Grounding rods/strips and rolled copper sheets/plates in soft annealed and hard tempers.',
        availability: 'Ready Stock',
      },
    ],
    industries: ['electrical', 'hvac', 'plumbing', 'machinery', 'construction', 'roofing'],
    relatedSlugs: ['brass', 'aluminium', 'bronze-gun-metal'],
    products: [
      {
        slug: 'round-rods',
        name: 'Copper Round Rod',
        formLabel: 'Round Rods',
        image: '/images/Copper/copper-rod.png',
        shortIntro:
          '99.9% ETP Grade IS 613 Copper solid round rods for electrical contacts, earthing electrodes, commutators, and switchgear.',
        overview:
          'High-conductivity Electrolytic Tough Pitch (Cu-ETP) copper solid round bars conforming to IS 613 for low-resistance power connections, CNC electrical pins, and EDM electrodes.',
        grades: ['Cu-ETP (99.9%)', 'IS 613'],
        sizeRange: 'Standard Electrical Round Diameters',
        thickness: 'Solid Round Rod',
        finish: 'Drawn Bright Clean Surface',
        standard: 'IS 613 (Copper Rods & Bars for Electrical Purposes) / ASTM B187',
        specSheet: [
          { param: 'Product Form', value: 'Solid ETP Copper Round Rod' },
          { param: 'Material Purity', value: 'Min. 99.9% Cu-ETP High-Conductivity Grade' },
          { param: 'Diameter Range', value: 'Core industrial diameters stocked; custom diameters arranged on request' },
          { param: 'Length & Temper', value: 'Standard lengths in Soft / Half-Hard / Hard temper' },
          { param: 'Applicable Standards', value: 'IS 613 / ASTM B187' },
        ],
        dimensions: [
          'Core ETP diameters in ~3–3.6 m lengths.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Bright Drawn Finish'],
        applications: ['electrical', 'machinery'],
        faqs: [
          {
            q: 'What is the purity and standard for ETP Copper Round Rods?',
            a: 'They are high-conductivity 99.9% ETP Copper conforming to IS 613.',
          },
        ],
      },
      {
        slug: 'square-rods',
        name: 'Copper Square Rod',
        formLabel: 'Square Rods',
        image: '/images/Copper/copper-square.png',
        shortIntro:
          'IS 613 / Cu-ETP 99.9% pure copper square bars for high-ampere switchgear busbars, transformers, and heavy power clamps.',
        overview:
          'Dense ETP copper square profiles supporting high current density with minimal voltage drop inside LT/HT switchboards and furnace conductors.',
        grades: ['Cu-ETP (99.9%)', 'IS 613'],
        sizeRange: 'Standard Electrical Square Sizes',
        thickness: 'Solid Square Bar',
        finish: 'Precision Drawn / Full-Radius or Sharp Edge',
        standard: 'IS 613 / IS 1897 (Electrical Conductors)',
        specSheet: [
          { param: 'Product Form', value: 'Solid ETP Copper Square Bar' },
          { param: 'Side Dimensions', value: 'Core square cross-sections (e.g. 6×6 mm upward); custom sizes on order' },
          { param: 'Conductivity Grade', value: '99.9% ETP Copper (Half-Hard / Hard)' },
          { param: 'Applicable Standards', value: 'IS 613, ASTM B187' },
        ],
        dimensions: [
          'Standard square busbar dimensions.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Precision Cold Drawn'],
        applications: ['electrical', 'machinery'],
        faqs: [
          {
            q: 'Where are Copper Square Rods primarily applied?',
            a: 'In electrical switchgear panels, heavy-duty busbars, grounding bridges, and transformer terminals.',
          },
        ],
      },
      {
        slug: 'hex-rods',
        name: 'Copper Hex Rod',
        formLabel: 'Hex Rods',
        image: '/images/Copper/copper-hex-rod.png',
        shortIntro:
          'IS 613 precision-drawn 99.9% ETP copper hexagonal rods for high-conductivity hex bolts, terminal lugs, and welding nozzles.',
        overview:
          'Cold-drawn hexagonal ETP copper rods offering crisp wrench flats for electrical hardware, welding tips, and corrosion-resistant fasteners.',
        grades: ['Cu-ETP (99.9%)', 'IS 613'],
        sizeRange: 'Standard Across-Flat Hex Sizes',
        thickness: 'Solid Hexagonal Bar',
        finish: 'Precision Cold Drawn Finish',
        standard: 'IS 613 / ASTM B187',
        specSheet: [
          { param: 'Product Form', value: 'Solid Copper Hexagonal Bar' },
          { param: 'Across-Flats (AF)', value: 'Standard hex AF sizes stocked; specialty AF sizes on order' },
          { param: 'Finish & Grade', value: 'Precision Drawn 99.9% Cu-ETP' },
          { param: 'Applicable Standards', value: 'IS 613 / ASTM B187' },
        ],
        dimensions: [
          'Standard hexagonal across-flat dimensions.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Precision Drawn Finish'],
        applications: ['electrical', 'fabrication'],
        faqs: [
          {
            q: 'Can Copper Hex Rods be used for electrical terminals?',
            a: 'Yes, IS 613 Cu-ETP hex rods provide full electrical conductivity with crisp hex faces for wrench tightening.',
          },
        ],
      },
      {
        slug: 'pipes-tubes',
        name: 'Copper Pipe / Tube',
        formLabel: 'Pipes & Tubes',
        image: '/images/Copper/copper-tube.png',
        shortIntro:
          'Solid drawn seamless DHP Copper tubes conforming to IS 2501 and ASTM B280 / B68 for HVAC refrigeration, medical gas, and plumbing.',
        overview:
          'High thermal-conductivity seamless Deoxidized High Phosphorus (Cu-DHP) copper tubing conforming to IS 2501 (General Engineering) and ASTM B280 / B88 (ACR & Medical Gas on order), supplied in pancake coils or hard straight lengths.',
        grades: ['IS 2501 (Cu-DHP)', 'ASTM B280 / B68 / EN 1057 (On Order)'],
        sizeRange: 'OD: 1/4" (6.35 mm) – 4"+ (Pancake Coil & Straight)',
        thickness: 'SWG / ACR / Type K, L, M Wall Gauges',
        finish: 'Bright Annealed Coils / Hard Drawn Straight',
        standard: 'IS 2501 (Solid Drawn Copper Tubes) / ASTM B280',
        specSheet: [
          { param: 'Product Form', value: 'Seamless Solid Drawn Copper Pipe / Tube' },
          { param: 'Outside Diameter (OD)', value: 'Metric & Imperial OD (1/4" to 4"+; pancake coils & 12–19 ft straight lengths)' },
          { param: 'Wall Thickness', value: 'HVAC/ACR gauges & IS 2501 wall thicknesses' },
          { param: 'Condition / Temper', value: 'Soft Bright Annealed Coils & Half-Hard/Hard Straight Tubes' },
          { param: 'Applicable Standards', value: 'IS 2501 (BIS mandatory engineering spec), ASTM B68 / B280 (HVAC)' },
        ],
        dimensions: [
          'Stocked across HVAC coils and straight copper tubing diameters.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Bright Clean Internal & External HVAC/Plumbing Grade'],
        applications: ['hvac', 'plumbing', 'electrical'],
        faqs: [
          {
            q: 'Which Indian Standard covers Solid Drawn Copper Tubes?',
            a: 'Solid drawn seamless copper tubes for general engineering in India are governed by IS 2501, alongside ASTM B280 / B68 / EN 1057 for HVAC and medical gas lines.',
          },
        ],
      },
      {
        slug: 'earthing-rods-strips',
        name: 'Copper Earthing Rod & Strip',
        formLabel: 'Earthing Strips & Rods',
        image: '/images/Copper/copper-earthing.png',
        shortIntro:
          '99.9% ETP Copper earthing flat strips (IS 1897) and solid grounding rods (IS 613) supporting IS 3043 electrical earthing systems.',
        overview:
          'Pure copper earthing flat strips and solid grounding electrodes engineered in compliance with IS 3043 grounding practice and IS 1897 / IS 613 conductor standards for substations, factories, and lightning protection.',
        grades: ['99.9% ETP Copper', 'IS 1897 / IS 613 (for IS 3043 Systems)'],
        sizeRange: 'Strips (25×3 mm – 75×10 mm ref.) & Solid Rods',
        thickness: 'Strip Thickness: 3–12 mm+ • Rod Dia: 14–25 mm+',
        finish: 'Bright Soft / Half-Hard Copper',
        standard: 'IS 3043 (Earthing Practice) / IS 1897 (Strips) / IS 613 (Rods)',
        specSheet: [
          { param: 'Product Forms', value: 'Solid Copper Earthing Flat Strips & Solid Copper Grounding Rods' },
          { param: 'Common Strip Sizes', value: 'Reference sizes e.g. 25×3, 25×6, 40×6, 50×6 mm (custom sizes on request)' },
          { param: 'Common Rod Diameters', value: '14 mm, 16 mm, 17.2 mm, 20 mm, 25 mm (cut/threaded on order)' },
          { param: 'Applicable Standards', value: 'IS 1897 (Copper Strips), IS 613 (Copper Rods), IS 3043 (Code of Practice for Earthing)' },
        ],
        dimensions: [
          'Flat copper strips (coils/straight) and solid earthing rods in standard lengths.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Bright Bare Copper Finish / Tinned (On Order)'],
        applications: ['electrical', 'construction'],
        faqs: [
          {
            q: 'Which standards govern copper earthing strips and rods?',
            a: 'Copper strips conform to IS 1897 and solid rods to IS 613, installed in accordance with IS 3043 Code of Practice for Earthing.',
          },
        ],
      },
      {
        slug: 'sheets-plates',
        name: 'Copper Sheet / Plate',
        formLabel: 'Sheets & Plates',
        image: '/images/Copper/copper-sheet.png',
        shortIntro:
          'Wrought 99.9% Copper sheets, electrical strips (IS 1897), and industrial plates (IS 1972) in Soft Annealed and Hard tempers.',
        overview:
          'Ductile, high-conductivity copper flat sheets, strips, and heavy plates conforming to IS 1897 (electrical strips) and IS 1972 (copper plates & sheets for general engineering) for transformer windings, earthing plates, gaskets, and RFI shielding.',
        grades: ['Cu-ETP / Cu-DHP', 'IS 1897 / IS 1972'],
        sizeRange: '600×1200 / 1220×2440 mm (Ref.) & Cut Earthing Plates',
        thickness: '0.3 mm – 25 mm+ (Subject to Requirement)',
        finish: 'Soft (Annealed) / Half-Hard / Hard Temper',
        standard: 'IS 1897 (Electrical) / IS 1972 (Industrial Plates & Sheets)',
        specSheet: [
          { param: 'Product Form', value: 'Copper Sheet, Strip & Heavy Earthing/Engineering Plate' },
          { param: 'Thickness Range', value: 'Thin sheets/foils through heavy plates (confirm exact gauge at order)' },
          { param: 'Standard Dimensions', value: '600×600 mm / 600×1200 mm / 1220×2440 mm & cut pieces' },
          { param: 'Temper Condition', value: 'Soft Annealed (O), Half-Hard, or Hard' },
          { param: 'Applicable Standards', value: 'IS 1897 (Electrical), IS 1972 (General Engineering), ASTM B152' },
        ],
        dimensions: [
          'Stocked copper sheets & earthing plates; custom sizes sheared on order.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Bright Soft Annealed', 'Half-Hard / Hard Rolled'],
        applications: ['electrical', 'roofing'],
        faqs: [
          {
            q: 'Do you cut Copper Plates to 600×600 mm for earthing pits?',
            a: 'Yes, earthing pit plates (such as 600×600×3 mm / 600×600×6 mm) and custom sheared sheets can be supplied.',
          },
        ],
      },
    ],
  },

  {
    slug: 'aluminium',
    homeSectionId: 'aluminium',
    name: 'Aluminium',
    shortName: 'Aluminium',
    metalType: 'Non-Ferrous',
    shortDesc:
      'Stockist of IS 736 Plates (6061-T6 / 6082 / 2014), IS 737 Sheets (1050 / 1100 / 5052), IS 733 Bars & Channels/Angles, and IS 1285 Pipes/Tubes.',
    heroImage: '/images/aluminium/al-plate.jpg',
    about: {
      whatIs:
        'Aluminium and its engineering alloys combine low density (~2.70 g/cm³), natural corrosion resistance, and high thermal/electrical conductivity across aerospace tooling, transport, cladding, and solar infrastructure.',
      characteristics: [
        'Engineering & tooling alloys (6061-T6, 6082-T6, 2014-T6, 5083) in heavy plates (IS 736) and solid rods/bars (IS 733).',
        'Formable commercial-pure and marine sheet alloys (1050, 1100, 3003, 5052) under IS 737.',
        'Extruded architectural/solar profiles (IS 733 / IS 3965) and IS 1285 hollow pipes & tubes.',
      ],
      commonUses:
        'Widely machined into blow/injection moulds, CNC jigs, aerospace components, solar mounting channels, insulated pipe cladding, and busbars.',
      whyChoose:
        'Ladhani Metal Alloys is an ISO 9001:2015 certified stockist and supplier providing full aluminium sheets, cut plate blocks, and extruded sections with Mill Test Certificates where available.',
    },
    grades: [
      {
        name: '6061-T6 / 6082-T6 / 2014-T6',
        standard: 'IS 736 (Plate) & IS 733 (Bar)',
        summary: 'Heat-treated high-strength aluminium alloys for CNC tooling, mould bases, and structural fixtures.',
        availability: 'Ready Stock (Core Sizes)',
      },
      {
        name: '1050 / 1100 / 3003 / 5052',
        standard: 'IS 737 (Sheets, Coils & Foils)',
        summary: 'Corrosion-resistant sheet alloys in H14 / H32 / O tempers for insulation jacketing and panelling.',
        availability: 'Ready Stock',
      },
      {
        name: '6063-T5 / T6 & 6101 (Extruded / Tubes)',
        standard: 'IS 733 / IS 1285 / IS 5082',
        summary: 'Architectural channels, equal/unequal angles, busbars, and round/square extruded hollow pipes.',
        availability: 'Ready Stock / On Order',
      },
    ],
    industries: ['aerospace', 'machinery', 'construction', 'automobile', 'electrical', 'roofing', 'hvac'],
    relatedSlugs: ['copper', 'brass', 'other-non-ferrous-alloys'],
    products: [
      {
        slug: 'plates',
        name: 'Aluminium Plate',
        formLabel: 'Plates',
        image: '/images/aluminium/al-plate.jpg',
        shortIntro:
          'Wrought Aluminium alloy plates (6 mm – 200 mm) conforming to IS 736 and ASTM B209 in 6061-T6, 6082-T6, 2014, and 5083.',
        overview:
          'Heavy-gauge rolled and tooling Aluminium plates up to 200 mm thick (governed under IS 736 for wrought aluminium plates) for CNC mould bases, aerospace fixtures, precision jigs, and marine decks. Band-saw cut blocks available.',
        grades: ['6061-T6', '6082-T6', '2014-T6', '5083 (Marine On Order)'],
        sizeRange: '1250×2500 / 1500×3000 mm+ & Cut Blocks',
        thickness: '6 mm – 200 mm',
        finish: 'Mill Finish / Stress-Relieved Tooling Plate',
        standard: 'IS 736 (Wrought Aluminium Plates) / ASTM B209',
        specSheet: [
          { param: 'Product Form', value: 'Wrought Aluminium Alloy Plate' },
          { param: 'Thickness Range', value: '6 mm – 200 mm (cut blocks supplied on band-saw)' },
          { param: 'Alloys & Tempers', value: '6061-T6 / T651, 6082-T6, 2014-T6; 5083 & 7075 arranged on order' },
          { param: 'Standard Plate Sizes', value: '1250×2500 mm, 1500×3000 mm (or cut-to-size blanks)' },
          { param: 'Applicable Standards', value: 'IS 736 (Plates for General Engineering), ASTM B209' },
        ],
        dimensions: [
          'Thickness: 6 mm – 200 mm; custom band-saw cut blocks available.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Hot-Rolled / Stretched Mill Finish (With PVC Option on thinner gauges)'],
        applications: ['aerospace', 'fabrication', 'machinery'],
        faqs: [
          {
            q: 'Which Indian Standard covers wrought Aluminium Plates vs Sheets?',
            a: 'Under BIS standards, wrought Aluminium Plates are covered by IS 736, whereas thinner Aluminium Sheets & Strips are governed by IS 737.',
          },
        ],
      },
      {
        slug: 'sheets-foils',
        name: 'Aluminium Sheet / Foil',
        formLabel: 'Sheets',
        image: '/images/aluminium/al-sheet-foil.jpg',
        shortIntro:
          'IS 737 wrought Aluminium sheets, coils, and insulation foils (0.5 mm – 6 mm) in 1050, 1100, 3003, and 5052 grades.',
        overview:
          'Lightweight, highly formable Aluminium sheets and cladding foils conforming to IS 737 for pipeline thermal insulation jacketing, architectural ACP/panels, switchgear enclosures, and marine cabins.',
        grades: ['1050 / 1100 (Commercial)', '3003 (Cladding)', '5052 (Marine H32)'],
        sizeRange: '4×8 ft (1220×2440) / 1250×2500 mm & Rolls',
        thickness: '0.5 mm – 6 mm (Thin Foils on Order)',
        finish: 'Mill Bright / Stucco Embossed / Anodizing Quality',
        standard: 'IS 737 (Wrought Aluminium Sheet & Strip) / ASTM B209',
        specSheet: [
          { param: 'Product Form', value: 'Rolled Aluminium Flat Sheet, Strip & Cladding Coil' },
          { param: 'Thickness Range', value: '0.5 mm – 6 mm (thinner jacketing foils arranged on request)' },
          { param: 'Alloys & Tempers', value: '1050/1100 (O/H14), 3003 (H14), 5052 (H32)' },
          { param: 'Applicable Standards', value: 'IS 737 (Sheet & Strip), ASTM B209' },
        ],
        dimensions: [
          'Thickness: 0.5 mm – 6 mm across sheets and insulation coils.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Bright Mill Finish', 'Stucco Embossed / Chequered (On Order)'],
        applications: ['roofing', 'construction', 'automobile'],
        faqs: [
          {
            q: 'Which aluminium alloys are best for pipe insulation cladding vs bending?',
            a: 'Commercial pure 1050/1100 and 3003 are widely used for pipeline jacketing, while 5052-H32 offers superior strength and marine corrosion resistance.',
          },
        ],
      },
      {
        slug: 'round-bars',
        name: 'Aluminium Round Rod / Bar',
        formLabel: 'Round Bars',
        image: '/images/aluminium/al-round-rod.jpg',
        shortIntro:
          'IS 733 wrought Aluminium solid round bars in 6061-T6, 6082-T6, and 2014-T6 across core machining diameters.',
        overview:
          'High-strength heat-treatable Aluminium solid round rods governed by IS 733 (bars, rods & sections) for CNC aerospace fittings, precision bushings, pistons, and pneumatic valve manifolds.',
        grades: ['6061-T6', '6082-T6', '2014-T6', '6063'],
        sizeRange: 'Dia: 6 mm – 200 mm+ (Subject to Stock)',
        thickness: 'Solid Extruded / Drawn Bar',
        finish: 'Extruded Mill Finish / Cold Drawn',
        standard: 'IS 733 (Bars, Rods & Sections) / ASTM B211 / B221',
        specSheet: [
          { param: 'Product Form', value: 'Solid Wrought Aluminium Round Rod / Bar' },
          { param: 'Diameter Range', value: 'Core diameters stocked; custom cut-to-length & heavy bars on order' },
          { param: 'Alloys & Tempers', value: '6061-T6, 6082-T6, 2014-T6, 6063-T5/T6' },
          { param: 'Applicable Standards', value: 'IS 733 (Wrought Aluminium Bars & Rods), ASTM B211 / B221' },
        ],
        dimensions: [
          'Standard ~3.66 m (12 ft) / 3 m bar lengths with band-saw cutting.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Extruded Mill Finish', 'Cold Drawn Precision Bar (Selected Sizes)'],
        applications: ['aerospace', 'fabrication', 'machinery'],
        faqs: [
          {
            q: 'Are 6061-T6 and 6082-T6 Aluminium rods easy to CNC machine?',
            a: 'Yes, T6 temper provides clean chip formation and crisp anodized surface quality on CNC lathes and mills.',
          },
        ],
      },
      {
        slug: 'flat-square-bars',
        name: 'Aluminium Flat / Square Bar',
        formLabel: 'Flats & Square Bars',
        image: '/images/aluminium/al-flat-square-bar.jpg',
        shortIntro:
          'IS 733 Aluminium flat and square bars in 6061-T6, 6063, and electrical busbar grades (IS 5082 / 6101) for framing and power distribution.',
        overview:
          'Extruded rectangular flat bars and square solid bars conforming to IS 733 (and IS 5082 for electrical conductor alloys) for structural brackets, CNC fixtures, and high-ampere aluminium busbars.',
        grades: ['6061-T6', '6063-T5/T6', '6101 (EC Busbar On Order)'],
        sizeRange: 'Standard Flat & Square Sections',
        thickness: 'Solid Extruded Bar',
        finish: 'Extruded Clean Mill Finish',
        standard: 'IS 733 (Bars & Sections) / IS 5082 (EC Busbar) / ASTM B221',
        specSheet: [
          { param: 'Product Form', value: 'Extruded Aluminium Flat & Square Bar' },
          { param: 'Dimensions', value: 'Standard flat (width × thickness) & square bar cross-sections' },
          { param: 'Alloys & Tempers', value: '6061-T6 (structural), 6063-T6 (general), 6101 / 19501 EC (electrical on order)' },
          { param: 'Applicable Standards', value: 'IS 733 (Wrought Bars & Sections), IS 5082 (Electrical Busbars)' },
        ],
        dimensions: [
          'Stocked in standard ~3.66 m (12 ft) extruded lengths.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Extruded Mill Finish'],
        applications: ['construction', 'fabrication', 'electrical'],
        faqs: [
          {
            q: 'Which standard applies to Aluminium Flat and Square Bars?',
            a: 'Wrought aluminium bars, rods, and sections conform to IS 733 (and IS 5082 for electrical busbar grades such as 6101).',
          },
        ],
      },
      {
        slug: 'channels-angles',
        name: 'Aluminium Channel / Angle',
        formLabel: 'Channels & Angles',
        image: '/images/aluminium/al-channel-angle.jpg',
        shortIntro:
          'Extruded Aluminium C-channels and equal/unequal angles conforming to IS 733 / IS 3965 in 6063-T5/T6 and 6061-T6 for solar and glazing structures.',
        overview:
          'Lightweight corrosion-proof Aluminium structural channels and L-angles extruded under IS 733 / IS 3965 in 6063 and 6061 alloys for rooftop solar mounting structures, curtain-wall glazing, cleanrooms, and transport bodies.',
        grades: ['6063-T5 / T6', '6061-T6'],
        sizeRange: 'Equal & Unequal Angles • C-Channel Sections',
        thickness: 'Standard Extruded Section Thicknesses',
        finish: 'Mill Finish / Clear Anodized (On Order)',
        standard: 'IS 733 (Material Spec) / IS 3965 (Section Dimensions) / ASTM B221',
        specSheet: [
          { param: 'Section Profiles', value: 'Extruded Equal Angles, Unequal Angles & Structural C-Channels' },
          { param: 'Alloy & Temper', value: '6063-T5/T6 (architectural/solar) & 6061-T6 (heavy structural)' },
          { param: 'Length', value: 'Standard ~3.66 m (12 ft) / 6 m lengths' },
          { param: 'Applicable Standards', value: 'IS 733 (Extruded Sections), IS 3965 (Dimensional Standards)' },
        ],
        dimensions: [
          'Standard extruded channel & angle sizes stocked; custom die profiles on order.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Extruded Mill Finish', 'Anodized (Subject to Order)'],
        applications: ['construction', 'electrical'],
        faqs: [
          {
            q: 'Are Aluminium Channels & Angles suitable for coastal solar arrays?',
            a: 'Yes, 6063-T6 and 6061-T6 aluminium sections offer lightweight strength and atmospheric corrosion resistance for solar mounting and coastal structures.',
          },
        ],
      },
      {
        slug: 'pipes-tubes',
        name: 'Aluminium Pipe / Tube',
        formLabel: 'Pipes & Tubes',
        image: '/images/aluminium/al-pipe-tube.jpg',
        shortIntro:
          'Extruded Aluminium round and square pipes & tubes conforming to IS 1285 in 6063 and 6061 alloys for pneumatic, irrigation, and structural frames.',
        overview:
          'Hollow extruded Aluminium round tubes and square sections governed by IS 1285 providing low weight and rust-free durability for compressed-air lines, heat exchangers, ladders, and display trusses.',
        grades: ['6063-T5 / T6', '6061-T6', 'IS 1285'],
        sizeRange: 'Round & Square Tubes (Standard ODs & Walls)',
        thickness: '1.2 mm – 6.0 mm+ Wall (Indicative)',
        finish: 'Extruded Mill Finish / Bright Drawn (On Order)',
        standard: 'IS 1285 (Extruded Round Tubes & Hollow Sections) / ASTM B241',
        specSheet: [
          { param: 'Product Form', value: 'Extruded Aluminium Round Pipe & Square Hollow Tube' },
          { param: 'Outside Diameter / Size', value: 'Standard metric & imperial tube ODs; custom sections on order' },
          { param: 'Wall Thickness', value: 'Standard structural & fluid tube gauges' },
          { param: 'Alloys & Tempers', value: '6063-T5/T6, 6061-T6 (and 3003 on order)' },
          { param: 'Applicable Standards', value: 'IS 1285 (Extruded Round Tube & Hollow Sections), ASTM B241' },
        ],
        dimensions: [
          'Stocked in standard ~3.66 m (12 ft) lengths.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Extruded Mill Finish'],
        applications: ['construction', 'hvac', 'fabrication'],
        faqs: [
          {
            q: 'Which standard applies to Aluminium round and square hollow pipes?',
            a: 'Wrought extruded aluminium round tubes and hollow sections conform to Indian Standard IS 1285 (and ASTM B241 / B221 where specified).',
          },
        ],
      },
    ],
  },

  {
    slug: 'bronze-gun-metal',
    homeSectionId: 'bronze',
    name: 'Bronze & Gun Metal',
    shortName: 'Bronze & Gun Metal',
    metalType: 'Non-Ferrous',
    shortDesc:
      'Stockist of Phosphor Bronze rods (IS 7811), Aluminium Bronze (IS 305), Tin/Leaded Bronze (IS 306 / IS 318), Bronze Plates (IS 7814), Bushes, and LG2/LG4 Gun Metal.',
    heroImage: '/images/bronze/bronze-bush.jpg',
    about: {
      whatIs:
        'Bearing Bronzes (Phosphor, Leaded, and Aluminium Bronze) and Gun Metals (LG2 / LG4 / IS 318) are heavy-duty copper-tin/aluminium alloys designed for low sliding friction, load carrying against steel shafts, and seawater corrosion resistance.',
      characteristics: [
        'Low-friction wear resistance ideal for sleeve bushes, thrust washers, and worm gears.',
        'Corrosion resistance against brine, steam, and pump cavitation in marine and chemical process gear.',
        'Sourced across cast, continuous-cast, and wrought bar, plate, and hollow/machined bush profiles.',
      ],
      commonUses:
        'Used in heavy industrial sleeve bearings, pump impellers, high-pressure steam/water valves, hydraulic slide plates, and marine propeller shaft bushes.',
      whyChoose:
        'Ladhani Metal Alloys is an ISO 9001:2015 certified stockist supplying verified bronze & gun metal bars, plates, and custom-ID/OD machined bushes with MTCs where available.',
    },
    grades: [
      {
        name: 'Phosphor & Leaded Bronze (IS 7811 / IS 318)',
        standard: 'PB1 / PB102 / LTB2 / SAE 660',
        summary: 'Continuous-cast and wrought bearing bronzes for heavy bushes, worm gears, and sliding parts.',
        availability: 'Ready Stock / Cut to Order',
      },
      {
        name: 'Aluminium Bronze (IS 305 AB1 / AB2)',
        standard: 'High-Strength Marine & Wear Grade',
        summary: 'Aluminium bronze rods, bars, and plates for corrosive marine and heavy mechanical loads.',
        availability: 'Ready Stock / On Order',
      },
      {
        name: 'LG2 / LG4 Gun Metal',
        standard: 'BS 1400 LG2 (C83600) & LG4 / IS 318',
        summary: 'Pressure-tight leaded gun metal rounds, hollows, and plates for valves and pump components.',
        availability: 'Ready Stock',
      },
    ],
    industries: ['machinery', 'marine', 'oil-gas', 'plumbing'],
    relatedSlugs: ['brass', 'copper', 'other-non-ferrous-alloys'],
    products: [
      {
        slug: 'bronze-round-bars',
        name: 'Bronze Round Bar',
        formLabel: 'Round Bars',
        image: '/images/bronze/bronze-round-bar.jpg',
        shortIntro:
          'Phosphor Bronze (IS 7811 / PB1), Aluminium Bronze (IS 305 AB2), and Leaded Tin Bronze (IS 318) solid round bars for bearings and worm gears.',
        overview:
          'Continuous-cast and wrought bronze round bars engineered for high load-carrying capacity and low sliding friction against hardened steel shafts in pumps, gearboxes, and rolling mills.',
        grades: ['IS 7811 (Phosphor Bronze)', 'IS 305 (Aluminium Bronze)', 'IS 318 / IS 306 (Tin Bronze)'],
        sizeRange: 'Dia: 12 mm – 200 mm+ (Indicative Stock & Order)',
        thickness: 'Solid Round Bar',
        finish: 'Continuous-Cast / Proof-Machined / Turned',
        standard: 'IS 7811 / IS 305 / IS 306 / IS 318 / BS 1400',
        specSheet: [
          { param: 'Product Form', value: 'Solid & Continuous-Cast Bronze Round Bar' },
          { param: 'Alloy Grades', value: 'Phosphor Bronze (IS 7811 / PB1), Aluminium Bronze (IS 305), Leaded Tin Bronze (IS 318)' },
          { param: 'Diameter Range', value: 'Standard round diameters stocked; heavy OD bars & hollow bars arranged on order' },
          { param: 'Surface Finish', value: 'As-Cast, Peeled, or Turned Machined Finish' },
          { param: 'Applicable Standards', value: 'IS 7811, IS 305, IS 306, IS 318, BS 1400 (PB1 / LTB / AB2)' },
        ],
        dimensions: [
          'Standard round bar diameters cut cleanly to project length.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Continuous-Cast Smooth / Machined Finish'],
        applications: ['marine', 'machinery'],
        faqs: [
          {
            q: 'Which bronze grade is suited for marine shafts vs high-load worm gears?',
            a: 'Aluminium Bronze (IS 305 AB2) excels in seawater corrosion resistance and high tensile loads, while Phosphor Bronze (IS 7811 / PB1) and Leaded Tin Bronze (IS 318) suit lubricated gears and sleeve bearings.',
          },
        ],
      },
      {
        slug: 'bronze-plates',
        name: 'Bronze Plate',
        formLabel: 'Plates',
        image: '/images/bronze/bronze-plate.jpg',
        shortIntro:
          'Wrought Phosphor Bronze plates & strips (IS 7814) alongside Aluminium & Tin Bronze plates (IS 305 / IS 318) for marine sliders and wear pads.',
        overview:
          'Heavy bronze plate and flat strip stock conforming to IS 7814 (Phosphor Bronze sheet/strip/plate), IS 305 (Aluminium Bronze), and BS 1400 grades for press wear plates, marine bridge pads, and sliding ways.',
        grades: ['IS 7814 (PB Plate/Sheet)', 'IS 305 (Aluminium Bronze)', 'IS 318 / BS 1400'],
        sizeRange: 'Standard Plates & Custom Cut Wear Pads',
        thickness: '3 mm – 50 mm+ (Indicative)',
        finish: 'Rolled / Cast & Machined Flat',
        standard: 'IS 7814 / IS 305 / IS 318 / BS 1400',
        specSheet: [
          { param: 'Product Form', value: 'Rolled / Cast Bronze Wear Plate & Flat Strip' },
          { param: 'Alloy Grades', value: 'Phosphor Bronze (IS 7814 / PB1), Aluminium Bronze (IS 305), Tin Bronze (IS 318)' },
          { param: 'Thickness & Size', value: 'Sheets/strips through thick machined wear plates cut to customer drawing' },
          { param: 'Applicable Standards', value: 'IS 7814 (PB Sheet/Strip/Plate), IS 305, IS 318, BS 1400' },
        ],
        dimensions: [
          'Cut-to-size plates and slide pads arranged per requirement.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Rolled / Proof-Machined Flat Finish'],
        applications: ['marine', 'machinery'],
        faqs: [
          {
            q: 'Which standard applies to wrought Phosphor Bronze plate & sheet?',
            a: 'Wrought phosphor bronze sheet, strip, and plate conform to IS 7814 (and IS 305 / BS 1400 AB2 for aluminium bronze plates).',
          },
        ],
      },
      {
        slug: 'bronze-bushes',
        name: 'Bronze Bush',
        formLabel: 'Bushes',
        image: '/images/bronze/bronze-bush.jpg',
        shortIntro:
          'Custom ID/OD Bronze sleeve bushes and flanged bearings in Leaded Bronze (IS 318 / SAE 660) & Phosphor Bronze (PB1) with oil-groove options.',
        overview:
          'Continuous-cast and CNC-machined bronze sleeve bushings arranged in custom ID, OD, and lengths for centrifugal pumps, hydraulic cylinders, crushers, and rotary machinery.',
        grades: ['IS 318 (LTB2 / LTB4)', 'SAE 660 (C93200)', 'PB1 / Oilite (On Order)'],
        sizeRange: 'Custom ID / OD / Length to Drawing',
        thickness: 'Custom Wall Thickness',
        finish: 'Machined Concentric Bore (Oil Grooves Optional)',
        standard: 'IS 318 / SAE 660 (ASTM B505) / BS 1400',
        specSheet: [
          { param: 'Product Form', value: 'Hollow / Machined Bronze Sleeve & Flanged Bush' },
          { param: 'Dimensions', value: 'Arranged strictly to customer OD, ID, and Length specifications' },
          { param: 'Alloys', value: 'Leaded Tin Bronze (IS 318 LTB2 / SAE 660), Phosphor Bronze (PB1), Aluminium Bronze (AB2)' },
          { param: 'Machining Options', value: 'Proof-machined hollow bars or finish-machined with oil grooves' },
        ],
        dimensions: [
          'Supplied in custom OD, ID, and length matching customer machinery drawings.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Machined Smooth Bore / Flanged / Oil-Grooved (On Order)'],
        applications: ['machinery', 'oil-gas'],
        faqs: [
          {
            q: 'Can you supply hollow bronze bars as well as finished bushes?',
            a: 'Yes, both hollow cast bronze bars and finish-machined bushes to ID/OD tolerances can be arranged on order.',
          },
        ],
      },
      {
        slug: 'gun-metal-round-plates',
        name: 'Gun Metal Round / Plate',
        formLabel: 'Round & Plate',
        image: '/images/bronze/gun-metal-round-plate.jpg',
        shortIntro:
          'BS 1400 LG2 (85-5-5-5 / C83600) and LG4 Gun Metal solid rounds, hollow bars, and plates for valves, pumps, and marine glands.',
        overview:
          'Leaded Gun Metal (copper-tin-zinc-lead) in LG2 (C83600 / IS 318 LTB2) and higher-tin LG4 grades combining pressure tightness, clean machinability, and seawater resistance.',
        grades: ['LG2 (C83600 / BS 1400)', 'LG4 (BS 1400)', 'IS 318 LTB2'],
        sizeRange: 'Round Solid / Hollow & Custom Plates',
        thickness: 'Solid Bar / Hollow / Plate',
        finish: 'Cast / Turned / Machined',
        standard: 'BS 1400 (LG2 / LG4) / BS EN 1982 / IS 318',
        specSheet: [
          { param: 'Product Form', value: 'Gun Metal Solid Round, Hollow Bush & Plate' },
          { param: 'Alloy Grades', value: 'LG2 (approx. 85% Cu-5% Sn-5% Zn-5% Pb / C83600) & LG4 (higher Sn/strength)' },
          { param: 'Equivalent Standards', value: 'BS 1400 (LG2 / LG4), BS EN 1982 (CC491K / CC492K), IS 318 LTB2' },
          { param: 'Supply Condition', value: 'Continuous Cast or Centrifugally Cast / Proof-Machined' },
        ],
        dimensions: [
          'Core LG2 / LG4 solid rounds and hollow sections.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Cast Smooth / Machined Finish'],
        applications: ['marine', 'plumbing', 'oil-gas'],
        faqs: [
          {
            q: 'What is the difference between LG2 and LG4 Gun Metal?',
            a: 'LG2 (85-5-5-5) is ideal for general valve bodies and medium-load fittings, while LG4 contains higher tin (~7–8% Sn) for superior strength and wear resistance.',
          },
        ],
      },
    ],
  },

  {
    slug: 'other-non-ferrous-alloys',
    homeSectionId: null,
    name: 'Other Non-Ferrous Alloys',
    shortName: 'Other Non-Ferrous Alloys',
    metalType: 'Non-Ferrous',
    shortDesc:
      'Custom sourcing on order for Zinc (SHG / HG IS 209), Lead (IS 27), Tin, Nickel, and specialty non-ferrous metals.',
    heroImage: zincNonFerrousImg,
    about: {
      whatIs:
        'Alongside stocked copper, brass, aluminium, and bronze profiles, hot-dip galvanizing plants, chemical processors, foundries, and specialized manufacturers often require Zinc ingots, Lead sheets/ingots, and specialty non-ferrous alloys.',
      characteristics: [
        'Sourced on customer order from reputed domestic and international metal producers.',
        'Traceable Mill / Smelter Test Certificates provided where supplied.',
        'Purity levels, ingot weights, and form factors matched strictly against buyer purchase specs.',
      ],
      commonUses:
        'Applied in hot-dip galvanizing baths (Zinc), X-ray/chemical tank lining & ballast (Lead), precision die casting, and battery/soldering manufacturing.',
      whyChoose:
        'Backed by nearly four decades of sourcing partnerships since 1986, Ladhani Metal Alloys arranges specialty non-ferrous requirements transparently on order.',
    },
    grades: [
      {
        name: 'Zinc Ingots (IS 209 SHG / HG)',
        standard: '99.99% / 99.95% Electrolytic Zinc',
        summary: 'High-purity Zinc ingots arranged for hot-dip galvanizing plants and alloy foundries.',
        availability: 'Arranged on Order',
      },
      {
        name: 'Lead & Lead Alloys (IS 27)',
        standard: 'Refined Lead Ingots & Sheets',
        summary: 'Lead ingots, anodes, and shielding sheets arranged on customer order for chemical and battery units.',
        availability: 'Arranged on Order',
      },
      {
        name: 'Specialty Non-Ferrous Alloys',
        standard: 'Custom Industrial Specifications',
        summary: 'Tin, Nickel, Zamak, or project-specific non-ferrous compositions procured subject to availability.',
        availability: 'Arranged on Order',
      },
    ],
    industries: ['machinery', 'electrical', 'construction', 'oil-gas', 'fabrication'],
    relatedSlugs: ['aluminium', 'brass', 'copper', 'bronze-gun-metal'],
    products: [
      {
        slug: 'zinc-alloys',
        name: 'Zinc & Zinc Alloys',
        formLabel: 'Ingots & Blocks',
        image: zincNonFerrousImg,
        shortIntro:
          'High-purity Special High Grade (SHG 99.995%) & High Grade (HG) Zinc ingots (IS 209) and Zamak alloys arranged for galvanizing and die casting.',
        overview:
          'Industrial Zinc ingots and die-casting Zamak alloys (IS 742) sourced from certified smelters on order for hot-dip galvanizing kettles, zinc sacrificial anodes, and precision zinc die casting.',
        grades: ['SHG Zinc 99.995% (IS 209)', 'Zamak 3 / Zamak 5 (IS 742 On Order)'],
        sizeRange: 'Standard Smelter Ingots (~25 kg ref.)',
        thickness: 'Solid Cast Ingot / Slab',
        finish: 'As-Cast Smelter Ingot',
        standard: 'IS 209 (Zinc) / IS 742 (Zinc Alloy Ingots) / ASTM B6',
        specSheet: [
          { param: 'Product Form', value: 'Cast Zinc Ingots & Zamak Die-Casting Alloys' },
          { param: 'Purity Grades', value: 'SHG (99.995%), HG (99.95%) per IS 209; Zamak 3/5 per IS 742 (On Order)' },
          { param: 'Unit Weight', value: 'Standard ~25 kg ingots or ~1 MT jumbo blocks (subject to smelter origin)' },
          { param: 'Supply Scope', value: 'Arranged on customer order subject to availability' },
        ],
        dimensions: [
          'Ingot dimensions and weights per certified smelter specification.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['As-Cast Metallic Ingot'],
        applications: ['fabrication', 'machinery', 'construction'],
        faqs: [
          {
            q: 'Is Zinc supplied in ready stock or on customer order?',
            a: 'Zinc ingots and Zamak alloys are arranged on order from reputed smelters with batch purity certification, subject to current availability.',
          },
        ],
      },
      {
        slug: 'lead-specialty-alloys',
        name: 'Lead & Specialty Non-Ferrous Alloys',
        formLabel: 'Custom Sourcing',
        image: null,
        shortIntro:
          'Lead ingots/sheets (IS 27), Tin, Nickel, and custom non-ferrous alloys arranged on customer order for chemical, shielding, and engineering applications.',
        overview:
          'For specialized non-ferrous materials outside core copper, brass, aluminium, and bronze inventory, Ladhani Metal Alloys arranges traceable industrial supply on customer order, subject to producer availability.',
        grades: ['Refined Lead (IS 27)', 'Specialty Alloys on Order'],
        sizeRange: 'Ingots, Sheets, Billets & Anodes (On Order)',
        thickness: 'Custom to Buyer Requirement',
        finish: 'As-Cast / Rolled / Fabricated to Spec',
        standard: 'IS 27 (Lead) / ASTM / Applicable International Spec',
        specSheet: [
          { param: 'Product Coverage', value: 'Refined/Antimonial Lead (IS 27), Tin, Nickel, and Specialty Non-Ferrous Metals' },
          { param: 'Supply Condition', value: 'Ingots, Rolled Radiation/Chemical Sheets, Anodes, or Billets' },
          { param: 'Availability Status', value: 'Strictly arranged on customer order, subject to availability' },
          { param: 'Documentation', value: 'Mill / Smelter Test Certificates provided where supplied' },
        ],
        dimensions: [
          'Custom forms, purities, and sizes arranged strictly against confirmed enquiry.',
          ARRANGED_ON_REQUEST,
        ],
        finishes: ['Specified per Customer Enquiry'],
        applications: ['oil-gas', 'electrical', 'machinery'],
        faqs: [
          {
            q: 'Can you arrange custom non-ferrous alloys that are not in regular stock?',
            a: 'Yes, special purities, custom sheet gauges, lead shielding sheets, and specialty non-ferrous metals can be arranged on customer order, subject to availability.',
          },
        ],
      },
    ],
  },
];

// Flat list of every individual product route for search, cross-linking, and SEO routing
export const catalogueProducts = catalogueCategories.flatMap((cat) =>
  cat.products.map((prod) => ({
    ...prod,
    categorySlug: cat.slug,
    categoryName: cat.name,
    metalType: cat.metalType,
  }))
);

export const ferrousCategories = catalogueCategories.filter((c) => c.metalType === 'Ferrous');
export const nonFerrousCategories = catalogueCategories.filter((c) => c.metalType === 'Non-Ferrous');

const SLUG_ALIASES = {
  'gi-gp-products': 'gp-gi-products',
};

export function getCategoryBySlug(categorySlug) {
  const canonical = SLUG_ALIASES[categorySlug] || categorySlug;
  return catalogueCategories.find((c) => c.slug === canonical) || null;
}

const PRODUCT_SLUG_ALIASES = {
  'pipes-fittings': 'pipe-fittings',
  pipes: 'pipes-tubes',
  tubes: 'pipes-tubes',
};

export function getProductBySlugs(categorySlug, productSlug) {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return null;
  const exactMatch = category.products.find((p) => p.slug === productSlug);
  if (exactMatch) return { category, product: exactMatch };
  const canonicalProd = PRODUCT_SLUG_ALIASES[productSlug];
  const product = canonicalProd
    ? category.products.find((p) => p.slug === canonicalProd) || null
    : null;
  if (!product) return null;
  return { category, product };
}
