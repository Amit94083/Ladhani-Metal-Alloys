// Centralized product-form dataset for all 14 Stainless Steel product forms at Ladhani Metal Alloys.
// Chemistry and mechanical reference maps are keyed by grade slug so every product renders only
// its applicable grades without duplicating engineering data.

const CHEM_ROWS_MAP = {
  'ss-201': { grade: 'SS 201', C: '≤ 0.15', Mn: '5.50–7.50', Si: '≤ 1.00', P: '≤ 0.060', S: '≤ 0.030', Cr: '16.0–18.0', Ni: '3.5–5.5', N: '≤ 0.25', Mo: '—', Ti: '—', NbTa: '—', Cu: '—', Nb: '—' },
  'ss-202': { grade: 'SS 202', C: '≤ 0.15', Mn: '7.50–10.0', Si: '≤ 1.00', P: '≤ 0.060', S: '≤ 0.030', Cr: '17.0–19.0', Ni: '4.0–6.0', N: '≤ 0.25', Mo: '—', Ti: '—', NbTa: '—', Cu: '—', Nb: '—' },
  'ss-304': { grade: 'SS 304 / 304L', C: '≤ 0.07 / ≤ 0.030', Mn: '≤ 2.00', Si: '≤ 0.75', P: '≤ 0.045', S: '≤ 0.030', Cr: '17.5–19.5', Ni: '8.0–10.5 / 8.0–12.0', N: '≤ 0.10', Mo: '—', Ti: '—', NbTa: '—', Cu: '—', Nb: '—' },
  'ss-316': { grade: 'SS 316 / 316L', C: '≤ 0.08 / ≤ 0.030', Mn: '≤ 2.00', Si: '≤ 0.75', P: '≤ 0.045', S: '≤ 0.030', Cr: '16.0–18.0', Ni: '10.0–14.0', N: '≤ 0.10', Mo: '2.00–3.00', Ti: '—', NbTa: '—', Cu: '—', Nb: '—' },
  'ss-321': { grade: 'SS 321 / 321H', C: '≤ 0.08 / 0.04–0.10', Mn: '≤ 2.00', Si: '≤ 0.75', P: '≤ 0.045', S: '≤ 0.030', Cr: '17.0–19.0', Ni: '9.0–12.0', N: '≤ 0.10', Mo: '—', Ti: '5×(C+N)–0.70', NbTa: '—', Cu: '—', Nb: '—' },
  'ss-310': { grade: 'SS 310 / 310S', C: '≤ 0.25 / ≤ 0.08', Mn: '≤ 2.00', Si: '≤ 1.50', P: '≤ 0.045', S: '≤ 0.030', Cr: '24.0–26.0', Ni: '19.0–22.0', N: '—', Mo: '—', Ti: '—', NbTa: '—', Cu: '—', Nb: '—' },
  'ss-347': { grade: 'SS 347 / 347H', C: '≤ 0.08 / 0.04–0.10', Mn: '≤ 2.00', Si: '≤ 0.75', P: '≤ 0.045', S: '≤ 0.030', Cr: '17.0–19.0', Ni: '9.0–13.0', N: '—', Mo: '—', Ti: '—', NbTa: '—', Cu: '—', Nb: '10×C–1.00' },
  'ss-317l': { grade: 'SS 317L', C: '≤ 0.030', Mn: '≤ 2.00', Si: '≤ 0.75', P: '≤ 0.045', S: '≤ 0.030', Cr: '18.0–20.0', Ni: '11.0–15.0', N: '≤ 0.10', Mo: '3.00–4.00', Ti: '—', NbTa: '—', Cu: '—', Nb: '—' },
  'ss-904l': { grade: 'SS 904L', C: '≤ 0.020', Mn: '≤ 2.00', Si: '≤ 1.00', P: '≤ 0.045', S: '≤ 0.035', Cr: '19.0–23.0', Ni: '23.0–28.0', N: '≤ 0.10', Mo: '4.00–5.00', Ti: '—', NbTa: '—', Cu: '1.00–2.00', Nb: '—' },
  '17-4-ph': { grade: '17-4 PH', C: '≤ 0.07', Mn: '≤ 1.00', Si: '≤ 1.00', P: '≤ 0.040', S: '≤ 0.030', Cr: '15.0–17.5', Ni: '3.00–5.00', N: '—', Mo: '—', Ti: '—', NbTa: '0.15–0.45', Cu: '3.00–5.00', Nb: '—' },
  'ss-410': { grade: 'SS 410 / 410S', C: '0.08–0.15 / ≤ 0.08', Mn: '≤ 1.00', Si: '≤ 1.00', P: '≤ 0.040', S: '≤ 0.030', Cr: '11.5–13.5', Ni: '≤ 0.75 / ≤ 0.60', N: '—', Mo: '—', Ti: '—', NbTa: '—', Cu: '—', Nb: '—' },
  'ss-430': { grade: 'SS 430', C: '≤ 0.12', Mn: '≤ 1.00', Si: '≤ 1.00', P: '≤ 0.040', S: '≤ 0.030', Cr: '16.0–18.0', Ni: '≤ 0.75', N: '—', Mo: '—', Ti: '—', NbTa: '—', Cu: '—', Nb: '—' },
  'ss-409': { grade: 'SS 409 / 409M', C: '≤ 0.030', Mn: '≤ 1.00', Si: '≤ 1.00', P: '≤ 0.040', S: '≤ 0.020', Cr: '10.5–11.7', Ni: '≤ 0.50', N: '≤ 0.030', Mo: '—', Ti: '6×(C+N)–0.75', NbTa: '—', Cu: '—', Nb: '—' },
  'ss-441': { grade: 'SS 441', C: '≤ 0.030', Mn: '≤ 1.00', Si: '≤ 1.00', P: '≤ 0.040', S: '≤ 0.030', Cr: '17.5–18.5', Ni: '—', N: '—', Mo: '—', Ti: '0.10–0.60', NbTa: '—', Cu: '—', Nb: '(0.30+3×C)–1.00' },
};

const MECH_ROWS_MAP = {
  'ss-201': { grade: 'SS 201', condition: 'Annealed (Class 1, ASTM A240)', tensile: '≥ 515 MPa (Min.)', yield: '≥ 260 MPa (Min.)', elongation: '≥ 40% (Min.)', hardness: '≤ 95 HRB / ≤ 217 HBW (Max.)', specialCondition: 'Class 2: ≥ 655 MPa tensile / ≥ 310 MPa yield' },
  'ss-202': { grade: 'SS 202', condition: 'Annealed (ASTM A240)', tensile: '≥ 515 MPa (Min.)', yield: '≥ 260 MPa (Min.)', elongation: '≥ 40% (Min.)', hardness: '≤ 241 HBW (Max.) / ≤ 95 HRB (Typ.)', specialCondition: 'High-manganese austenitic ductility' },
  'ss-304': { grade: 'SS 304 / 304L', condition: 'Solution Annealed (ASTM A240 / A276)', tensile: '≥ 515 MPa (304) / ≥ 485 MPa (304L) (Min.)', yield: '≥ 205 MPa (304) / ≥ 170 MPa (304L) (Min.)', elongation: '≥ 40% (Min.)', hardness: '≤ 201 HBW / ≤ 92 HRB (Max.)', specialCondition: 'Dual-certified 304/304L meets 304 min strength' },
  'ss-316': { grade: 'SS 316 / 316L', condition: 'Solution Annealed (ASTM A240 / A276)', tensile: '≥ 515 MPa (316) / ≥ 485 MPa (316L) (Min.)', yield: '≥ 205 MPa (316) / ≥ 170 MPa (316L) (Min.)', elongation: '≥ 40% (Min.)', hardness: '≤ 217 HBW / ≤ 95 HRB (Max.)', specialCondition: 'Dual-certified 316/316L satisfies 316 min strength' },
  'ss-321': { grade: 'SS 321 / 321H', condition: 'Solution Annealed (ASTM A240 / A276)', tensile: '≥ 515 MPa (Min.)', yield: '≥ 205 MPa (Min.)', elongation: '≥ 40% (Min.)', hardness: '≤ 217 HBW / ≤ 95 HRB (Max.)', specialCondition: '321H heat-treated for high-temp creep service' },
  'ss-310': { grade: 'SS 310 / 310S', condition: 'Solution Annealed (ASTM A240 / A276)', tensile: '≥ 515 MPa (Min.)', yield: '≥ 205 MPa (Min.)', elongation: '≥ 40% (Min.)', hardness: '≤ 217 HBW / ≤ 95 HRB (Max.)', specialCondition: 'Continuous air oxidation resistance up to ~1100 °C' },
  'ss-347': { grade: 'SS 347 / 347H', condition: 'Solution Annealed (ASTM A240 / A276)', tensile: '≥ 515 MPa (Min.)', yield: '≥ 205 MPa (Min.)', elongation: '≥ 40% (Min.)', hardness: '≤ 201 HBW / ≤ 92 HRB (Max.)', specialCondition: 'Nb stabilization resists sensitization in heavy welds' },
  'ss-317l': { grade: 'SS 317L', condition: 'Solution Annealed (ASTM A240 / A312)', tensile: '≥ 515 MPa (Min.)', yield: '≥ 205 MPa (Min.)', elongation: '≥ 40% (Min.)', hardness: '≤ 217 HBW / ≤ 95 HRB (Max.)', specialCondition: 'Higher Mo (3–4%) boosts pitting resistance over 316L' },
  'ss-904l': { grade: 'SS 904L', condition: 'Solution Annealed (ASTM A240 / B625)', tensile: '≥ 490 MPa (Min.)', yield: '≥ 220 MPa (Min.)', elongation: '≥ 35% (Min.)', hardness: '≤ 90 HRB (Max.) / 70–90 HRB (Typ.)', specialCondition: 'Copper-bearing super austenitic chemistry' },
  '17-4-ph': { grade: '17-4 PH', condition: 'Aged H900 / H1150 (ASTM A564 / A693)', tensile: '≥ 1310 MPa (H900) / ≥ 930 MPa (H1150) (Min.)', yield: '≥ 1170 MPa (H900) / ≥ 725 MPa (H1150) (Min.)', elongation: '≥ 10% (H900) / ≥ 16% (H1150) (Min.)', hardness: 'Cond. A ≤ 363 HBW (Max.) / H900 ≥ 40 HRC (Min.)', specialCondition: 'Properties depend directly on precipitation aging condition' },
  'ss-410': { grade: 'SS 410 / 410S', condition: 'Annealed (ASTM A240 / A276)', tensile: '≥ 450 MPa (410) / ≥ 415 MPa (410S) (Min.)', yield: '≥ 205 MPa (Min.)', elongation: '≥ 20% (410) / ≥ 22% (410S) (Min.)', hardness: '≤ 217 HBW (410) / ≤ 183 HBW (410S) (Max.)', specialCondition: 'SS 410 can be quenched & tempered for higher hardness' },
  'ss-430': { grade: 'SS 430', condition: 'Annealed (ASTM A240 / A276)', tensile: '≥ 450 MPa (Min.)', yield: '≥ 205 MPa (Min.)', elongation: '≥ 22% (Min.)', hardness: '≤ 183 HBW / ≤ 89 HRB (Max.)', specialCondition: 'Magnetic ferritic alloy; non-hardenable by heat treatment' },
  'ss-409': { grade: 'SS 409 / 409M', condition: 'Annealed (ASTM A240)', tensile: '≥ 380 MPa (Min.)', yield: '≥ 170 MPa (Min.)', elongation: '≥ 20% (Min.)', hardness: '≤ 179 HBW / ≤ 88 HRB (Max.)', specialCondition: 'Titanium-stabilized utility ferritic stainless' },
  'ss-441': { grade: 'SS 441', condition: 'Annealed (ASTM A240 S43940 / EN 1.4509)', tensile: '≥ 415 MPa (Min.)', yield: '≥ 240 MPa (Min.)', elongation: '≥ 20% (Min.) / ≥ 22% (Typ.)', hardness: '≤ 192 HBW / ≤ 88 HRB (Max.)', specialCondition: 'Dual Ti/Nb stabilization for elevated thermal creep life' },
};

const pickRows = (map, slugs) => slugs.map((s) => map[s]).filter(Boolean);

const COMMON_WHY_LADHANI = [
  {
    title: 'Wide Ferrous & SS Portfolio',
    desc: 'Core inventory in SS 304 and SS 316 supported by custom procurement across specialty stainless grades, structural steels, and non-ferrous alloys.',
  },
  {
    title: 'ISO 9001:2015 Quality Assurance',
    desc: 'Structured pre-dispatch inspection backed by originating Mill Test Certificates (MTC), heat traceability, and third-party witnessing on enquiry.',
  },
  {
    title: 'Technical Experience Since 1986',
    desc: 'Over four decades of metal trading heritage assisting industrial buyers in selecting suitable grades, finishes, and profiles.',
  },
  {
    title: 'Custom Sizing & Order Flexibility',
    desc: 'Band-saw cut-to-length bar processing in Bilimora paired with transparent custom sourcing for project-specific dimensions.',
  },
];

const SHEET_DATA = {
  slug: 'sheet',
  title: 'Stainless Steel Sheet',
  shortName: 'SS Sheet',
  eyebrow: 'STAINLESS STEEL PRODUCT',
  seoTitle: 'Stainless Steel Sheet — Grades, Finishes, Specs & Calculator',
  seoDescription:
    'Explore Stainless Steel Sheet in SS 304, SS 316, 200-series, and specialty ASTM grades with 2B, BA, No. 4, No. 8 finishes, technical specifications, weight calculator, and quote enquiry.',
  heroImage: '/images/stainless-steel/ss-sheet.png',
  imagePosition: 'center right',
  heroDescription:
    'Explore stainless steel sheet products across different grades, thicknesses and surface finishes for industrial, architectural and fabrication applications.',
  breadcrumbs: [
    { label: 'Stainless Steel', to: '/products/stainless-steel' },
    { label: 'SS Sheet' },
  ],
  overview: {
    heading: 'What is Stainless Steel Sheet?',
    paragraphs: [
      'Stainless steel sheet refers to flat-rolled stainless steel up to 6.0 mm in thickness, engineered with at least 10.5% chromium to establish a self-healing passive chromium-oxide surface film that resists rust, oxidation, and chemical attack. Cold-rolled sheets undergo precision cold reduction, annealing, pickling, and skin-passing to achieve tight thickness tolerances, uniform flatness, and controlled 2B, BA (Bright Annealed), or brushed finishes, while heavier gauges approaching 4–6 mm may also be supplied in hot-rolled, annealed and pickled (HRAP No. 1) condition.',
      'Ladhani Metal Alloys maintains regular inventory in Stainless Steel Sheets across core industrial grades SS 304 / 304L and SS 316 / 316L (0.5 mm – 6.0 mm, 2B / BA / No. 4 finishes) for commercial kitchens, dairy and pharmaceutical machinery, chemical tanks, and architectural cladding. Additional austenitic, ferritic, martensitic, and precipitation-hardening grades—including SS 201, SS 202, SS 321, SS 310S, SS 347, SS 317L, SS 904L, SS 410, SS 430, SS 409/409M, and SS 441—can be arranged on customer order subject to mill availability, supplied with Mill Test Certificates.',
    ],
  },
  relevantGradeSlugs: [
    'ss-201', 'ss-202', 'ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347',
    'ss-317l', 'ss-904l', '17-4-ph', 'ss-410', 'ss-430', 'ss-409', 'ss-441',
  ],
  gradesIntro:
    'SS 304 / 304L and SS 316 / 316L represent Ladhani Metal Alloys’ core stocked sheet grades across commercial gauges. Specialty 200-series, heat-resisting, super-austenitic, ferritic, martensitic, and PH grades shown below are arranged on customer order subject to mill form availability. Click any grade card for complete chemical, mechanical, and UNS details.',
  advantages: [
    { id: 'corrosion', title: 'Corrosion Resistance', desc: 'Chromium forms a thin, passive oxide barrier that self-repairs in oxygen-bearing environments, protecting equipment against moisture, atmospheric exposure, and industrial chemicals.' },
    { id: 'formable', title: 'Formable and Weldable', desc: 'Austenitic and stabilized grades bend, deep-draw, roll-form, and TIG/MIG weld cleanly without losing structural ductility or edge integrity in fabrication shops.' },
    { id: 'strength', title: 'High Strength-to-Weight Ratio', desc: 'Superior yield strength and work-hardening behaviour enable thinner gauges to replace thicker painted carbon steel panels with lower dead weight and maintenance.' },
    { id: 'hygienic', title: 'Hygienic Surface', desc: 'Smooth, non-porous cold-rolled finishes (such as 2B, BA, and No. 4 in appropriate grades) resist bacterial harbourage and clean easily under food, dairy, and GMP washdown protocols.' },
    { id: 'recyclability', title: '100% Recyclability', desc: 'Stainless steel is fully recyclable at end of service life without degradation of alloy properties, supporting sustainable circular metal utilization across projects.' },
  ],
  specifications: [
    { attribute: 'Standards', details: 'ASTM A240 / ASME SA240 / EN 10088-2 / JIS G4304 & G4305 (as applicable per order)' },
    { attribute: 'Product Type', details: 'Cold-Rolled & Hot-Rolled Stainless Steel Sheet (up to 6.0 mm gauge)' },
    { attribute: 'Thickness Range', details: '0.5 mm – 6.0 mm (Gauges above 6 mm are classified and supplied as SS Plate)' },
    { attribute: 'Standard Widths', details: 'Contact us for specifications (standard 1000 / 1250 / 1500 mm & custom slit widths on enquiry)' },
    { attribute: 'Standard Lengths', details: 'Contact us for specifications (standard 2000 / 2500 / 3000 mm & custom sheared lengths)' },
    { attribute: 'Edge Condition', details: 'Mill Edge / Slit Edge / Sheared Edge (confirm preference when requesting a quote)' },
    { attribute: 'Surface Finish', details: '2B Cold Rolled, BA (Bright Annealed), No. 4 Satin Polish, No. 8 Mirror, HR No. 1' },
    { attribute: 'Protection', details: 'PE / PVC laser or surface protective film & paper interleaving available on enquiry' },
    { attribute: 'Tolerance', details: 'Supplied to applicable ASTM A480 / EN ISO 9445 flatness and gauge tolerances' },
    { attribute: 'Certification', details: 'Mill Test Certificates (MTC) supplied with consignments; PMI & TPI available under ISO 9001:2015 QMS' },
    { attribute: 'Origin', details: 'Procured from reputed domestic and international stainless mills; heat & origin stated on MTC' },
  ],
  finishMatrix: [
    { grade: 'SS 201', slug: 'ss-201', uns: 'UNS S20100', f2B: 'Enquire', fBA: 'Enquire', fNo4: 'Enquire', fNo8: 'Enquire' },
    { grade: 'SS 202', slug: 'ss-202', uns: 'UNS S20200', f2B: 'Enquire', fBA: 'Enquire', fNo4: 'Enquire', fNo8: 'Enquire' },
    { grade: 'SS 304 / 304L', slug: 'ss-304', uns: 'UNS S30400 / S30403', f2B: 'check', fBA: 'check', fNo4: 'check', fNo8: 'Enquire' },
    { grade: 'SS 316 / 316L', slug: 'ss-316', uns: 'UNS S31600 / S31603', f2B: 'check', fBA: 'check', fNo4: 'check', fNo8: 'Enquire' },
    { grade: 'SS 321 / 321H', slug: 'ss-321', uns: 'UNS S32100 / S32109', f2B: 'Enquire', fBA: '—', fNo4: '—', fNo8: '—' },
    { grade: 'SS 310 / 310S', slug: 'ss-310', uns: 'UNS S31000 / S31008', f2B: 'Enquire', fBA: '—', fNo4: '—', fNo8: '—' },
    { grade: 'SS 347 / 347H', slug: 'ss-347', uns: 'UNS S34700 / S34709', f2B: 'Enquire', fBA: '—', fNo4: '—', fNo8: '—' },
    { grade: 'SS 317L', slug: 'ss-317l', uns: 'UNS S31703', f2B: 'Enquire', fBA: '—', fNo4: '—', fNo8: '—' },
    { grade: 'SS 904L', slug: 'ss-904l', uns: 'UNS N08904', f2B: 'Enquire', fBA: '—', fNo4: '—', fNo8: '—' },
    { grade: '17-4 PH', slug: '17-4-ph', uns: 'UNS S17400', f2B: '—', fBA: '—', fNo4: '—', fNo8: '—' },
    { grade: 'SS 410 / 410S', slug: 'ss-410', uns: 'UNS S41000 / S41008', f2B: 'Enquire', fBA: '—', fNo4: '—', fNo8: '—' },
    { grade: 'SS 430', slug: 'ss-430', uns: 'UNS S43000', f2B: 'Enquire', fBA: 'Enquire', fNo4: 'Enquire', fNo8: 'Enquire' },
    { grade: 'SS 409 / 409M', slug: 'ss-409', uns: 'UNS S40900 / S40930', f2B: 'Enquire', fBA: '—', fNo4: '—', fNo8: '—' },
    { grade: 'SS 441', slug: 'ss-441', uns: 'UNS S44100', f2B: 'Enquire', fBA: 'Enquire', fNo4: 'Enquire', fNo8: '—' },
  ],
  calculator: { shapePreset: 'sheet', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
  surfaceFinishes: [
    {
      code: '2B',
      name: '2B — Cold-Rolled Mill Finish',
      description: 'Bright, smooth cold-rolled sheet surface that is heat-treated, pickled, and lightly skin-passed through polished rolls for uniform flatness and mild reflectivity.',
      applications: 'General chemical equipment, pharmaceutical vessels, commercial kitchens, and clean fabrication.',
      swatchStyle: 'linear-gradient(135deg, #d7dde3 0%, #eef2f5 42%, #c7cfd7 65%, #e6ebf0 100%)',
    },
    {
      code: 'BA',
      name: 'BA — Bright Annealed Finish',
      description: 'Cold-rolled sheet bright-annealed in an inert hydrogen or protective controlled atmosphere furnace without oxidation scale, preserving a crisp reflective surface.',
      applications: 'Reflectors, appliance panels, cleanroom interiors, dairy utensils, and decorative fixtures.',
      swatchStyle: 'linear-gradient(125deg, #cfd6de 0%, #ffffff 35%, #b8c2cc 52%, #ffffff 74%, #dce2e8 100%)',
    },
    {
      code: 'No.4',
      name: 'No.4 — Satin Brushed Finish',
      description: 'Uniform directional linear grain brushed mechanically (typically 150–240 grit) to deliver a low-glare architectural satin sheen that hides minor handling marks.',
      applications: 'Commercial kitchen counters, elevator panels, railings, hospital tables, and architectural facades.',
      swatchStyle: 'repeating-linear-gradient(90deg, #cfd5dc 0px, #cfd5dc 2px, #e3e8ed 2px, #e3e8ed 4px)',
    },
    {
      code: 'No.8',
      name: 'No.8 — Mirror Polished Finish',
      description: 'Non-directional, grit-stepped optically clear mirror polish achieved via progressive fine buffing compounds for maximum clarity and specular reflection.',
      applications: 'Architectural column covers, luxury interiors, signage, clean-room mirrors, and decorative trims.',
      swatchStyle: 'linear-gradient(110deg, #9aa6b4 0%, #ffffff 28%, #8f9ba9 48%, #ffffff 68%, #bfc9d4 100%)',
    },
    {
      code: 'HR No.1',
      name: 'HR No.1 — Hot-Rolled Matte Finish',
      description: 'Hot-rolled, heat-treated (annealed), and chemically descaled/pickled matte industrial finish without subsequent bright cold rolling.',
      applications: 'Thick structural sheets (4–6 mm), industrial ducting, furnace shells, chutes, and chemical tanks.',
      swatchStyle: 'radial-gradient(circle at 30% 30%, #b7c0c9 0%, #98a2ad 55%, #848e99 100%)',
    },
  ],
  chemistryTable: pickRows(CHEM_ROWS_MAP, [
    'ss-201', 'ss-202', 'ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347',
    'ss-317l', 'ss-904l', '17-4-ph', 'ss-410', 'ss-430', 'ss-409', 'ss-441',
  ]),
  mechanicalTable: pickRows(MECH_ROWS_MAP, [
    'ss-201', 'ss-202', 'ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347',
    'ss-317l', 'ss-904l', '17-4-ph', 'ss-410', 'ss-430', 'ss-409', 'ss-441',
  ]),
  industries: [
    { title: 'Chemical & Petrochemical', desc: 'Storage tank shells, baffle plates, distillation trays, and chemical splash liners resisting organic acids and solvents.', grades: 'SS 304 / 304L, SS 316 / 316L, SS 317L, SS 904L' },
    { title: 'Food, Dairy & Beverage', desc: 'Sanitary sorting tables, pasteurizer jackets, milk chilling trays, and bottling enclosures requiring hygienic 2B/No.4 finishes.', grades: 'SS 304 / 304L, SS 316L, SS 430' },
    { title: 'Pharma & Biotechnology', desc: 'Cleanroom pass-boxes, laminar airflow hoods, tablet coating drums, and aseptic cladding.', grades: 'SS 316 / 316L, SS 304L (2B / BA finishes)' },
    { title: 'Architecture & Facades', desc: 'Elevator door surrounds, brushed column casings, weather-resistant canopies, and decorative trim.', grades: 'SS 304, SS 316, SS 201, SS 202' },
    { title: 'Marine & Offshore', desc: 'Coastal control cabinets, deck chutes, brackish condenser baffles, and salt-spray exposed guards.', grades: 'SS 316 / 316L, SS 317L, SS 904L' },
    { title: 'Power & Nuclear', desc: 'High-temperature ducting, heat-recovery baffle sheets, flue gas scrubber liners, and control cabinets.', grades: 'SS 321, SS 347, SS 310S, SS 410' },
    { title: 'Automotive & Rail', desc: 'Coach body panels, wet cargo troughs, heat shields, trim mouldings, and muffler outer skins.', grades: 'SS 409 / 409M, SS 441, SS 201, SS 304' },
    { title: 'Kitchen & Appliances', desc: 'Commercial prep tables, modular exhaust hoods, dishwashing counters, and refrigerator skins.', grades: 'SS 304, SS 201, SS 430, SS 441' },
  ],
  services: [
    { title: 'Cut-to-Size Shearing & Sizing', mode: 'In-House / Partner Coordination', desc: 'Custom length and strip cutting arranged to drawing tolerances and minimal scrap loss.' },
    { title: 'PVC / PE Protective Film', mode: 'Available on Request', desc: 'Removable white or black PE/PVC laser-grade masking film on 2B, BA, and No. 4 finished sheets.' },
    { title: 'CNC Laser Cutting', mode: 'Qualified Partner Service', desc: 'Precision complex profile blanks cut via fibre-laser partner network against DXF drawings.' },
    { title: 'Plasma Cutting', mode: 'Qualified Partner Service', desc: 'Heavy-gauge thermal profile cutting arranged for structural plates and transitional gauges.' },
    { title: 'Waterjet Cutting', mode: 'Qualified Partner Service', desc: 'Cold non-HAZ edge cutting arranged where thermal distortion must be completely avoided.' },
    { title: 'No.4 Satin Polishing', mode: 'Qualified Partner Service', desc: 'Consistent directional hairline or satin brushing applied via coil/sheet polishing partners.' },
    { title: 'No.8 Mirror Polishing', mode: 'Qualified Partner Service', desc: 'High-clarity decorative buffing arranged for architectural cladding and specialty trim panels.' },
    { title: 'Bending and Forming', mode: 'Qualified Partner Service', desc: 'CNC press-brake channels, U-trays, and box bends coordinated per customer fabrication drawings.' },
    { title: 'Passivation', mode: 'Qualified Partner Service', desc: 'Chemical pickling and passivation treatment arranged to restore free-iron-free corrosion resistance.' },
    { title: 'Edge Grinding & Deburring', mode: 'Qualified Partner Service', desc: 'Sheared edge smoothing and corner conditioning for safe operator handling and tight assembly.' },
  ],
  whyChooseLadhani: COMMON_WHY_LADHANI,
  packing: {
    image: '/gallery-assets/warehouse/warehouse-main-stock-bay.jpg',
    points: [
      'Interleaving kraft or tissue paper between BA, No. 4, and mirror-finished sheets to prevent surface abrasion.',
      'Optional PE / PVC protective surface film applied prior to cutting, handling, or transit.',
      'Sturdy edge protectors and steel strapping preventing corner bending on bundle edges.',
      'Skid/palletized or crated timber packaging matched to transit distance and crane/forklift unloading.',
    ],
  },
  dispatch: {
    image: '/gallery-assets/factory/workers-crane-truck-dispatch.jpg',
    points: [
      'Coordinated road freight dispatch from our Bilimora, Gujarat warehouse to industrial estates and project sites.',
      'Overhead crane-assisted loading minimizing forklift handling contact on long stainless bundles.',
      'Consignments accompanied by tax invoice, packing list, weighment slip, and originating Mill Test Certificate (MTC).',
      'Export packing lists and inspection documentation coordinated when requested prior to order finalization.',
    ],
  },
  faqs: [
    { q: 'What thickness is classified as stainless steel sheet versus plate?', a: 'Under commercial and ASTM conventions, flat-rolled stainless steel below 4.76 mm to 6.0 mm in thickness is typically supplied as Sheet (cold-rolled or thin hot-rolled), whereas thicknesses above 6.0 mm are classified and supplied as Stainless Steel Plate.' },
    { q: 'What is the difference between SS 304 and SS 316?', a: 'Both SS 304 and SS 316 are chromium-nickel austenitic stainless steels, but SS 316 adds 2.0–3.0% molybdenum. That molybdenum addition strengthens resistance against chlorides, saline water, and aggressive chemical pitting, making SS 316 preferable for coastal, pharmaceutical, and severe chemical environments.' },
    { q: 'What is the difference between 2B and BA finish?', a: '2B is annealed in air/standard atmosphere, pickled to remove scale, and given a light final skin-pass—producing a semi-bright smooth matte-reflective finish. BA (Bright Annealed) is annealed in a protective inert/hydrogen atmosphere furnace without forming scale, resulting in a much brighter, near-mirror cold-rolled surface.' },
    { q: 'Can stainless steel sheets be cut to size?', a: 'Yes. Custom sheared dimensions, slit widths, and laser/waterjet profile cuts can be arranged according to your exact length and width drawings—specify your tolerances and edge requirements when submitting an enquiry.' },
    { q: 'What grades are used for marine applications?', a: 'SS 316 and low-carbon SS 316L are the baseline marine-grade stainless sheets for splash zones, decks, and electrical enclosures due to their molybdenum content. For higher chloride temperatures or brackish chemical service, higher-molybdenum grades like SS 317L or SS 904L can also be evaluated.' },
    { q: 'What is the difference between cold-rolled and hot-rolled sheets?', a: 'Cold-rolled stainless steel sheets (2B, BA, No. 4) are rolled near ambient temperature after annealing and pickling, delivering closer gauge tolerances, smoother surfaces, and lighter gauges (typically 0.5–4 mm). Hot-rolled sheets (HR No. 1) are rolled at elevated temperature with a matte pickled surface suited to heavier industrial fabrication (typically 3–6 mm and thicker plates).' },
    { q: 'Which dimensions should I provide when requesting a quotation?', a: 'Please specify the Grade (e.g. SS 304 / SS 316L), Thickness (mm), Width (mm), Length (mm), Surface Finish (2B / BA / No. 4 / No. 8 / HR No. 1), Quantity (sheets or total kg/MT), protective film requirement, and any testing or MTC documentation needs.' },
    { q: 'What material documentation can be provided?', a: 'Consignments are supplied with originating Mill Test Certificates (MTC) detailing heat number, chemical analysis, and mechanical properties. Positive Material Identification (PMI), EN 10204 3.1/3.2 confirmation, or independent third-party inspection can be arranged on customer request.' },
  ],
  relatedProducts: [
    { label: 'Stainless Steel Plate', desc: 'Hot-rolled heavy plates (6–100 mm)', to: '/products/stainless-steel/plate' },
    { label: 'Stainless Steel Coil', desc: 'HR & CR continuous coils & strips', to: '/products/stainless-steel/coil' },
    { label: 'Stainless Steel Round Bar', desc: 'Precision bright & peeled solid rods', to: '/products/stainless-steel/round-bar' },
    { label: 'Stainless Steel Flat', desc: 'Sheared & rolled flat bar profiles', to: '/products/stainless-steel/flat' },
    { label: 'Stainless Steel Pipe', desc: 'Seamless & welded industrial pipes', to: '/products/stainless-steel/pipe-fittings' },
    { label: 'Stainless Steel Tube', desc: 'Dairy, instrumentation & condenser tubes', to: '/products/stainless-steel/tube-fittings' },
    { label: 'Stainless Steel Circle', desc: 'Cut-to-diameter blank discs', to: '/products/stainless-steel/circle' },
  ],
};

export const stainlessSteelProducts = {
  sheet: SHEET_DATA,
  sheets: SHEET_DATA,

  // ── B. SS PLATE ────────────────────────────────────────────────────────────
  plate: {
    slug: 'plate',
    title: 'Stainless Steel Plate',
    shortName: 'SS Plate',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Plate (6–100 mm) — SS 304, SS 316, Specs & Calculator',
    seoDescription:
      'Industrial Hot-Rolled Stainless Steel Plates (6 mm – 100 mm) in SS 304, SS 316, and heavy pressure-vessel grades with cutting guidance, ASTM specs, and weight calculator.',
    heroImage: '/images/stainless-steel/ss-plate.png',
    imagePosition: 'center right',
    heroDescription:
      'Explore stainless steel plate products (6–100 mm) for industrial fabrication, pressure vessels, engineering and structural applications.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Plate' },
    ],
    overview: {
      heading: 'What is Stainless Steel Plate?',
      paragraphs: [
        'Stainless steel plate covers heavy flat-rolled stainless steel from 6.0 mm up to 100 mm (and thicker forgings/slabs on project order), manufactured by hot-rolling slabs followed by solution annealing and chemical pickling (HRAP / No. 1 finish). Unlike thin cold-rolled sheets, heavy stainless plates provide high structural bending stiffness, pressure-retaining integrity, and deep weld-penetration capability across ASME pressure vessels, chemical reactors, and offshore load-bearing frames.',
        'Ladhani Metal Alloys stocks Stainless Steel Plates in SS 304 / 304L and SS 316 / 316L from 6 mm to 100 mm thickness, while specialized boiler, heat-resisting, and super-austenitic grades including SS 321, SS 310/310S, SS 347, SS 317L, SS 904L, 17-4 PH, SS 410, and SS 409M are arranged on customer order backed by originating Mill Test Certificates.',
      ],
    },
    relevantGradeSlugs: ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l', '17-4-ph', 'ss-410', 'ss-409'],
    gradesIntro:
      'Ladhani Metal Alloys stocks SS 304 / 304L and SS 316 / 316L in heavy hot-rolled plates (6–100 mm). Elevated-temperature, super-austenitic, precipitation-hardening, and utility plate grades shown below are arranged against confirmed project requirements.',
    advantages: [
      { id: 'corrosion', title: 'Pressure & Chemical Endurance', desc: 'Withstands sustained exposure to process chemicals, seawater spray, and elevated operating temperatures in heavy vessel walls.' },
      { id: 'strength', title: 'Heavy Structural Integrity', desc: 'Delivers dependable load capacity and impact toughness for base plates, reactor shells, and crane structural gussets.' },
      { id: 'formable', title: 'Rolling & Weld Fabrication', desc: 'Low-carbon L-grades (304L, 316L, 317L) permit heavy multi-pass welding and shell rolling without post-weld heat treatment.' },
      { id: 'hygienic', title: 'Scale-Free Pickled Surface', desc: 'Hot-rolled annealed and pickled (No. 1) surface condition removes mill scale cleanly prior to welding or ultrasonic inspection.' },
      { id: 'recyclability', title: 'Profile Cutting Compatibility', desc: 'Supports clean plasma, waterjet, laser, or abrasive saw blanking into flanges, rings, and tube sheets.' },
    ],
    specifications: [
      { attribute: 'Standards', details: 'ASTM A240 / ASME SA240 / EN 10088-2 / ASTM A693 (17-4 PH)' },
      { attribute: 'Thickness Range', details: '6.0 mm – 100.0 mm (Verified heavy plate range; custom thickness on enquiry)' },
      { attribute: 'Widths & Lengths', details: 'Contact our team for product specifications and profile blanking availability' },
      { attribute: 'Surface Condition', details: 'Hot Rolled, Annealed & Pickled (HRAP / No. 1 Matte Finish)' },
      { attribute: 'Edge & Cutting', details: 'Mill edge or plasma / waterjet / laser cut rectangular or circular blanks on enquiry' },
      { attribute: 'Tolerances', details: 'Per ASTM A480 / ASME SA480 flatness and thickness tolerances' },
      { attribute: 'Documentation', details: 'Originating Mill Test Certificates (MTC); ultrasonic & PMI testing arranged on request' },
    ],
    referenceSection: {
      eyebrow: 'FABRICATION & CUTTING',
      heading: 'Cutting and Fabrication Considerations',
      cards: [
        { title: 'Plasma & Waterjet Profile Cutting', desc: 'Plates above 12 mm are typically profile-cut via CNC plasma or cold waterjet systems. Waterjet preserves zero heat-affected zone (HAZ) for aerospace/pharma critical edges.' },
        { title: 'Edge Preparation & Weld Beveling', desc: 'Low-carbon L-grades (304L/316L) and stabilized 321/347 prevent carbide sensitization along heavy V-groove and X-groove multi-pass butt welds.' },
        { title: 'Shell Rolling & Flanging', desc: 'Solution-annealed No. 1 plates maintain uniform grain ductility for cold plate bending into cylindrical pressure vessel shells and dished heads.' },
      ],
    },
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l', '17-4-ph', 'ss-410', 'ss-409']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l', '17-4-ph', 'ss-410', 'ss-409']),
    calculator: { shapePreset: 'plate', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
    industries: [
      { title: 'Pressure Vessels & Boilers', desc: 'Vessel shells, dished ends, manway nozzles, and steam headers.', grades: 'SS 304/304L, SS 316/316L, SS 321, SS 347' },
      { title: 'Chemical Reactors', desc: 'Agitated mixing tanks, acid condensers, and solvent columns.', grades: 'SS 316L, SS 317L, SS 904L' },
      { title: 'Heat Exchangers', desc: 'Drilled tube sheets, baffles, and shell-side structural plates.', grades: 'SS 304L, SS 316L, SS 321' },
      { title: 'Flanges & Machined Blanks', desc: 'Plate-cut blind flanges, wear pads, and heavy structural gussets.', grades: 'SS 304, SS 316, SS 410, 17-4 PH' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'thickness', label: 'Thickness (mm)', placeholder: 'e.g. 12 mm / 25 mm' },
        { name: 'width', label: 'Width (mm)', placeholder: 'e.g. 1500 mm' },
        { name: 'length', label: 'Length (mm)', placeholder: 'e.g. 3000 mm' },
        { name: 'finish', label: 'Surface / Cutting Spec', placeholder: 'e.g. HRAP No.1 / Plasma Cut Blank' },
      ],
    },
    faqs: [
      { q: 'What thickness range is available in SS Plate?', a: 'Ladhani Metal Alloys stocks Hot-Rolled Stainless Steel Plates from 6 mm up to 100 mm thickness across core grades SS 304 and SS 316, with specialty grades and heavier slabs arranged on customer order.' },
      { q: 'What surface finish do hot-rolled SS plates come in?', a: 'Heavy stainless plates are typically supplied in Hot-Rolled, Annealed and Pickled (HRAP / No. 1) condition so all mill rolling oxide scale is chemically removed prior to machining or welding.' },
      { q: 'Can plates be cut into custom rectangular or circular blanks?', a: 'Yes. Custom rectangular sizes, strips, and circular plate blanks can be arranged via cutting partners—please share drawing dimensions and tolerances at enquiry.' },
      { q: 'Should I choose SS 304L or SS 316L for welded heavy tanks?', a: 'Low-carbon L-grades limit chromium carbide precipitation during heavy multi-pass welds. Choose 316L when chlorides, saline water, or aggressive chemical process fluids are present.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Sheet', desc: 'Cold-rolled gauges (0.5–6 mm)', to: '/products/stainless-steel/sheet' },
      { label: 'Stainless Steel Coil', desc: 'HR & CR continuous coils', to: '/products/stainless-steel/coil' },
      { label: 'Stainless Steel Circle', desc: 'Blanked & profile cut discs', to: '/products/stainless-steel/circle' },
      { label: 'Stainless Steel Flange', desc: 'Weld neck, slip-on & blind flanges', to: '/products/stainless-steel/flange' },
    ],
  },

  // ── C. SS COIL ─────────────────────────────────────────────────────────────
  coil: {
    slug: 'coil',
    title: 'Stainless Steel Coil',
    shortName: 'SS Coil',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Coil (HR & CR) — SS 304, SS 316 & Custom Widths',
    seoDescription:
      'Industrial HR & CR Stainless Steel Coils for continuous stamping, slitting, welded pipe forming, and press-shop lines with weight calculator and enquiry.',
    heroImage: '/images/mild-steel/ms-ss-coil.png',
    imagePosition: 'center right',
    heroDescription:
      'Explore stainless steel coil products in hot-rolled and cold-rolled conditions for manufacturing, slitting, processing and industrial applications.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Coil' },
    ],
    overview: {
      heading: 'What is Stainless Steel Coil?',
      paragraphs: [
        'Stainless steel coil is continuous flat-rolled strip wound onto a cylindrical core (eye) after hot rolling or subsequent cold reduction, enabling uninterrupted feed for cut-to-length lines, progressive press dies, slitting machines, and ERW pipe mills. Cold-rolled coils (CR) provide tighter thickness tolerance and refined 2B/BA finishes, whereas hot-rolled coils (HR / HRAP) supply heavier gauges for welded tube production and heavy stamped brackets.',
        'Sourced within Ladhani Metal Alloys’ Sheets & Coils division, stainless steel coils in core SS 304 / 304L and SS 316 / 316L (alongside 201, 202, 409, 430, and 441 on order) are supplied with clear edge-condition options (mill edge or slit edge) and originating Mill Test Certificates.',
      ],
    },
    relevantGradeSlugs: ['ss-201', 'ss-202', 'ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-430', 'ss-409', 'ss-441'],
    gradesIntro:
      'Supplied in SS 304 / 304L and SS 316 / 316L for industrial press shops and tube mills, with 200-series and ferritic coil grades (SS 201, 202, 409, 430, 441) arranged on customer order.',
    advantages: [
      { id: 'formable', title: 'Continuous Line Feed', desc: 'Minimizes coil changeover downtime on high-volume CNC punching, stamping, and welded pipe/tube mill lines.' },
      { id: 'corrosion', title: 'Consistent Coil Metallurgy', desc: 'Continuous annealing ensures uniform grain structure and chemical stability from outer wrap to inner core.' },
      { id: 'strength', title: 'Mill & Slit Edge Control', desc: 'Available in standard mill width or custom slit strip widths tailored to exact die and roll-form tooling.' },
      { id: 'hygienic', title: 'Choice of CR & HR Finishes', desc: 'Select 2B / BA / No. 4 cold-rolled finishes for consumer goods or pickled HR No. 1 for structural forming.' },
    ],
    specifications: [
      { attribute: 'Standards', details: 'ASTM A240 / ASTM A480 / EN 10088-2 / JIS G4305 (as applicable)' },
      { attribute: 'Grades', details: 'SS 304 / 304L, SS 316 / 316L; 201, 202, 409, 430, 441 & HR/CR/SS grades on order' },
      { attribute: 'Coil Widths', details: 'All standard industrial widths (custom slit widths: contact our team for specifications)' },
      { attribute: 'Thickness & Weight', details: 'Contact our team for product specifications on available gauge & coil weight' },
      { attribute: 'Coil ID / OD', details: 'Contact our team for specifications (standard mill ID 508 / 610 mm confirmed on order)' },
      { attribute: 'Edge Options', details: 'Mill Edge or Precision Slit Edge' },
      { attribute: 'Finishes', details: 'HR (Hot Rolled), CR 2B, BA, No. 4 (PVC masking optional)' },
    ],
    referenceSection: {
      eyebrow: 'COIL CONFIGURATIONS',
      heading: 'Cold-Rolled vs Hot-Rolled & Edge Options',
      cards: [
        { title: 'Mill Edge vs Slit Edge', desc: 'Mill-edge coils retain the slightly rounded hot/cold rolled border, while slit-edge coils are rotary-trimmed to tight width tolerances (±0.2–0.5 mm typ.) for automated press feeding.' },
        { title: 'Inner Diameter (Coil Eye) & OD Planning', desc: 'Confirm decoiler mandrel ID capacity and maximum coil OD / weight limit of your crane or uncoiler before ordering.' },
        { title: 'Cut-to-Length & Slitting', desc: 'Coils can be slit into narrow strips or levelled into flat sheets on confirmed customer order.' },
      ],
    },
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-201', 'ss-202', 'ss-304', 'ss-316', 'ss-321', 'ss-430', 'ss-409', 'ss-441']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-201', 'ss-202', 'ss-304', 'ss-316', 'ss-321', 'ss-430', 'ss-409', 'ss-441']),
    calculator: { shapePreset: 'coil', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
    industries: [
      { title: 'ERW Pipe & Tube Mills', desc: 'Slit narrow coils roll-formed and TIG/laser welded into round & square pipes.', grades: 'SS 304, SS 316, SS 201, SS 202' },
      { title: 'Sheet & Blank Stamping', desc: 'High-speed progressive die presses producing hinges, brackets, and clamps.', grades: 'SS 304, SS 430, SS 201' },
      { title: 'Appliance Manufacturing', desc: 'Continuous blanking for drums, panels, sink bowls, and trims.', grades: 'SS 304, SS 430, SS 441' },
      { title: 'Automotive Exhausts', desc: 'Roll-formed muffler shells, heat shields, and bellows strip.', grades: 'SS 409/409M, SS 441, SS 321' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'thickness', label: 'Thickness (mm)', placeholder: 'e.g. 0.8 mm / 2.0 mm' },
        { name: 'width', label: 'Coil / Strip Width (mm)', placeholder: 'e.g. 1250 mm or Slit Width' },
        { name: 'finish', label: 'Condition & Edge', placeholder: 'e.g. CR 2B / Slit Edge' },
        { name: 'size', label: 'Coil ID / Max Weight', placeholder: 'e.g. 508 mm ID, max 3 MT coil' },
      ],
    },
    faqs: [
      { q: 'What is the difference between mill-edge and slit-edge stainless coils?', a: 'A mill-edge coil carries the rolled edge produced directly at the steel mill, whereas a slit-edge coil has been precision-trimmed on rotary slitter knives to exact customer strip width with burr control.' },
      { q: 'How do I estimate stainless steel coil weight before ordering?', a: 'Use our Weight Calculator in Coil mode using Outer Diameter (OD), Inner Diameter (ID), Coil Width (mm), and grade density (e.g. 7.93 g/cm³ for SS 304).' },
      { q: 'Can you arrange narrow slit coils for clamps or pipe making?', a: 'Yes—specify exact strip width, gauge, grade, and ID/OD handling limits in your enquiry so we can confirm availability.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Sheet', desc: 'Cut & sheared cold-rolled sheets', to: '/products/stainless-steel/sheet' },
      { label: 'Stainless Steel Plate', desc: 'Hot-rolled plates (6–100 mm)', to: '/products/stainless-steel/plate' },
      { label: 'Stainless Steel Circle', desc: 'Precision blanked circles', to: '/products/stainless-steel/circle' },
      { label: 'Stainless Steel Tube & Fittings', desc: 'Welded & seamless tubes', to: '/products/stainless-steel/tube-fittings' },
    ],
  },

  // ── D. SS CIRCLE ───────────────────────────────────────────────────────────
  circle: {
    slug: 'circle',
    title: 'Stainless Steel Circle',
    shortName: 'SS Circle',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Circle — Blanked Discs, Cookware & Industrial Blanks',
    seoDescription:
      'Custom Stainless Steel Circles and circular discs arranged on customer order for deep drawing, cookware, filter housings, blind flanges, and vessel ends.',
    heroImage: '/images/stainless-steel/ss-circle.jpg',
    imagePosition: 'center right',
    heroDescription:
      'Explore stainless steel circular blanks and cut discs arranged for deep drawing, cookware forming, tank ends and engineering components.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Circle' },
    ],
    overview: {
      heading: 'What is Stainless Steel Circle?',
      paragraphs: [
        'Stainless steel circle refers to circular flat discs blanked, sheared, or profile-cut from cold-rolled sheets, coils, or hot-rolled plates. Supplied in solution-annealed condition with deep-drawing (DDQ/EDDQ) grain control where required, stainless circles prevent earing and tearing during hydraulic spinning, pressing, and hydroforming operations.',
        'Ladhani Metal Alloys arranges Stainless Steel Circles on customer order across standard industrial and cookware grades—primarily SS 304 / 304L, SS 316 / 316L, SS 201, SS 202, and ferritic SS 430—according to required outer diameter, thickness, surface finish, and edge condition.',
      ],
    },
    relevantGradeSlugs: ['ss-201', 'ss-202', 'ss-304', 'ss-316', 'ss-430', 'ss-441'],
    gradesIntro:
      'Arranged on customer order in SS 304 / 304L and SS 316 / 316L for chemical vessels and filters, as well as SS 201, 202, 430, and 441 for utensils and formed cookware.',
    advantages: [
      { id: 'formable', title: 'Ready for Deep Drawing & Spinning', desc: 'Uniform annealed grain size supports deep cylindrical forming, dished-head pressing, and flow spinning with lower scrap.' },
      { id: 'corrosion', title: 'Zero Edge Wastage', desc: 'Receiving pre-blanked circles eliminates trim-scrap handling and primary circle-shearing equipment on your shop floor.' },
      { id: 'hygienic', title: 'Clean Multi-Finish Options', desc: 'Available in 2B, BA mirror, No. 4, or pickled No. 1 finishes with optional surface protective film.' },
    ],
    specifications: [
      { attribute: 'Standards', details: 'ASTM A240 / EN 10088-2 (Flat blanked material standard reference)' },
      { attribute: 'Diameters & Thickness', details: 'Contact our team for product specifications (arranged strictly to drawing diameter & gauge)' },
      { attribute: 'Surface Finishes', details: '2B Cold Rolled, BA (Bright Annealed), HRAP No. 1 (confirm at enquiry)' },
      { attribute: 'Cutting / Blanking Method', details: 'Press blanked, circle sheared, CNC laser, or waterjet cut depending on thickness' },
      { attribute: 'Edge Condition', details: 'Deburred sheared / cut edge (verify edge tolerance at order)' },
      { attribute: 'Procurement Mode', details: 'Arranged on customer order with Mill Test Certificates' },
    ],
    referenceSection: {
      eyebrow: 'MANUFACTURING & TOLERANCES',
      heading: 'Fabrication & Dimensional Considerations',
      cards: [
        { title: 'Deep-Draw Blank Suitability', desc: 'Specify pressing/spinning depth at enquiry so soft solution-annealed chemistry (e.g. 304 DDQ) can be verified prior to blanking.' },
        { title: 'Burr-Free Edge Control', desc: 'De-burred circular edges protect die rings and prevent edge crack propagation during cold spinning.' },
        { title: 'Heavy Plate Discs', desc: 'Thicker circular blanks (>6 mm) for blind flanges or manhole covers are arranged via CNC plasma/waterjet plate cutting.' },
      ],
    },
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-201', 'ss-202', 'ss-304', 'ss-316', 'ss-430', 'ss-441']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-201', 'ss-202', 'ss-304', 'ss-316', 'ss-430', 'ss-441']),
    calculator: { shapePreset: 'circle', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
    industries: [
      { title: 'Cookware & Utensils', desc: 'Induction-base tri-ply bottoms, deep-drawn pots, and catering vessels.', grades: 'SS 304, SS 430, SS 201, SS 202' },
      { title: 'Process Tank Dished Ends', desc: 'Crown blanks for torispherical chemical and dairy vessel heads.', grades: 'SS 304/304L, SS 316/316L' },
      { title: 'Industrial Filters & Strainers', desc: 'Perforated discs, separator end-caps, and valve diaphragms.', grades: 'SS 316L, SS 304L' },
      { title: 'Flanges & Base Plates', desc: 'Solid circular blanks ready for turning into machined blind flanges.', grades: 'SS 304, SS 316' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'size', label: 'Circle Diameter (mm)', placeholder: 'e.g. 300 mm OD' },
        { name: 'thickness', label: 'Thickness (mm)', placeholder: 'e.g. 2.0 mm' },
        { name: 'finish', label: 'Surface Finish', placeholder: 'e.g. 2B / BA' },
      ],
    },
    faqs: [
      { q: 'Are stainless steel circles stocked in every diameter?', a: 'SS Circles are typically arranged on customer order to your exact outer diameter, thickness, finish, and grade—contact our Bilimora desk with dimensions for confirmation.' },
      { q: 'How do I calculate the weight of an SS circle blank?', a: 'Use our Weight Calculator with Circle shape selected: Weight = (π / 4) × Diameter² × Thickness × Density / 1,000,000.' },
      { q: 'Which grade is best for induction-compatible cookware circles?', a: 'Ferritic grades like SS 430 (and SS 441) are magnetic and work directly on induction coils, whereas austenitic SS 304 requires clad magnetic base bonding for induction heating.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Sheet', desc: 'Full cold-rolled sheets', to: '/products/stainless-steel/sheet' },
      { label: 'Stainless Steel Plate', desc: 'Heavy hot-rolled plates', to: '/products/stainless-steel/plate' },
      { label: 'Stainless Steel Coil', desc: 'Feedstock HR & CR coils', to: '/products/stainless-steel/coil' },
      { label: 'Stainless Steel Ring', desc: 'Hollow circular rings', to: '/products/stainless-steel/ring' },
    ],
  },

  // ── E. SS FLAT ─────────────────────────────────────────────────────────────
  flat: {
    slug: 'flat',
    title: 'Stainless Steel Flat Bar',
    shortName: 'SS Flat',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Flat Bar — SS 304, SS 316 Cut-to-Size Flats',
    seoDescription:
      'Industrial Stainless Steel Flat Bars in SS 304 & SS 316 supplied cut to size across structural supports, brackets, chemical frames, and marine hardware.',
    heroImage: '/images/stainless-steel/ss-flat-bar.png',
    imagePosition: 'center right',
    heroDescription:
      'Explore stainless steel flat bars cut to required lengths for fabrication frames, brackets, supports and corrosion-resistant structural assemblies.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Flat' },
    ],
    overview: {
      heading: 'What is Stainless Steel Flat Bar?',
      paragraphs: [
        'Stainless steel flat bar is a solid rectangular cross-section bar supplied either as true-rolled/drawn bar stock (ASTM A276 / A484) with crisp square corners or as slit-and-sheared flat bar cut from plate/coil (ASTM A240) with conditioned edges. Flat bars distribute loads smoothly along bracket spans, flange stiffeners, base runners, and sanitary conveyor frames without hollow cavities where washdown moisture could collect.',
        'Ladhani Metal Alloys supplies Stainless Steel Flat Bars in SS 304 and SS 316 across standard widths and thicknesses with cut-to-size length capability, alongside specialty grades (SS 321, 310S, 17-4 PH, 410, 430) arranged on customer order.',
      ],
    },
    relevantGradeSlugs: ['ss-202', 'ss-304', 'ss-316', 'ss-321', 'ss-310', '17-4-ph', 'ss-410', 'ss-430'],
    gradesIntro:
      'Core stock maintained in SS 304 / 304L and SS 316 / 316L flat bars; specialty austenitic, ferritic, martensitic, and PH grades arranged on custom order.',
    advantages: [
      { id: 'strength', title: 'Clean Rectangular Section', desc: 'Eliminates interior weld seams and crevices for sanitary framing, machine slides, and heavy flange stiffeners.' },
      { id: 'formable', title: 'Easy Punching, Welding & Bending', desc: 'Machines, drills, and welds cleanly into custom cleats, architectural mullions, and pipe support hangers.' },
      { id: 'corrosion', title: 'Long-Term Rust Elimination', desc: 'Replaces painted MS flats in food, chemical, and coastal plants where flaking paint causes recurring maintenance.' },
    ],
    specifications: [
      { attribute: 'Standards', details: 'ASTM A276 / A484 (Rolled & Drawn Bar) / ASTM A240 (Plate-cut Flats)' },
      { attribute: 'Widths & Thicknesses', details: 'All standard widths & thicknesses; custom cut-to-size lengths available' },
      { attribute: 'Lengths', details: 'Standard mill lengths or custom cut lengths via band-saw/shearing on enquiry' },
      { attribute: 'Surface Conditions', details: 'Hot-Rolled Annealed & Pickled (HRAP), Cold-Drawn Bright, or Polished on enquiry' },
      { attribute: 'Dimensional Tolerances', details: 'Per ASTM A484 / EN 10058 rolled bar tolerances or sheared flat edge specs' },
      { attribute: 'Documentation', details: 'Originating Mill Test Certificates (MTC) supplied with consignments' },
    ],
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-202', 'ss-304', 'ss-316', 'ss-321', 'ss-310', '17-4-ph', 'ss-410', 'ss-430']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-202', 'ss-304', 'ss-316', 'ss-321', 'ss-310', '17-4-ph', 'ss-410', 'ss-430']),
    calculator: { shapePreset: 'flat-bar', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
    industries: [
      { title: 'Structural Supports & Cleats', desc: 'Tank saddles, pipe anchor shoes, and seismic bracing.', grades: 'SS 304, SS 316' },
      { title: 'Food & Pharma Framing', desc: 'Cleanroom conveyor rails and hygienic support runners.', grades: 'SS 304L, SS 316L' },
      { title: 'Marine & Coastal Hardware', desc: 'Dock cleats, ladder stringers, and deck hatch straps.', grades: 'SS 316 / 316L' },
      { title: 'Architectural Gratings', desc: 'Load bars for trench drains, grilles, and staircase stringers.', grades: 'SS 304, SS 202, SS 316' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'size', label: 'Width × Thickness (mm)', placeholder: 'e.g. 50 × 6 mm' },
        { name: 'length', label: 'Length (mm / m)', placeholder: 'e.g. 3000 mm or Cut Length' },
        { name: 'finish', label: 'Bar Process / Finish', placeholder: 'e.g. HRAP / Drawn Bright / Cut' },
      ],
    },
    faqs: [
      { q: 'What is the difference between rolled flat bar and plate-sheared flat?', a: 'True hot-rolled or cold-drawn flat bar (ASTM A276) is rolled cleanly on all four sides to tighter width/edge geometry, whereas sheared flat is slit or cut cleanly from stainless plate/coil (ASTM A240)—both share identical grade chemistry and corrosion resistance.' },
      { q: 'Can I request specific cut-to-size flat bar lengths?', a: 'Yes, custom cut lengths are supplied to match your fabrication layout and minimize off-cut scrap.' },
      { q: 'How do I calculate SS Flat Bar weight?', a: 'Use our Weight Calculator in Flat Bar mode: Weight (kg) = Width × Thickness × Length × Density / 1,000,000.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Angle', desc: 'Equal & unequal L-sections', to: '/products/stainless-steel/angle' },
      { label: 'Stainless Steel Channel', desc: 'Structural C / U profiles', to: '/products/stainless-steel/channel' },
      { label: 'Stainless Steel Round Bar', desc: 'Solid machined & polished shafts', to: '/products/stainless-steel/round-bar' },
      { label: 'Stainless Steel Plate', desc: 'Heavy plates up to 100 mm', to: '/products/stainless-steel/plate' },
    ],
  },

  // ── F. SS ROUND BAR ────────────────────────────────────────────────────────
  'round-bar': {
    slug: 'round-bar',
    title: 'Stainless Steel Round Bar',
    shortName: 'SS Round Bar',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Round Bar — SS 304, SS 316, Polished & Custom Cut Rods',
    seoDescription:
      'Solid Stainless Steel Round Bars in SS 304, SS 316, 17-4 PH & EN/ASTM grades with polished surface, band-saw custom lengths, weight-per-metre table, and calculator.',
    heroImage: '/images/stainless-steel/ss-round-bar.png',
    imagePosition: 'center right',
    heroDescription:
      'Explore stainless steel round bars in standard and heavy diameters with precision length cutting for CNC machining, shafts and engineering applications.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Round Bar' },
    ],
    overview: {
      heading: 'What is Stainless Steel Round Bar?',
      paragraphs: [
        'Stainless steel round bar (also termed solid round rod or shafting bar) is a cylindrical solid bar rolled, forged, cold-drawn, peeled, or centerless-ground under ASTM A276 / A479 / A564 specifications. Round bars provide isotropic torsional and bending strength for turned fasteners, valve stems, pump shafts, CNC precision components, and high-load structural pins.',
        'Ladhani Metal Alloys stocks Stainless Steel Round Bars in core grades SS 304 / 304L and SS 316 / 316L across standard and heavy diameters in Polished Finish, backed by in-house precision band-saw cutting to exact billet or shaft lengths. High-strength and high-temperature bars including SS 321, SS 310S, SS 347, 17-4 PH (Type 630), SS 410, and SS 430 are arranged on customer order.',
      ],
    },
    relevantGradeSlugs: ['ss-202', 'ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l', '17-4-ph', 'ss-410', 'ss-430'],
    gradesIntro:
      'Regularly stocked in SS 304 / 304L and SS 316 / 316L round bars with precision band-saw cutting; precipitation-hardening 17-4 PH, martensitic SS 410, and heat-resisting grades arranged on order.',
    advantages: [
      { id: 'strength', title: 'True Roundness & Straightness', desc: 'Clean bright-drawn, peeled, or centerless-ground diameters minimize CNC chuck runout and turning allowance.' },
      { id: 'formable', title: 'In-House Band-Saw Cutting', desc: 'Precision cut-to-length billets supplied directly to your shaft or machining batch length to eliminate waste.' },
      { id: 'corrosion', title: 'Thread & Corrosion Durability', desc: 'Resists seizing, atmospheric rust, and fluid attack in pump glands, valve stems, and offshore couplings.' },
    ],
    specifications: [
      { attribute: 'Standards', details: 'ASTM A276 / ASTM A479 (Pressure Vessel) / ASTM A564 (17-4 PH) / ASTM A484' },
      { attribute: 'Diameters', details: 'All standard diameters (specify exact metric mm or imperial inch OD on enquiry)' },
      { attribute: 'Lengths', details: 'Standard mill lengths or custom band-saw cut lengths at our Bilimora warehouse' },
      { attribute: 'Surface Conditions', details: 'Polished Finish stocked; Black (Hot-Rolled), Bright Cold-Drawn, Peeled & Turned available on enquiry' },
      { attribute: 'Tolerance', details: 'Per ASTM A484 / ISO h9, h11, k12 shafting tolerances (verify target tolerance at order)' },
      { attribute: 'Documentation', details: 'Mill Test Certificates (MTC) supplied; UT & PMI inspection arranged on request' },
    ],
    referenceSection: {
      eyebrow: 'THEORETICAL WEIGHT PER METRE REFERENCE',
      heading: 'Theoretical SS 304 Round Bar Weight per Metre (ρ = 7.93 g/cm³)',
      note: 'Calculated theoretically using (π / 4) × D² × 1000 × 7.93 / 1,000,000. Multiply by 1.0063 for SS 316 (7.98 g/cm³) or use our Metal Weight Calculator below.',
      tableHeaders: ['Diameter (mm)', 'Cross-Section Area (mm²)', 'Theoretical Weight (kg/m)', 'Theoretical 6m Bar Weight (kg)'],
      tableRows: [
        ['10 mm', '78.54 mm²', '0.623 kg/m', '3.737 kg'],
        ['12 mm', '113.10 mm²', '0.897 kg/m', '5.381 kg'],
        ['16 mm', '201.06 mm²', '1.594 kg/m', '9.566 kg'],
        ['20 mm', '314.16 mm²', '2.491 kg/m', '14.948 kg'],
        ['25 mm', '490.87 mm²', '3.893 kg/m', '23.356 kg'],
        ['32 mm', '804.25 mm²', '6.378 kg/m', '38.266 kg'],
        ['40 mm', '1256.64 mm²', '9.965 kg/m', '59.791 kg'],
        ['50 mm', '1963.50 mm²', '15.571 kg/m', '93.423 kg'],
        ['63 mm', '3117.25 mm²', '24.720 kg/m', '148.319 kg'],
        ['75 mm', '4417.86 mm²', '35.034 kg/m', '210.202 kg'],
        ['100 mm', '7853.98 mm²', '62.282 kg/m', '373.692 kg'],
      ],
    },
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l', '17-4-ph', 'ss-410', 'ss-430']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l', '17-4-ph', 'ss-410', 'ss-430']),
    calculator: { shapePreset: 'round-bar', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
    industries: [
      { title: 'Pump & Valve OEMs', desc: 'Centrifugal pump shafts, valve stems, wear pins, and forged stems.', grades: 'SS 316, 17-4 PH, SS 410, SS 304' },
      { title: 'CNC & Precision Turning', desc: 'Studs, threaded nipples, precision bushings, and medical pins.', grades: 'SS 304, SS 316L, SS 410' },
      { title: 'Pharmaceutical & Food', desc: 'Agitator mixer shafts, scraper spindles, and conveyor rollers.', grades: 'SS 316L, SS 304L' },
      { title: 'Marine & Fasteners', desc: 'Propeller shafting, shackles, turnbuckles, and anchor bolts.', grades: 'SS 316, 17-4 PH' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'size', label: 'Diameter (mm / inch)', placeholder: 'e.g. 25 mm or 50 mm Dia' },
        { name: 'length', label: 'Cut Length / Bar Length', placeholder: 'e.g. 1000 mm cut pcs / 6m full' },
        { name: 'finish', label: 'Surface Condition', placeholder: 'e.g. Bright / Polished / Peeled / Black' },
      ],
    },
    faqs: [
      { q: 'Can you supply Stainless Steel Round Bars cut to exact billet length?', a: 'Yes. Solid stainless bars can be cut to required customer piece lengths on our in-house band-saw cutting machines at Bilimora.' },
      { q: 'What is the difference between Bright Drawn, Peeled, and Black round bar?', a: 'Black bars retain the hot-rolled or forged mill surface (usually larger diameters for heavy machining); Peeled & Turned bars have mill decarburization and surface defects machined off cleanly; Cold-Drawn / Bright Ground polished bars provide tight h9/h11 diameter tolerance and smooth finish ready for CNC collets.' },
      { q: 'When should I choose 17-4 PH or SS 410 over SS 316 round bar?', a: 'SS 316 excels in chemical and chloride corrosion resistance, whereas martensitic SS 410 and precipitation-hardening 17-4 PH provide substantially higher tensile strength and hardness for high-torque pump shafts, valve trim, and wear-critical stems.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Flat', desc: 'Cut-to-size flat bars', to: '/products/stainless-steel/flat' },
      { label: 'Stainless Steel Ring', desc: 'Forged & machined rings', to: '/products/stainless-steel/ring' },
      { label: 'Stainless Steel Pipe & Fittings', desc: 'Pipes & Class 150–3000 fittings', to: '/products/stainless-steel/pipe-fittings' },
      { label: 'Stainless Steel Flange', desc: 'Machined industrial flanges', to: '/products/stainless-steel/flange' },
    ],
  },

  // ── G. SS ANGLE ────────────────────────────────────────────────────────────
  angle: {
    slug: 'angle',
    title: 'Stainless Steel Angle',
    shortName: 'SS Angle',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Angle (Equal & Unequal L-Sections) — ASTM A276',
    seoDescription:
      'Corrosion-resistant Equal and Unequal Stainless Steel Angles arranged for structural skids, tank platforms, pharmaceutical racks, and marine trusses.',
    heroImage: '/images/stainless-steel/ss-angle.jpg',
    imagePosition: 'center right',
    heroDescription:
      'Explore equal and unequal stainless steel angle sections for industrial structural frames, pipe racks, supports and fabrication assemblies.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Angle' },
    ],
    overview: {
      heading: 'What is Stainless Steel Angle?',
      paragraphs: [
        'Stainless steel angle is an L-shaped structural profile manufactured either by hot rolling followed by annealing and pickling (HRAP) with a radiused inner root fillet, or by cold-forming stainless strip/plate on press brakes. Equal angles share identical leg widths (A × A × t), while unequal angles feature asymmetric legs (A × B × t) engineered to resist directional bending loads or anchor cleanly to equipment bases.',
        'Ladhani Metal Alloys arranges Equal and Unequal Stainless Steel Angles primarily in SS 304 / 304L and SS 316 / 316L on customer project order, supporting chemical plant pipe racks, food processing frames, cleanroom mezzanine bracing, and coastal structural assemblies.',
      ],
    },
    relevantGradeSlugs: ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-202'],
    gradesIntro:
      'Primarily arranged on customer order in SS 304 / 304L and SS 316 / 316L structural bars; specialty or 200-series profiles enquired against mill availability.',
    advantages: [
      { id: 'strength', title: 'High Bending Rigidity', desc: '90-degree orthogonal flanges resist buckling cleanly across equipment skids, stair treads, and rack columns.' },
      { id: 'corrosion', title: 'Maintenance-Free Structural Life', desc: 'Eliminates periodic sandblasting and epoxy recoating required by galvanized or painted structural angles in corrosive plants.' },
      { id: 'formable', title: 'Clean Gusset & Frame Welding', desc: 'Flat exterior faces simplify bolting, slot machining, and TIG/MIG frame assembly.' },
    ],
    specifications: [
      { attribute: 'Standards', details: 'ASTM A276 / ASTM A484 / EN 10056 (Standard reference for structural L-angles)' },
      { attribute: 'Configurations', details: 'Equal Leg Angles & Unequal Leg Angles (Hot Rolled Annealed Pickled or Laser-Fused / Formed)' },
      { attribute: 'Leg Sizes, Thickness & Length', details: 'Contact our team for product specifications (standard 6m lengths or custom cut lengths on enquiry)' },
      { attribute: 'Tolerances', details: 'Per ASTM A484 / EN 10056 leg length, out-of-squareness, and straightness specs' },
      { attribute: 'Documentation', details: 'Mill Test Certificates (MTC) supplied with confirmed consignments' },
    ],
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-202']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-202']),
    calculator: { shapePreset: 'angle', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
    industries: [
      { title: 'Chemical Plant Pipe Racks', desc: 'Corrosive fume hood supports and modular process skids.', grades: 'SS 304L, SS 316L' },
      { title: 'Food & Dairy Frames', desc: 'Sanitary washdown platform framing and conveyor stanchions.', grades: 'SS 304, SS 316' },
      { title: 'Marine Walkways & Piers', desc: 'Saltwater-resistant catwalks and coastal utility trusses.', grades: 'SS 316 / 316L' },
      { title: 'Architectural Curtain Walls', desc: 'Sub-frame brackets, coping clips, and expansion frames.', grades: 'SS 304, SS 316' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'size', label: 'Leg A × Leg B × Thickness (mm)', placeholder: 'e.g. 50 × 50 × 5 mm' },
        { name: 'length', label: 'Length (mm / m)', placeholder: 'e.g. 6000 mm' },
        { name: 'finish', label: 'Manufacturing Type', placeholder: 'e.g. Hot Rolled Pickled / Formed' },
      ],
    },
    faqs: [
      { q: 'What is the difference between hot-rolled and bent/formed SS angles?', a: 'Hot-rolled angles (ASTM A276) feature crisp squared outer corners with a load-bearing inner fillet radius and thick corner strength, whereas press-brake formed angles have a bent outer corner radius produced from stainless sheet or plate.' },
      { q: 'How does the Metal Weight Calculator compute Angle weight?', a: 'Using the exact L-section cross-section Area = t × (Leg A + Leg B − t) (subtracting corner overlap cleanly), multiplied by length and grade density. Optional manufacturer kg/m override is also included for rolled fillets.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Channel', desc: 'Structural C & U channels', to: '/products/stainless-steel/channel' },
      { label: 'Stainless Steel Flat', desc: 'Rectangular flat bars', to: '/products/stainless-steel/flat' },
      { label: 'Stainless Steel Plate', desc: 'Base & gusset plates (6–100 mm)', to: '/products/stainless-steel/plate' },
      { label: 'Stainless Steel Pipe & Fittings', desc: 'Structural & fluid pipes', to: '/products/stainless-steel/pipe-fittings' },
    ],
  },

  // ── H. SS CHANNEL ──────────────────────────────────────────────────────────
  channel: {
    slug: 'channel',
    title: 'Stainless Steel Channel',
    shortName: 'SS Channel',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Channel (C-Channel / U-Channel) — ASTM A276',
    seoDescription:
      'Industrial Stainless Steel Channels (C-channel and U-channel profiles) arranged for chemical skids, tank supports, cleanroom tracks, and structural assemblies.',
    heroImage: '/images/stainless-steel/ss-channel.jpg',
    imagePosition: 'center right',
    heroDescription:
      'Explore stainless steel U-channel and C-channel sections for machinery skids, beam supports and corrosion-resistant industrial structures.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Channel' },
    ],
    overview: {
      heading: 'What is Stainless Steel Channel?',
      paragraphs: [
        'Stainless steel channel is a three-sided U- or C-shaped open structural section comprising a vertical web joined to two horizontal top and bottom flanges. Manufactured by hot rolling (including tapered-flange UPN / parallel-flange PFC profiles), laser welding, or cold press-brake bending from stainless plate, channels excel at carrying distributed beam loads, mounting heavy machinery rails, and stiffening flat tank walls.',
        'Ladhani Metal Alloys arranges Stainless Steel Channels on customer order primarily in SS 304 / 304L and SS 316 / 316L, supporting EPC contractors, pharmaceutical skid builders, food equipment OEMs, and chemical processing plants.',
      ],
    },
    relevantGradeSlugs: ['ss-304', 'ss-316', 'ss-321', 'ss-310'],
    gradesIntro:
      'Arranged on customer order primarily in SS 304 / 304L and SS 316 / 316L structural grades.',
    advantages: [
      { id: 'strength', title: 'Structural Beam Stiffness', desc: 'High second moment of area along the major axis resists deflection on skid frames and heavy conveyor tracks.' },
      { id: 'corrosion', title: 'Hygienic & Washdown Safe', desc: 'Open C/U geometry drains cleanly without trapped moisture pockets when installed vertically or inverted.' },
      { id: 'formable', title: 'Hot-Rolled or Formed Options', desc: 'Selectable between heavy hot-rolled sections and precision-formed uniform-wall U-channels.' },
    ],
    specifications: [
      { attribute: 'Standards', details: 'ASTM A276 / ASTM A484 / EN 10279 / DIN 1026 (UPN ref.)' },
      { attribute: 'Channel Profiles', details: 'U-Channel / Parallel-Flange C-Channel / Press-Brake Formed Channel' },
      { attribute: 'Web, Flange, Thickness & Length', details: 'Contact our team for product specifications on available section heights & lengths' },
      { attribute: 'Tolerances', details: 'Per ASTM A484 or EN 10279 structural straightness & dimensional tolerances' },
      { attribute: 'Documentation', details: 'Mill Test Certificates (MTC) provided on confirmed orders' },
    ],
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310']),
    calculator: { shapePreset: 'channel', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
    industries: [
      { title: 'Process Skids & Frames', desc: 'Modular pump-skid base rails and compressor sub-frames.', grades: 'SS 304L, SS 316L' },
      { title: 'Food & Pharma Machinery', desc: 'Washdown overhead hoist beams and conveyor beds.', grades: 'SS 304, SS 316' },
      { title: 'Effluent & Water Plants', desc: 'Clarifier bridges, weir guides, and submerged sluice frames.', grades: 'SS 316 / 316L' },
      { title: 'Architecture & Glazing', desc: 'Frameless glass balustrade shoe channels and curtain mullions.', grades: 'SS 304, SS 316' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'size', label: 'Height × Flange × Web/Flange Thickness (mm)', placeholder: 'e.g. 100 × 50 × 5/7.5 mm' },
        { name: 'length', label: 'Length (mm / m)', placeholder: 'e.g. 6000 mm' },
        { name: 'finish', label: 'Channel Profile Type', placeholder: 'e.g. Hot Rolled UPN / C-Channel / Formed' },
      ],
    },
    faqs: [
      { q: 'Can you supply both hot-rolled tapered channels and cold-formed U-channels?', a: 'Both configurations can be arranged on customer order depending on section height and flange wall thickness—share your structural drawing or IS/DIN/ASTM designation at enquiry.' },
      { q: 'How does the calculator handle distinct web and flange thickness on channels?', a: 'Our Metal Weight Calculator separates Overall Height (H), Flange Width (B), Web Thickness (tw), and Flange Thickness (tf), subtracting overlapping corner areas cleanly and allowing direct kg/m mill rate input.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Angle', desc: 'Equal & unequal L-angles', to: '/products/stainless-steel/angle' },
      { label: 'Stainless Steel Flat', desc: 'Solid flat bars & stiffeners', to: '/products/stainless-steel/flat' },
      { label: 'Stainless Steel Plate', desc: 'Structural base plates (6–100 mm)', to: '/products/stainless-steel/plate' },
      { label: 'Stainless Steel Round Bar', desc: 'Tie rods & structural pins', to: '/products/stainless-steel/round-bar' },
    ],
  },

  // ── I. SS PIPE & FITTINGS ──────────────────────────────────────────────────
  'pipe-fittings': {
    slug: 'pipe-fittings',
    title: 'Stainless Steel Pipe & Fittings',
    shortName: 'SS Pipe & Fittings',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Pipe & Fittings — Seamless / ERW, Schedule & Class 150–3000',
    seoDescription:
      'Industrial Stainless Steel Seamless & Welded Pipes paired with Buttweld & Forged Fittings (Elbows, Tees, Reducers, Nipples, Class 150–3000) in SS 304 & SS 316.',
    heroImage: '/images/stainless-steel/ss-fitings.png',
    imagePosition: 'center right',
    heroDescription:
      'Explore seamless and welded stainless steel pipes paired with Class 150–3000 elbows, tees, reducers and couplings for industrial fluid conveyance.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Pipe & Fittings' },
    ],
    overview: {
      heading: 'What are Stainless Steel Pipes & Fittings?',
      paragraphs: [
        'Stainless steel pipes are standardized fluid-conveyance conduits specified by Nominal Pipe Size (NPS) and Schedule wall thickness (ASME B36.19M / B36.10M) rather than exact tube OD/gauge. Seamless pipes (ASTM A312 TP) are pierced cleanly without longitudinal weld seams for high-pressure or critical corrosive duties, while welded/ERW/EFW pipes (ASTM A312 / A358) offer economical uniformity across structural, utility, and low-to-medium pressure process headers.',
        'Ladhani Metal Alloys supplies Stainless Steel Pipes (round, square, and rectangular) paired with Class 150–3000 Pipe Fittings—including 45°/90° elbows, equal/reducing tees, concentric/eccentric reducers, unions, couplings, and barrel nipples—in core stock grades SS 304 and SS 316, with specialty grades arranged on project order.',
      ],
    },
    relevantGradeSlugs: ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l', 'ss-201', 'ss-202'],
    gradesIntro:
      'Stocked in SS 304 / 304L and SS 316 / 316L across round, square & rectangular pipes and Class 150–3000 fittings; high-temp & super-austenitic grades arranged on project order.',
    advantages: [
      { id: 'corrosion', title: 'End-to-End Fluid Integrity', desc: 'Matching metallurgy across pipe runs and forged/buttweld fittings prevents galvanic corrosion at joints.' },
      { id: 'strength', title: 'Pressure Class 150 – 3000 Coverage', desc: 'Supports low-pressure utility transfer through high-pressure steam, hydraulic, and chemical process manifolds.' },
      { id: 'hygienic', title: 'Clean Internal Flow Paths', desc: 'Resists internal scaling and contamination across dairy, potable water, pharmaceutical, and solvent lines.' },
    ],
    specifications: [
      { attribute: 'Pipe Standards', details: 'ASTM A312 (Seamless & Welded Austenitic Pipe) / ASTM A358 (EFW Large Dia) / ASME B36.19M' },
      { attribute: 'Fitting Standards', details: 'ASTM A403 WP (Buttweld) / ASTM A182 (Forged) / ASME B16.9 & B16.11' },
      { attribute: 'Pipe Profiles', details: 'Round, Square & Rectangular pipes (All standard sizes; seamless & welded)' },
      { attribute: 'Schedules & Classes', details: 'Fittings confirmed Class 150 – 3000; Pipe schedules (10S, 40S, 80S): Contact us for exact specifications' },
      { attribute: 'End Connections', details: 'Plain End (PE), Bevelled End (BE), NPT/BSP Threaded, Socket Weld (SW), Buttweld (BW)' },
      { attribute: 'Fittings Types', details: 'Elbows (90°/45°), Equal & Reducing Tees, Reducers, Couplings, Caps, Unions, Nipples' },
      { attribute: 'Documentation', details: 'Originating Mill Test Certificates (MTC) supplied with consignments' },
    ],
    referenceSection: {
      eyebrow: 'STANDARD ASME B36.19M REFERENCE',
      heading: 'Nominal Pipe Size (NPS), Outside Diameter & Schedule Reference',
      note: 'General ASME B36.19M dimensional standard reference for stainless pipes (verify current Ladhani stock sizes & schedules at enquiry). Note: Tube is measured strictly by exact OD/wall and is featured separately on SS Tube & Fittings.',
      tableHeaders: ['NPS', 'Outside Dia (mm)', 'SCH 10S Wall (mm)', 'SCH 40S Wall (mm)', 'SCH 80S Wall (mm)'],
      tableRows: [
        ['1/2" (DN 15)', '21.3 mm', '2.11 mm', '2.77 mm', '3.73 mm'],
        ['3/4" (DN 20)', '26.7 mm', '2.11 mm', '2.87 mm', '3.91 mm'],
        ['1" (DN 25)', '33.4 mm', '2.77 mm', '3.38 mm', '4.55 mm'],
        ['1-1/2" (DN 40)', '48.3 mm', '2.77 mm', '3.68 mm', '5.08 mm'],
        ['2" (DN 50)', '60.3 mm', '2.77 mm', '3.91 mm', '5.54 mm'],
        ['3" (DN 80)', '88.9 mm', '3.05 mm', '5.49 mm', '7.62 mm'],
        ['4" (DN 100)', '114.3 mm', '3.05 mm', '6.02 mm', '8.56 mm'],
        ['6" (DN 150)', '168.3 mm', '3.40 mm', '7.11 mm', '10.97 mm'],
      ],
    },
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l']),
    calculator: { shapePreset: 'round-pipe', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
    industries: [
      { title: 'Process & Chemical Lines', desc: 'Solvent headers, transfer pumps, and corrosive manifolds.', grades: 'SS 316/316L, SS 304L, SS 317L' },
      { title: 'Oil & Gas Facilities', desc: 'Instrument utility headers, vent lines, and Class 3000 forged fittings.', grades: 'SS 316L, SS 321, SS 347' },
      { title: 'Dairy & Beverage Plants', desc: 'CIP process headers, steam condensate lines, and valve manifolds.', grades: 'SS 304, SS 316L' },
      { title: 'Fire, Plumbing & Structural', desc: 'Architectural square/rect hollow pipes and potable risers.', grades: 'SS 304, SS 316, SS 202' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'size', label: 'NPS Size / OD (e.g. 2" NB)', placeholder: 'e.g. 2" NB or 60.3 mm' },
        { name: 'thickness', label: 'Schedule / Pressure Class', placeholder: 'e.g. Sch 40S / Class 150 / Class 3000' },
        { name: 'finish', label: 'Type (Pipe / Elbows / Tees / End)', placeholder: 'e.g. Seamless Pipe / 90° Elbow / Bevel' },
      ],
    },
    faqs: [
      { q: 'What is the difference between Stainless Steel Pipe and Tube?', a: 'Pipe is sized for fluid conveyance using Nominal Pipe Size (NPS) and Schedule thickness (e.g. 2" NPS = 60.3 mm OD regardless of schedule), whereas Tube is measured directly by true Outside Diameter (OD) and exact wall thickness (mm or BWG) for heat exchangers, instrumentation, and structural/dairy lines.' },
      { q: 'Which fitting pressure classes do you supply?', a: 'Ladhani Metal Alloys supplies Stainless Steel Pipe Fittings and Flanges across Class 150 through Class 3000 in SS 304 and SS 316—specify end connection (Buttweld, Threaded, or Socket Weld) on enquiry.' },
      { q: 'Do you carry square and rectangular SS pipes?', a: 'Yes, SS Round, Square, and Rectangular pipes are carried alongside round process pipes.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Tube & Fittings', desc: 'Precision OD & sanitary tubes', to: '/products/stainless-steel/tube-fittings' },
      { label: 'Stainless Steel Flange', desc: 'Weld neck, slip-on & blind flanges', to: '/products/stainless-steel/flange' },
      { label: 'SS Steam Trap', desc: 'Condensate traps for steam headers', to: '/products/stainless-steel/steam-trap' },
      { label: 'Welding Consumables', desc: 'Matching TIG & SMAW filler grades', to: '/products/stainless-steel/welding-consumables' },
    ],
  },

  // ── J. SS TUBE & FITTINGS ──────────────────────────────────────────────────
  'tube-fittings': {
    slug: 'tube-fittings',
    title: 'Stainless Steel Tube & Fittings',
    shortName: 'SS Tube & Fittings',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Tube & Fittings — Seamless, Sanitary, Heat Exchanger & Box',
    seoDescription:
      'Precision Outside-Diameter Stainless Steel Tubes (Round, Square & Rectangular) and compression/sanitary tube fittings for pharma, dairy, heat exchangers, and instrumentation.',
    heroImage: '/images/stainless-steel/ss-pipe.png',
    imagePosition: 'center right',
    heroDescription:
      'Explore precision Outside-Diameter stainless steel tubes and tube fittings for heat exchangers, instrumentation, dairy and clean process lines.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Tube & Fittings' },
    ],
    overview: {
      heading: 'What are Stainless Steel Tubes & Fittings?',
      paragraphs: [
        'Stainless steel tubing differs fundamentally from nominal pipe size (NPS) piping: tubes are manufactured and ordered strictly by exact Outside Diameter (OD) and exact wall thickness (in mm or BWG gauge) with tighter ovality, concentricity, and bore smoothness tolerances. Under ASTM A213 (seamless heat-exchanger/boiler tubes), ASTM A249 (welded condenser tubes), ASTM A269 (general instrumentation tubing), ASTM A270 (sanitary dairy/pharma tubing), and ASTM A554 (ornamental/mechanical tubing), tubing delivers reliable thermal transfer, double-ferrule compression sealing, and crevice-free hygiene.',
        'Ladhani Metal Alloys supplies SS 304 / 304L and SS 316 / 316L round, square, and rectangular tubes alongside matching compression and hygienic tube fittings, with high-temperature and specialty alloy tubing arranged on customer order.',
      ],
    },
    relevantGradeSlugs: ['ss-304', 'ss-316', 'ss-321', 'ss-347', 'ss-317l', 'ss-904l', 'ss-201', 'ss-202', 'ss-409', 'ss-441'],
    gradesIntro:
      'Core stock in SS 304 / 304L and SS 316 / 316L tubing; stabilized boiler/exchanger tubing (321, 347), super-austenitic (317L, 904L), and architectural/utility tubing arranged on order.',
    advantages: [
      { id: 'hygienic', title: 'Exact OD & Concentricity Tolerances', desc: 'Precision OD sizing ensures leak-free sealing inside double-ferrule compression fittings and expanded tube sheets.' },
      { id: 'formable', title: 'Smooth Bore & Sanitary Finishes', desc: 'Available in bright annealed (BA), pickled, and sanitary polished finishes for clean-in-place (CIP) product lines.' },
      { id: 'strength', title: 'Thin-Wall Thermal Transfer Efficiency', desc: 'Controlled BWG/mm walls maximize thermal conductivity in condensers, pasteurizers, and shell-and-tube bundles.' },
    ],
    specifications: [
      { attribute: 'Tube Standards', details: 'ASTM A269 (General/Instr.), ASTM A213 / A249 (Heat Exchanger), ASTM A270 (Sanitary), ASTM A554 (Structural/Ornamental)' },
      { attribute: 'Tube Profiles', details: 'Round Tubes (Precision/Sanitary/Heat Exchanger) + Square & Rectangular Mechanical Tubes' },
      { attribute: 'Outside Dia & Wall', details: 'Contact our team for product specifications (specify exact OD in mm/inch & wall thickness in mm/BWG)' },
      { attribute: 'Tolerances', details: 'Tighter OD, ID, and ovality control per ASTM A269 / A1016 vs standard pipe schedules' },
      { attribute: 'Surface Finish', details: 'Annealed & Pickled, Bright Annealed (BA), Sanitary Polish (Contact us for finish availability)' },
      { attribute: 'Tube Fittings', details: 'Ferrule compression fittings, sanitary TC ferrules, tri-clamps, bends & unions on enquiry' },
    ],
    referenceSection: {
      eyebrow: 'TECHNICAL DISTINCTION',
      heading: 'Pipe vs Tube — Key Ordering Differences',
      tableHeaders: ['Specification Parameter', 'Stainless Steel Pipe (NPS)', 'Stainless Steel Tube (Exact OD)'],
      tableRows: [
        ['Sizing Basis', 'Nominal Pipe Size (NPS) + Schedule (10S, 40S, 80S)', 'Exact Outside Diameter (OD) + Exact Wall (mm or BWG)'],
        ['Example Size Callout', '2" NPS Sch 40S (True OD is 60.3 mm)', '50.8 mm (2.00") OD × 1.65 mm (16 BWG) Wall'],
        ['Primary Duty', 'Process fluid mains, headers, steam, pressurized piping', 'Heat exchangers, instrumentation lines, sanitary CIP & structural frames'],
        ['Governing ASTM Spec', 'ASTM A312 / A358', 'ASTM A269 / A213 / A249 / A270 / A554'],
        ['Standard Fittings', 'Buttweld (B16.9) / Forged Thread & SW (B16.11)', 'Compression ferrules, orbital welds, & tri-clamp sanitary fittings'],
      ],
    },
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-347', 'ss-317l', 'ss-904l', 'ss-201', 'ss-202']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-347', 'ss-317l', 'ss-904l', 'ss-201', 'ss-202']),
    calculator: { shapePreset: 'round-tube', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
    industries: [
      { title: 'Pharma & Dairy Sanitary Lines', desc: 'Clean-in-place tubing, WFI loops, and tri-clamp manifolds.', grades: 'SS 316L, SS 304L (A270)' },
      { title: 'Heat Exchangers & Condenser', desc: 'Seamless & welded boiler/chiller U-tubes and coil bundles.', grades: 'SS 304L, SS 316L, SS 321, SS 317L' },
      { title: 'Process Instrumentation', desc: 'Small-bore hydraulic impulse & analyzer gauge lines.', grades: 'SS 316 / 316L (A269)' },
      { title: 'Handrails & Furniture', desc: 'Round, square, and rectangular polished ornamental tubing.', grades: 'SS 304, SS 201, SS 202 (A554)' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'size', label: 'Outer Diameter & Profile (mm)', placeholder: 'e.g. 25.4 mm OD Round / 40×20 mm Rect' },
        { name: 'thickness', label: 'Wall Thickness (mm / SWG / BWG)', placeholder: 'e.g. 1.65 mm (16 BWG)' },
        { name: 'length', label: 'Tube Length / Fitting Requirement', placeholder: 'e.g. 6000 mm / Sanitary Ferrules' },
      ],
    },
    faqs: [
      { q: 'Why should I never mix up Pipe NPS and Tube OD sizes?', a: 'A 1-inch pipe actually measures 33.4 mm OD, whereas a 1-inch tube measures exactly 25.4 mm OD—mixing them causes incompatible compression fittings and tube-sheet drillings.' },
      { q: 'Which grades are preferred for heat exchangers and dairy lines?', a: 'SS 304/304L and chloride-resistant SS 316/316L cover most dairy, pharma, and chiller tubing, while titanium-stabilized SS 321 or high-Mo SS 317L/904L handle elevated-temperature or severe acid condensers.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Pipe & Fittings', desc: 'NPS Schedule piping & B16.9 fittings', to: '/products/stainless-steel/pipe-fittings' },
      { label: 'Stainless Steel Flange', desc: 'Class 150–3000 process flanges', to: '/products/stainless-steel/flange' },
      { label: 'Stainless Steel Sheet', desc: '2B / BA / No.4 process sheets', to: '/products/stainless-steel/sheet' },
      { label: 'Stainless Steel Round Bar', desc: 'Machined fittings & shafts', to: '/products/stainless-steel/round-bar' },
    ],
  },

  // ── K. SS FLANGE ───────────────────────────────────────────────────────────
  flange: {
    slug: 'flange',
    title: 'Stainless Steel Flange',
    shortName: 'SS Flange',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Flange — Weld Neck, Slip-On, Blind & Class 150–3000',
    seoDescription:
      'Industrial Forged Stainless Steel Flanges (Weld Neck, Slip-On, Blind, Socket Weld, Threaded, Lap Joint) in SS 304 & SS 316 across Class 150 to Class 3000 ratings.',
    heroImage: '/images/stainless-steel/ss-flange.jpg',
    imagePosition: 'center right',
    heroDescription:
      'Explore forged stainless steel flanges across Weld Neck, Slip-On, Blind, Socket Weld, Threaded and Lap Joint types in Class 150–3000.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Flange' },
    ],
    overview: {
      heading: 'What is Stainless Steel Flange?',
      paragraphs: [
        'Stainless steel flange is a forged or machined bolted pipe connector used to join pipes, valves, pumps, and pressure-vessel nozzles securely while allowing periodic disassembly, inspection, and maintenance cleaning. Conforming to ASME B16.5 (NPS 1/2" to 24") and ASME B16.47 / ASTM A182 forging standards, industrial flanges rely on raised-face (RF) serrated gasket seating, flat face (FF), or high-pressure ring-type joint (RTJ) grooves.',
        'Ladhani Metal Alloys supplies Stainless Steel Flanges in SS 304 / 304L and SS 316 / 316L across Pressure Classes 150 to 3000, with specialized alloy grades (SS 321, 310S, 347, 317L, 904L) arranged against customer drawings and ASTM/ASME specifications.',
      ],
    },
    relevantGradeSlugs: ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l'],
    gradesIntro:
      'Industrial flanges confirmed in SS 304 / 304L and SS 316 / 316L across Class 150–3000; high-temperature and severe-acid alloy flanges arranged on project order.',
    advantages: [
      { id: 'strength', title: 'Forged Grain Integrity (ASTM A182)', desc: 'Close-die forged flange hubs orient grain flow radially around the bore for high-pressure stress resistance.' },
      { id: 'corrosion', title: 'Class 150 to Class 3000 Range', desc: 'Supports low-pressure transfer lines up through high-pressure steam and refinery assemblies.' },
      { id: 'formable', title: 'Multi-Facing & Bore Compatibility', desc: 'Serrated Raised Face (RF), Flat Face (FF), and RTJ configurations tailored to matched gaskets and pipe schedules.' },
    ],
    specifications: [
      { attribute: 'Standards', details: 'ASTM A182 (Forged Flanges) / ASME B16.5 / ASME B16.47 / DIN / EN 1092-1' },
      { attribute: 'Pressure Classes', details: 'Class 150, Class 300, Class 600, Class 900, Class 1500, Class 2500 (Class 150 – 3000)' },
      { attribute: 'Nominal Sizes', details: 'Contact our team for product specifications (1/2" NB to 24" NB+ per project scope)' },
      { attribute: 'Facing Types', details: 'Raised Face (RF), Flat Face (FF), Ring-Type Joint (RTJ), Tongue & Groove' },
      { attribute: 'Flange Types', details: 'Weld Neck, Slip-On, Blind, Socket Weld, Threaded (NPT/BSP), Lap Joint' },
      { attribute: 'Documentation', details: 'Mill Test Certificates (MTC) supplied; hydro/PMI inspection arranged on request' },
    ],
    referenceSection: {
      eyebrow: 'FLANGE CONFIGURATIONS',
      heading: 'Industrial Stainless Steel Flange Types',
      cards: [
        { title: 'Weld Neck Flange (WNRF)', desc: 'Tapered long hub butt-welded cleanly to pipe bevels, transferring stress gradually for high-pressure, elevated-temperature, or cyclic service.' },
        { title: 'Slip-On Flange (SORF)', desc: 'Slides cleanly over pipe OD and fillet-welded internally and externally; compact axial length suited to general low/medium pressure headers.' },
        { title: 'Blind Flange (BLRF)', desc: 'Solid unbored disc flange bolted onto line ends or vessel manways for leak-tight shutoff, pressure testing, and future line tie-ins.' },
        { title: 'Socket Weld Flange (SWRF)', desc: 'Features a recessed counterbore accepting small-bore pipe (typically ≤ 2" NPS) with clean exterior fillet weld and smooth internal flow.' },
        { title: 'Threaded Flange (Screwed)', desc: 'Internal NPT or BSP taper threads allow assembly onto threaded pipe without welding—useful where hot-work welding is restricted.' },
        { title: 'Lap Joint Flange (LJ)', desc: 'Two-piece backing flange sliding behind a flared SS stub end, enabling easy bolt-hole alignment during bolted plant erection.' },
      ],
    },
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l']),
    calculator: null,
    industries: [
      { title: 'Oil & Gas Manifolds', desc: 'High-pressure Weld Neck RTJ & Class 1500/3000 flanges.', grades: 'SS 316L, SS 321, SS 347' },
      { title: 'Petrochemical & Refinery', desc: 'Column nozzle flanges, heat-exchanger closures, and blinds.', grades: 'SS 304L, SS 316L, SS 317L' },
      { title: 'Water & Effluent Utilities', desc: 'Class 150 Slip-On & Lap Joint headers.', grades: 'SS 304, SS 316' },
      { title: 'Pharma & Food Piping', desc: 'Corrosion-free bolted valve & pump isolation flanges.', grades: 'SS 316L, SS 304L' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'productForm', label: 'Flange Type', placeholder: 'e.g. Weld Neck / Slip-On / Blind' },
        { name: 'size', label: 'Nominal Pipe Size (NB)', placeholder: 'e.g. 4" NB (DN 100)' },
        { name: 'thickness', label: 'Class & Facing (e.g. 150# RF)', placeholder: 'e.g. Class 300 RF, Sch 40S Bore' },
      ],
    },
    faqs: [
      { q: 'When should I select a Weld Neck flange over a Slip-On flange?', a: 'Weld Neck flanges are preferred for high pressure, thermal cycling, or radiographic weld inspection because the butt weld matches pipe wall continuity; Slip-On flanges offer easier pipe fit-up for general low/medium pressure utilities.' },
      { q: 'Why do I need to specify Pipe Schedule when ordering Weld Neck or Socket Weld flanges?', a: 'Weld Neck flange bore diameter and Socket Weld counterbore depth must match the adjoining pipe Schedule (10S, 40S, 80S) so there is no step inside the flow bore.' },
      { q: 'Which bolt & gasket grades match SS 304/316 flanges?', a: 'ASTM A193 Grade B8 (SS 304) and B8M (SS 316) studs/bolts with matching A194 Gr. 8/8M heavy hex nuts are supplied alongside SS flanges—available from our SS Nut Bolt & Fasteners line.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Pipe & Fittings', desc: 'Seamless & welded process pipes', to: '/products/stainless-steel/pipe-fittings' },
      { label: 'Stainless Steel Ring', desc: 'Rolled & forged blank rings', to: '/products/stainless-steel/ring' },
      { label: 'SS Fasteners', desc: 'Stud bolts & heavy hex nuts', to: '/products/stainless-steel/nut-bolts-fasteners' },
      { label: 'Stainless Steel Plate', desc: 'Plate-cut blinds & blanks', to: '/products/stainless-steel/plate' },
    ],
  },

  // ── L. SS RING ─────────────────────────────────────────────────────────────
  ring: {
    slug: 'ring',
    title: 'Stainless Steel Ring',
    shortName: 'SS Ring',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Ring (Forged & Machined Seamless Rings) — Custom OD/ID',
    seoDescription:
      'Forged and precision-machined Stainless Steel Rings arranged to customer drawings across SS 304, SS 316, 17-4 PH, and SS 410 with Ring Weight Calculator.',
    heroImage: '/images/stainless-steel/ss-ring.jpg',
    imagePosition: 'center right',
    heroDescription:
      'Explore forged and machined seamless stainless steel rings manufactured to customer OD, ID and height dimensions for heavy engineering.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Ring' },
    ],
    overview: {
      heading: 'What is Stainless Steel Ring?',
      paragraphs: [
        'Stainless steel ring refers to an annular hollow forged, rolled, or plate-machined circular ring characterized by its Outer Diameter (OD), Inner Diameter (ID), and axial Thickness / Height (H). Seamless rolled rings produced via open-die upsetting and mandrel ring-rolling align grain flow circumferentially around the ring perimeter, maximizing hoop strength, fatigue endurance, and dimensional stability under heavy turning.',
        'Ladhani Metal Alloys arranges Stainless Steel Forged and Machined Rings on customer order across austenitic grades (SS 304 / 304L, SS 316 / 316L, SS 321, SS 310S, SS 347) and high-strength grades (17-4 PH, SS 410) strictly against confirmed dimensional drawings and ultrasonic/testing specs.',
      ],
    },
    relevantGradeSlugs: ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', '17-4-ph', 'ss-410'],
    gradesIntro:
      'Forged and machined rings arranged strictly on customer drawing and specification in austenitic, high-temp, martensitic, and precipitation-hardening stainless steel grades.',
    advantages: [
      { id: 'strength', title: 'Circumferential Forged Strength', desc: 'Mandrel ring-rolling aligns grain flow tangentially around the hoop for heavy rotating machinery & pressure parts.' },
      { id: 'formable', title: 'Reduced Finish-Machining Allowance', desc: 'Near-net forged or proof-turned OD/ID dimensions significantly lower chip waste compared to boring solid round bars.' },
      { id: 'corrosion', title: 'Internal Soundness Inspection', desc: 'Ultrasonic testing (UT) and PMI can be arranged per customer engineering drawing requirements.' },
    ],
    specifications: [
      { attribute: 'Standards', details: 'ASTM A182 / ASTM A473 / ASME SA182 (Forged stainless ring reference)' },
      { attribute: 'Dimensions (OD, ID & Height)', details: 'Contact our team for product specifications (manufactured strictly to customer OD / ID / Height drawing)' },
      { attribute: 'Supply Condition', details: 'As-Forged, Solution Annealed & Descaled, or Proof-Machined' },
      { attribute: 'Tolerances', details: 'Rough forged machining allowance or proof-turned tolerances per drawing' },
      { attribute: 'Testing & Certification', details: 'Originating Mill Test Certificates (MTC) supplied; UT & PMI available on enquiry' },
    ],
    chemistryTable: pickRows(CHEM_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', '17-4-ph', 'ss-410']),
    mechanicalTable: pickRows(MECH_ROWS_MAP, ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', '17-4-ph', 'ss-410']),
    calculator: { shapePreset: 'ring', materialName: 'Stainless Steel', presetKey: 'stainless-steel' },
    industries: [
      { title: 'Gear & Bearing Blanks', desc: 'Machined bearing races, slewing rings, and corrosion-proof collars.', grades: '17-4 PH, SS 410, SS 316' },
      { title: 'Custom Flanges & Closures', desc: 'Non-standard large vessel body flanges and manway necks.', grades: 'SS 304L, SS 316L, SS 321' },
      { title: 'Centrifuge & Separator Drums', desc: 'High-speed balanced hollow cylindrical rings for pharma/dairy.', grades: 'SS 316L, 17-4 PH' },
      { title: 'Thermal & Valve Seats', desc: 'Spacer rings, lantern rings, and high-temp kiln seals.', grades: 'SS 310S, SS 347, SS 410' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'size', label: 'Outer Dia × Inner Dia (mm)', placeholder: 'e.g. 400 mm OD × 250 mm ID' },
        { name: 'thickness', label: 'Height / Thickness (mm)', placeholder: 'e.g. 45 mm Height' },
        { name: 'finish', label: 'Condition (Forged / Proof-Machined)', placeholder: 'e.g. Proof-Machined + UT' },
      ],
    },
    faqs: [
      { q: 'Why specify a seamless forged ring instead of boring out solid bar or cutting from plate?', a: 'Boring large thick rings out of solid bar wastes expensive center metal and takes hours of lathe time, whereas forged rings provide multi-directional hoop grain flow—stronger than rolled plate along the thickness axis.' },
      { q: 'What dimensions are required when requesting a quote for SS Ring?', a: 'Specify finished or rough Outer Diameter (OD), Inner Diameter (ID), Axial Height/Thickness (mm), Grade, Heat-Treatment Condition, and whether UT/MTC is required.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Flange', desc: 'Standard B16.5 forged flanges', to: '/products/stainless-steel/flange' },
      { label: 'Stainless Steel Round Bar', desc: 'Solid forged & bright bars', to: '/products/stainless-steel/round-bar' },
      { label: 'Stainless Steel Circle', desc: 'Solid blanked discs', to: '/products/stainless-steel/circle' },
      { label: 'Stainless Steel Plate', desc: 'Heavy plates up to 100 mm', to: '/products/stainless-steel/plate' },
    ],
  },

  // ── M. SS STEAM TRAP ───────────────────────────────────────────────────────
  'steam-trap': {
    slug: 'steam-trap',
    title: 'Stainless Steel Steam Trap',
    shortName: 'SS Steam Trap',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Steam Trap — Thermodynamic, Thermostatic & Mechanical',
    seoDescription:
      'Industrial Stainless Steel Steam Traps (Thermodynamic, Mechanical Float/Bucket & Thermostatic) arranged against confirmed plant line specifications and connections.',
    heroImage: '/images/stainless-steel/ss-steam-trap.jpg',
    imagePosition: 'center right',
    heroDescription:
      'Explore stainless steel industrial steam traps including thermodynamic, mechanical and thermostatic units for efficient condensate drainage.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'SS Steam Trap' },
    ],
    overview: {
      heading: 'What is a Stainless Steel Steam Trap?',
      paragraphs: [
        'A steam trap is an automatic self-actuating valve deployed on steam mains, trace lines, reboilers, and heat exchangers to continuously discharge condensed water, air, and non-condensable gases while holding back live pressurized steam. Effective condensate drainage maximizes latent heat transfer efficiency, eliminates corrosive carbonic-acid pooling, and prevents dangerous water-hammer surges across industrial piping.',
        'Ladhani Metal Alloys arranges Stainless Steel Steam Traps on confirmed customer order according to required operating principle (thermodynamic disc, mechanical ball-float / inverted bucket, or balanced-pressure thermostatic), line size, end connection, and verified pressure-temperature service.',
      ],
    },
    relevantGradeSlugs: ['ss-304', 'ss-316'],
    gradesIntro:
      'Typically specified in corrosion-resistant austenitic/cast stainless steel body assemblies (e.g. SS 304 / SS 316 / CF8M) with hardened internal valve trim; exact model metallurgy confirmed per order.',
    advantages: [
      { id: 'corrosion', title: 'Live Steam Conservation', desc: 'Prevents steam wastage across process headers while maintaining rapid air venting at startup.' },
      { id: 'strength', title: 'Water-Hammer & Corrosion Control', desc: 'Continuous condensate removal protects piping elbows, control valves, and heat-exchanger tube sheets.' },
      { id: 'hygienic', title: 'Clean Stainless Body Options', desc: 'Stainless steel body assemblies resist atmospheric plant rust and condensate erosion in pharma & food utilities.' },
    ],
    specifications: [
      { attribute: 'Trap Types', details: 'Thermodynamic Disc, Mechanical (Float / Inverted Bucket), Thermostatic (Balanced Pressure / Bimetallic)' },
      { attribute: 'Body Materials', details: 'Stainless Steel assemblies (Grade & casting spec confirmed per selected model at enquiry)' },
      { attribute: 'End Connections', details: 'Threaded (NPT / BSP), Socket Weld (SW), Buttweld (BW), or Flanged (verify at enquiry)' },
      { attribute: 'Connection Sizes', details: 'Contact our team for product specifications (typically 1/2" NB to 2" NB depending on type)' },
      { attribute: 'Pressure & Temp Ratings', details: 'Contact our team for model-specific maximum operating pressure and temperature ratings' },
      { attribute: 'Procurement Mode', details: 'Arranged against confirmed project & line specifications' },
    ],
    referenceSection: {
      eyebrow: 'OPERATING PRINCIPLES',
      heading: 'Primary Types of Industrial Steam Traps',
      cards: [
        { title: 'Thermodynamic (Disc) Traps', desc: 'Compact, rugged single-moving-disc traps operating on kinetic velocity differences between flashing steam and cooler condensate—widely used for drip-leg steam mains and tracer drainage.' },
        { title: 'Mechanical (Float & Inverted Bucket)', desc: 'Senses density difference between liquid condensate and live steam vapor, providing continuous modulated drainage ideal for heat exchangers, coils, and process vessels.' },
        { title: 'Thermostatic (Balanced / Bimetallic)', desc: 'Senses temperature differential between sub-cooled condensate and live saturated steam, providing high initial air-venting capacity for batch autoclaves and tracing.' },
      ],
    },
    chemistryTable: [],
    mechanicalTable: [],
    calculator: null,
    industries: [
      { title: 'Pharmaceutical Clean Steam', desc: 'SIP/CIP jacket drains and sanitary sterilizer outlets.', grades: 'SS 316L Body Assemblies' },
      { title: 'Chemical & Refinery Tracers', desc: 'Steam-jacketed reactor coils and main header drip legs.', grades: 'SS 304 / SS 316 / Forged SS' },
      { title: 'Textile & Process Boilers', desc: 'Drying cylinders, calendar rolls, and pressing manifolds.', grades: 'SS Internal & Body Options' },
      { title: 'Food & Sugar Processing', desc: 'Evaporators, vacuum pans, and pasteurizing heat exchangers.', grades: 'SS 304 / SS 316' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'productForm', label: 'Trap Operating Type', placeholder: 'e.g. Thermodynamic / Float / Thermostatic' },
        { name: 'size', label: 'Line Size & Connection', placeholder: 'e.g. 1/2" NB BSP / 1" Flanged' },
        { name: 'thickness', label: 'Working Pressure & Load', placeholder: 'e.g. 10 bar, 180 °C' },
      ],
    },
    faqs: [
      { q: 'What operating parameters should I share to select the right steam trap?', a: 'Provide upstream inlet pressure, backpressure, operating temperature, condensate flow rate (kg/hr), equipment type (steam main drip vs heat exchanger), and required pipe connection size & type.' },
      { q: 'Do you publish generic pressure/temperature limits across all steam traps?', a: 'Because pressure and temperature limits vary significantly across trap operating mechanisms and body seal designs, contact our sales team with your service conditions so we confirm model-specific specifications.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Pipe & Fittings', desc: 'Steam header piping & fittings', to: '/products/stainless-steel/pipe-fittings' },
      { label: 'Stainless Steel Flange', desc: 'Class 150–3000 process flanges', to: '/products/stainless-steel/flange' },
      { label: 'Stainless Steel Tube & Fittings', desc: 'Heat-exchanger & tracer tubing', to: '/products/stainless-steel/tube-fittings' },
      { label: 'Welding Consumables', desc: 'Pipe fabrication filler alloys', to: '/products/stainless-steel/welding-consumables' },
    ],
  },

  // ── N. WELDING CONSUMABLES ─────────────────────────────────────────────────
  'welding-consumables': {
    slug: 'welding-consumables',
    title: 'Stainless Steel Welding Consumables',
    shortName: 'Welding Consumables',
    eyebrow: 'STAINLESS STEEL PRODUCT',
    seoTitle: 'Stainless Steel Welding Consumables — Electrodes, TIG Rods & MIG Wires',
    seoDescription:
      'Stainless Steel Welding Consumables including coated SMAW electrodes, TIG cut-length filler rods, and MIG/SAW spool wires arranged to project grade requirements.',
    heroImage: '/images/stainless-steel/ss-welding-consumables.jpg',
    imagePosition: 'center right',
    heroDescription:
      'Explore stainless steel welding electrodes, TIG filler rods and MIG/SAW spool wires matched to austenitic and specialty weld metallurgy.',
    breadcrumbs: [
      { label: 'Stainless Steel', to: '/products/stainless-steel' },
      { label: 'Welding Consumables' },
    ],
    overview: {
      heading: 'What are Stainless Steel Welding Consumables?',
      paragraphs: [
        'Stainless steel welding consumables are matched filler metals formulated to deposit weld metal with balanced ferrite-to-austenite microstructure, corrosion resistance, and mechanical strength comparable to or exceeding the joined base metal. Supplied across shielded metal-arc stick electrodes (SMAW), straight cut-length TIG filler rods (GTAW), and precision layer-wound MIG/MAG and submerged-arc wires (GMAW/SAW), selecting the correct low-carbon or stabilized consumable prevents weld cracking and grain-boundary sensitization.',
        'Ladhani Metal Alloys arranges stainless steel welding electrodes, TIG rods, and MIG wires on customer order alongside pipe, sheet, and plate consignments—contact our sales desk with target AWS A5.4 / A5.9 classification, diameter, and welding process requirements to confirm availability.',
      ],
    },
    relevantGradeSlugs: ['ss-304', 'ss-316', 'ss-321', 'ss-310', 'ss-347', 'ss-317l', 'ss-904l', 'ss-410'],
    gradesIntro:
      'Click any base stainless steel grade below to review base-metal chemistry and coordinate matched AWS filler selection with our sales desk.',
    advantages: [
      { id: 'formable', title: 'Matched Weld Metallurgy', desc: 'Over-alloyed low-carbon L fillers maintain ferrite stability and resist hot cracking during multi-pass welding.' },
      { id: 'corrosion', title: 'Process Compatibility (TIG / MIG / SMAW)', desc: 'Formulated for manual stick welding, precision root-pass TIG, or high-deposition automated MIG/SAW lines.' },
      { id: 'hygienic', title: 'Single-Source Fabrication Pairing', desc: 'Source pipes, plates, fittings, and matched consumables together under consolidated order coordination.' },
    ],
    specifications: [
      { attribute: 'Consumable Types', details: 'Coated Stick Electrodes (SMAW), TIG Cut-Length Filler Rods (GTAW), MIG/SAW Spool Wires (GMAW / SAW)' },
      { attribute: 'Reference Standards', details: 'AWS A5.4 (Covered Electrodes) & AWS A5.9 (Bare Solid Wires/Rods) — exact spec confirmed per order' },
      { attribute: 'Diameters & Packaging', details: 'Contact our team for product specifications on available wire/rod diameters and packet/spool weights' },
      { attribute: 'Grade Compatibility', details: 'Arranged to match 304/304L, 316/316L, 309L dissimilar joints, 310, 347, 317L, 904L & 410 duties' },
      { attribute: 'Documentation', details: 'Batch test / MTC documentation confirmed per project enquiry requirements' },
    ],
    referenceSection: {
      eyebrow: 'METALLURGICAL COMPATIBILITY REFERENCE',
      heading: 'General Base-Metal to AWS A5.4 / A5.9 Filler Matching Guide',
      note: 'General metallurgical guidance only per AWS A5.4/A5.9 conventions. Always confirm Welding Procedure Specification (WPS) requirements and verify consumable availability with our team before ordering.',
      tableHeaders: ['Base Material Being Welded', 'Common AWS Match Ref.', 'Applicable Welding Processes', 'Key Purpose'],
      tableRows: [
        ['SS 304 / SS 304L', 'E308L / ER308L', 'SMAW, GTAW (TIG), GMAW (MIG)', 'Low-carbon 18-8 match preventing carbide precipitation'],
        ['SS 316 / SS 316L', 'E316L / ER316L', 'SMAW, GTAW (TIG), GMAW (MIG)', 'Adds 2–3% Mo matching pitting resistance across weld bead'],
        ['SS to Mild / Carbon Steel (Dissimilar)', 'E309L / ER309L', 'SMAW, GTAW (TIG), GMAW (MIG)', 'Higher Cr-Ni dilution buffer resisting weld cracking'],
        ['SS 321 / SS 347 High-Temp', 'E347 / ER347', 'SMAW, GTAW (TIG), GMAW (MIG)', 'Niobium transfers reliably across arc unlike Ti volatilization'],
        ['SS 310 / SS 310S Furnace Steel', 'E310 / ER310', 'SMAW, GTAW (TIG), GMAW (MIG)', 'High 25Cr-20Ni oxidation match for furnace weldments'],
        ['SS 317L / SS 904L Heavy Acid', 'E317L / E385 (904L match)', 'SMAW, GTAW (TIG)', 'Matches elevated Mo & Cu corrosion alloy levels'],
      ],
    },
    chemistryTable: [],
    mechanicalTable: [],
    calculator: null,
    industries: [
      { title: 'Process Piping Contractors', desc: 'Root TIG rods & stick fill passes for A312 headers.', grades: 'Matches SS 304L, SS 316L, SS 321' },
      { title: 'Vessel & Tank Fabrication', desc: 'Automated MIG/SAW seams on heavy A240 shells.', grades: 'Matches SS 304L, SS 316L, SS 317L' },
      { title: 'Cladding & Dissimilar Joints', desc: 'Joining stainless nozzles to carbon-steel pressure skirts.', grades: 'Over-alloyed buffer chemistry' },
      { title: 'Plant Maintenance Workshops', desc: 'Repair overlays, furnace repairs, and bracket tacking.', grades: 'SMAW Coated Electrodes' },
    ],
    whyChooseLadhani: COMMON_WHY_LADHANI,
    quoteConfig: {
      extraFields: [
        { name: 'productForm', label: 'Consumable Type', placeholder: 'e.g. TIG Filler Rod / SMAW Electrode / MIG Spool' },
        { name: 'size', label: 'Wire / Electrode Diameter (mm)', placeholder: 'e.g. 1.6 mm / 2.5 mm / 3.15 mm' },
        { name: 'finish', label: 'AWS Classification / Process', placeholder: 'e.g. ER316L TIG / E308L-16 Stick' },
      ],
    },
    faqs: [
      { q: 'Why is ER347 typically used when welding Titanium-stabilized SS 321?', a: 'During arc welding, titanium readily oxidizes across the welding arc, whereas niobium (columbium) in ER347/E347 transfers cleanly across the arc—preserving stabilized grain-boundary protection in both 321 and 347 base metals.' },
      { q: 'Which filler classification is generally selected when welding Stainless Steel to Mild Steel?', a: 'Higher-alloyed austenitic consumables such as 309L are generally used as dissimilar-metal transition fillers so weld dilution with mild/carbon steel does not drop below stainless chromium thresholds or form brittle martensite.' },
      { q: 'Can I bundle welding consumables alongside pipes or sheets in one enquiry?', a: 'Yes. Mention your process (TIG, MIG, SMAW), required diameters, base grades, and quantity in the quote form below.' },
    ],
    relatedProducts: [
      { label: 'Stainless Steel Pipe & Fittings', desc: 'Process pipes & B16.9 fittings', to: '/products/stainless-steel/pipe-fittings' },
      { label: 'Stainless Steel Plate', desc: 'Pressure vessel plates (6–100 mm)', to: '/products/stainless-steel/plate' },
      { label: 'Stainless Steel Sheet', desc: 'Cold-rolled sheets (0.5–6 mm)', to: '/products/stainless-steel/sheet' },
      { label: 'Stainless Steel Angle', desc: 'Structural frame L-angles', to: '/products/stainless-steel/angle' },
    ],
  },
};

const PRODUCT_SLUG_ALIASES = {
  sheet: 'sheet',
  sheets: 'sheet',
  plate: 'plate',
  plates: 'plate',
  coil: 'coil',
  coils: 'coil',
  circle: 'circle',
  circles: 'circle',
  flat: 'flat',
  'flat-bar': 'flat',
  'flat-bars': 'flat',
  'round-bar': 'round-bar',
  'round-bars': 'round-bar',
  angle: 'angle',
  angles: 'angle',
  channel: 'channel',
  channels: 'channel',
  'pipe-fittings': 'pipe-fittings',
  'pipes-fittings': 'pipe-fittings',
  pipes: 'pipe-fittings',
  'tube-fittings': 'tube-fittings',
  'pipes-tubes': 'tube-fittings',
  tubes: 'tube-fittings',
  flange: 'flange',
  flanges: 'flange',
  ring: 'ring',
  rings: 'ring',
  'steam-trap': 'steam-trap',
  'steam-traps': 'steam-trap',
  'welding-consumables': 'welding-consumables',
};

export function resolveStainlessProductBySlug(slug) {
  if (!slug) return null;
  const canonical = PRODUCT_SLUG_ALIASES[slug.toLowerCase()];
  if (!canonical) return null;
  return stainlessSteelProducts[canonical] || null;
}
