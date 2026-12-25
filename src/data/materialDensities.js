// Centralized material & grade reference densities (g/cm³) for Ladhani Metal Alloys.
// Sources: ASTM A240 / A276 / A564 / B625 (Stainless Steel), IS 2062 / BS 970 (Mild/Carbon/Alloy Steel),
// IS 733 / ASTM B209 (Aluminium), IS 319 (Brass), IS 191 / ASTM B152 (Copper), IS 305 (Bronze / Gun Metal).

export const MATERIAL_GROUPS = [
  {
    group: 'STAINLESS STEEL',
    items: [
      {
        id: 'ss-201',
        name: 'SS 201',
        material: 'Stainless Steel',
        grade: 'SS 201 (UNS S20100)',
        density: 7.86,
        standard: 'ASTM A240 / A666 (Standard Ref.)',
        aliases: ['ss-201', 'SS 201', 'UNS S20100'],
      },
      {
        id: 'ss-202',
        name: 'SS 202',
        material: 'Stainless Steel',
        grade: 'SS 202 (UNS S20200)',
        density: 7.86,
        standard: 'ASTM A240 / A276 (Standard Ref.)',
        aliases: ['ss-202', 'SS 202', 'UNS S20200'],
      },
      {
        id: 'ss-304',
        name: 'SS 304',
        material: 'Stainless Steel',
        grade: 'SS 304 (UNS S30400)',
        density: 7.93,
        standard: 'ASTM A240 / A276 (Standard Ref.)',
        aliases: ['ss-304', 'SS 304', 'SS 304 / 304L', 'stainless-steel', 'Stainless Steel'],
      },
      {
        id: 'ss-304l',
        name: 'SS 304L',
        material: 'Stainless Steel',
        grade: 'SS 304L (UNS S30403)',
        density: 7.93,
        standard: 'ASTM A240 / A276 (Standard Ref.)',
        aliases: ['ss-304l', 'SS 304L'],
      },
      {
        id: 'ss-316',
        name: 'SS 316',
        material: 'Stainless Steel',
        grade: 'SS 316 (UNS S31600)',
        density: 7.98,
        standard: 'ASTM A240 / A276 (Standard Ref.)',
        aliases: ['ss-316', 'SS 316', 'SS 316 / 316L'],
      },
      {
        id: 'ss-316l',
        name: 'SS 316L',
        material: 'Stainless Steel',
        grade: 'SS 316L (UNS S31603)',
        density: 7.98,
        standard: 'ASTM A240 / A276 (Standard Ref.)',
        aliases: ['ss-316l', 'SS 316L'],
      },
      {
        id: 'ss-321',
        name: 'SS 321',
        material: 'Stainless Steel',
        grade: 'SS 321 (UNS S32100)',
        density: 7.92,
        standard: 'ASTM A240 / A312 (Standard Ref.)',
        aliases: ['ss-321', 'SS 321', 'SS 321 / 321H'],
      },
      {
        id: 'ss-310s',
        name: 'SS 310S',
        material: 'Stainless Steel',
        grade: 'SS 310S (UNS S31008)',
        density: 7.98,
        standard: 'ASTM A240 / A276 (Standard Ref.)',
        aliases: ['ss-310s', 'ss-310', 'SS 310S', 'SS 310 / 310S'],
      },
      {
        id: 'ss-347',
        name: 'SS 347 / 347H',
        material: 'Stainless Steel',
        grade: 'SS 347 / 347H (UNS S34700 / S34709)',
        density: 7.96,
        standard: 'ASTM A240 / A312 (Standard Ref.)',
        aliases: ['ss-347', 'SS 347', 'SS 347 / 347H'],
      },
      {
        id: 'ss-317l',
        name: 'SS 317L',
        material: 'Stainless Steel',
        grade: 'SS 317L (UNS S31703)',
        density: 8.00,
        standard: 'ASTM A240 / A312 (Standard Ref.)',
        aliases: ['ss-317l', 'SS 317L'],
      },
      {
        id: 'ss-904l',
        name: 'SS 904L',
        material: 'Stainless Steel',
        grade: 'SS 904L (UNS N08904)',
        density: 8.00,
        standard: 'ASTM A240 / B625 (Standard Ref.)',
        aliases: ['ss-904l', 'SS 904L'],
      },
      {
        id: '17-4-ph',
        name: '17-4 PH',
        material: 'Stainless Steel',
        grade: '17-4 PH (UNS S17400 / Type 630)',
        density: 7.78,
        standard: 'ASTM A564 (Standard Ref.)',
        aliases: ['17-4-ph', '17-4 PH'],
      },
      {
        id: 'ss-410',
        name: 'SS 410',
        material: 'Stainless Steel',
        grade: 'SS 410 (UNS S41000)',
        density: 7.75,
        standard: 'ASTM A240 / A276 (Standard Ref.)',
        aliases: ['ss-410', 'SS 410', 'SS 410 / 410S'],
      },
      {
        id: 'ss-430',
        name: 'SS 430',
        material: 'Stainless Steel',
        grade: 'SS 430 (UNS S43000)',
        density: 7.70,
        standard: 'ASTM A240 (Standard Ref.)',
        aliases: ['ss-430', 'SS 430'],
      },
      {
        id: 'ss-409',
        name: 'SS 409 / 409M',
        material: 'Stainless Steel',
        grade: 'SS 409 / 409M (UNS S40900 / S40930)',
        density: 7.74,
        standard: 'ASTM A240 / IS 6911 (Standard Ref.)',
        aliases: ['ss-409', 'SS 409', 'SS 409 / 409M'],
      },
      {
        id: 'ss-441',
        name: 'SS 441',
        material: 'Stainless Steel',
        grade: 'SS 441 (UNS S44100)',
        density: 7.70,
        standard: 'ASTM A240 / EN 1.4509 (Standard Ref.)',
        aliases: ['ss-441', 'SS 441'],
      },
    ],
  },
  {
    group: 'MILD STEEL',
    items: [
      {
        id: 'mild-steel',
        name: 'Mild Steel',
        material: 'Mild Steel (MS)',
        grade: 'IS 2062 E250 / Structural MS',
        density: 7.85,
        standard: 'IS 2062 / ASTM A36 (Standard Ref.)',
        aliases: ['mild-steel', 'Mild Steel', 'Mild Steel (MS)', 'gp-gi-products', 'gi-gp-products', 'sheets-coils', 'roofing-sheets'],
      },
    ],
  },
  {
    group: 'CARBON STEEL',
    items: [
      {
        id: 'carbon-steel',
        name: 'Carbon Steel',
        material: 'Carbon Steel',
        grade: 'EN8 / BS 970 080M40 / C45',
        density: 7.85,
        standard: 'BS 970 / ASTM A105 (Standard Ref.)',
        aliases: ['carbon-steel', 'Carbon Steel', 'EN8'],
      },
    ],
  },
  {
    group: 'ALUMINIUM',
    items: [
      {
        id: 'aluminium',
        name: 'Aluminium',
        material: 'Aluminium',
        grade: '6061 T6 / 6082 / 1100 Series',
        density: 2.70,
        standard: 'IS 733 / ASTM B209 (Standard Ref.)',
        aliases: ['aluminium', 'Aluminium'],
      },
    ],
  },
  {
    group: 'BRASS',
    items: [
      {
        id: 'brass',
        name: 'Brass',
        material: 'Brass',
        grade: 'IS 319 Free-Cutting / CZ121',
        density: 8.49,
        standard: 'IS 319 / BS 2874 (Standard Ref.)',
        aliases: ['brass', 'Brass'],
      },
    ],
  },
  {
    group: 'COPPER',
    items: [
      {
        id: 'copper',
        name: 'Copper',
        material: 'Copper',
        grade: '99.9% ETP Electrolytic Copper',
        density: 8.96,
        standard: 'IS 191 / ASTM B152 (Standard Ref.)',
        aliases: ['copper', 'Copper'],
      },
    ],
  },
  {
    group: 'BRONZE',
    items: [
      {
        id: 'bronze',
        name: 'Bronze',
        material: 'Bronze & Gun Metal',
        grade: 'IS 305 Phosphor & Leaded Bronze / LG2',
        density: 8.80,
        standard: 'IS 305 / BS 1400 LG2 (Standard Ref.)',
        aliases: ['bronze', 'bronze-gun-metal', 'Bronze', 'Bronze & Gun Metal'],
      },
    ],
  },
  {
    group: 'ALLOY STEEL',
    items: [
      {
        id: 'alloy-steel',
        name: 'Alloy Steel',
        material: 'Alloy Steel',
        grade: 'EN24 / EN19 / EN31 / D2 Tool Steel',
        density: 7.85,
        standard: 'BS 970 / AISI 4340 / 4140 (Standard Ref.)',
        aliases: ['alloy-steel', 'Alloy Steel'],
      },
    ],
  },
  {
    group: 'NON-FERROUS & ZINC',
    items: [
      {
        id: 'zinc',
        name: 'Zinc (Special High Grade)',
        material: 'Zinc & Non-Ferrous Alloys',
        grade: 'SHG Zinc (99.995%)',
        density: 7.14,
        standard: 'IS 209 / ASTM B6 (Standard Ref.)',
        aliases: ['zinc', 'other-non-ferrous-alloys'],
      },
    ],
  },
];

export const ALL_MATERIALS = MATERIAL_GROUPS.flatMap((g) =>
  g.items.map((item) => ({ ...item, group: g.group }))
);

export function getMaterialOptionById(id) {
  return ALL_MATERIALS.find((m) => m.id === id) || null;
}

export function resolveMaterialPreset(hint) {
  if (!hint) return 'ss-304';
  const normalized = String(hint).trim().toLowerCase();
  const exact = ALL_MATERIALS.find((m) => m.id.toLowerCase() === normalized);
  if (exact) return exact.id;

  const byAlias = ALL_MATERIALS.find((m) =>
    (m.aliases || []).some((a) => a.toLowerCase() === normalized)
  );
  if (byAlias) return byAlias.id;

  const partial = ALL_MATERIALS.find(
    (m) =>
      m.name.toLowerCase().includes(normalized) ||
      normalized.includes(m.id.toLowerCase()) ||
      m.material.toLowerCase().includes(normalized)
  );
  return partial ? partial.id : 'ss-304';
}
