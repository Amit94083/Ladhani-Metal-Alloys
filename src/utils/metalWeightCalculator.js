// Pure, reusable SI-consistent metal weight calculation engine.
// All linear inputs are in millimetres (mm); densities are in g/cm³.
// Volume (mm³) × Density (g/cm³) / 1,000,000 = Weight (kg).

export const LBS_PER_KG = 2.2046226218;

export const METAL_SHAPES = [
  {
    id: 'round-bar',
    label: 'Round Bar',
    shortDesc: 'Solid circular bars and rods',
    fields: [
      { key: 'diameter', label: 'Diameter (D)', unit: 'mm', defaultValue: '25' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '1000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'square-bar',
    label: 'Square Bar',
    shortDesc: 'Solid square cross-section bars',
    fields: [
      { key: 'side', label: 'Side Width (a)', unit: 'mm', defaultValue: '25' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '1000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'rectangular-bar',
    label: 'Rectangular Bar',
    shortDesc: 'Machined rectangular blocks & thick bars',
    fields: [
      { key: 'width', label: 'Width (W)', unit: 'mm', defaultValue: '50' },
      { key: 'height', label: 'Height (H)', unit: 'mm', defaultValue: '25' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '1000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'flat-bar',
    label: 'Flat Bar',
    shortDesc: 'Rolled and sheared metal flats & pattis',
    fields: [
      { key: 'width', label: 'Width (W)', unit: 'mm', defaultValue: '50' },
      { key: 'thickness', label: 'Thickness (t)', unit: 'mm', defaultValue: '6' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '1000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'hexagonal-bar',
    label: 'Hexagonal Bar',
    shortDesc: '6-sided precision & machining hex rods',
    fields: [
      { key: 'acrossFlats', label: 'Across Flats (AF)', unit: 'mm', defaultValue: '24' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '1000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'sheet',
    label: 'Sheet',
    shortDesc: 'Cold-rolled & precision light-gauge sheets',
    fields: [
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '2500' },
      { key: 'width', label: 'Width (W)', unit: 'mm', defaultValue: '1250' },
      { key: 'thickness', label: 'Thickness (t)', unit: 'mm', defaultValue: '2' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'plate',
    label: 'Plate',
    shortDesc: 'Hot-rolled structural & pressure-vessel plates',
    fields: [
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '2500' },
      { key: 'width', label: 'Width (W)', unit: 'mm', defaultValue: '1250' },
      { key: 'thickness', label: 'Thickness (t)', unit: 'mm', defaultValue: '10' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'round-pipe',
    label: 'Round Pipe',
    shortDesc: 'Seamless, ERW & welded industrial pipes',
    fields: [
      { key: 'outerDiameter', label: 'Outer Diameter (OD)', unit: 'mm', defaultValue: '60.3' },
      { key: 'wallThickness', label: 'Wall Thickness (t)', unit: 'mm', defaultValue: '3.91' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '6000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'round-tube',
    label: 'Round Tube',
    shortDesc: 'Instrumentation, boiler & condenser tubes',
    fields: [
      { key: 'outerDiameter', label: 'Outer Diameter (OD)', unit: 'mm', defaultValue: '25.4' },
      { key: 'wallThickness', label: 'Wall Thickness (t)', unit: 'mm', defaultValue: '1.65' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '6000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'square-hollow',
    label: 'Square Hollow Section',
    shortDesc: 'SHS structural hollow square pipes',
    fields: [
      { key: 'outerWidth', label: 'Outer Width (B)', unit: 'mm', defaultValue: '50' },
      { key: 'wallThickness', label: 'Wall Thickness (t)', unit: 'mm', defaultValue: '3' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '6000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'rectangular-hollow',
    label: 'Rectangular Hollow Section',
    shortDesc: 'RHS rectangular structural box sections',
    fields: [
      { key: 'outerWidth', label: 'Outer Width (B)', unit: 'mm', defaultValue: '80' },
      { key: 'outerHeight', label: 'Outer Height (H)', unit: 'mm', defaultValue: '40' },
      { key: 'wallThickness', label: 'Wall Thickness (t)', unit: 'mm', defaultValue: '3' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '6000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'angle',
    label: 'Angle',
    shortDesc: 'Equal & unequal L-sections (theoretical geometry)',
    supportsSectionOverride: true,
    fields: [
      { key: 'legA', label: 'Leg A', unit: 'mm', defaultValue: '50' },
      { key: 'legB', label: 'Leg B', unit: 'mm', defaultValue: '50' },
      { key: 'thickness', label: 'Thickness (t)', unit: 'mm', defaultValue: '5' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '6000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'channel',
    label: 'Channel',
    shortDesc: 'C-channels with distinct web & flange thicknesses',
    supportsSectionOverride: true,
    fields: [
      { key: 'height', label: 'Overall Height (H)', unit: 'mm', defaultValue: '100' },
      { key: 'flangeWidth', label: 'Flange Width (B)', unit: 'mm', defaultValue: '50' },
      { key: 'webThickness', label: 'Web Thickness (tw)', unit: 'mm', defaultValue: '5' },
      { key: 'flangeThickness', label: 'Flange Thickness (tf)', unit: 'mm', defaultValue: '7.5' },
      { key: 'length', label: 'Length (L)', unit: 'mm', defaultValue: '6000' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'coil',
    label: 'Coil',
    shortDesc: 'Continuous metal coils (OD, ID & strip width)',
    fields: [
      { key: 'outerDiameter', label: 'Outer Diameter (OD)', unit: 'mm', defaultValue: '1200' },
      { key: 'innerDiameter', label: 'Inner Diameter (ID)', unit: 'mm', defaultValue: '508' },
      { key: 'width', label: 'Coil Width (W)', unit: 'mm', defaultValue: '1250' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'circle',
    label: 'Circle',
    shortDesc: 'Circular blank discs and flat round cuts',
    fields: [
      { key: 'diameter', label: 'Diameter (D)', unit: 'mm', defaultValue: '300' },
      { key: 'thickness', label: 'Thickness (t)', unit: 'mm', defaultValue: '2' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
  {
    id: 'ring',
    label: 'Ring',
    shortDesc: 'Forged or machined hollow annular rings (OD, ID & height)',
    fields: [
      { key: 'outerDiameter', label: 'Outer Diameter (OD)', unit: 'mm', defaultValue: '400' },
      { key: 'innerDiameter', label: 'Inner Diameter (ID)', unit: 'mm', defaultValue: '250' },
      { key: 'thickness', label: 'Height / Thickness (H)', unit: 'mm', defaultValue: '40' },
      { key: 'quantity', label: 'Quantity', unit: 'pcs', integer: true, defaultValue: '1' },
    ],
  },
];

export function getShapeDefinition(shapeId) {
  return METAL_SHAPES.find((s) => s.id === shapeId) || METAL_SHAPES[0];
}

export function getDefaultDimensions(shapeId) {
  const def = getShapeDefinition(shapeId);
  const out = {};
  def.fields.forEach((f) => {
    out[f.key] = f.defaultValue;
  });
  return out;
}

function parsePositiveNumber(raw, label, { integer = false } = {}) {
  if (raw === '' || raw === null || raw === undefined) {
    return { error: `${label} is required.` };
  }
  const n = Number(raw);
  if (!Number.isFinite(n)) {
    return { error: `${label} must be a valid number.` };
  }
  if (n <= 0) {
    return { error: `${label} must be greater than 0.` };
  }
  if (integer && !Number.isInteger(n)) {
    return { error: `${label} must be a whole number.` };
  }
  return { value: n };
}

/**
 * Pure SI calculation utility.
 * @returns {{
 *   valid: boolean,
 *   errors: Record<string, string>,
 *   geometryError: string | null,
 *   crossSectionAreaMm2: number | null,
 *   volumePerPieceMm3: number | null,
 *   kgPerMeter: number | null,
 *   weightPerPieceKg: number | null,
 *   weightPerPieceLbs: number | null,
 *   totalWeightKg: number | null,
 *   totalWeightLbs: number | null,
 *   formulaInfo: {
 *     title: string,
 *     generalFormula: string,
 *     substitutedFormula: string,
 *     areaNote: string,
 *     isManufacturerOverride: boolean,
 *   } | null
 * }}
 */
export function calculateMetalWeight({
  shapeId,
  dimensions,
  densityGcm3,
  customKgPerMeter = '',
  useCustomSectionRate = false,
}) {
  const shape = getShapeDefinition(shapeId);
  const errors = {};
  let geometryError = null;
  const parsed = {};

  for (const field of shape.fields) {
    const res = parsePositiveNumber(dimensions?.[field.key], field.label, {
      integer: Boolean(field.integer),
    });
    if (res.error) {
      errors[field.key] = res.error;
    } else {
      parsed[field.key] = res.value;
    }
  }

  const dRes = parsePositiveNumber(densityGcm3, 'Material Density (g/cm³)');
  if (dRes.error) {
    errors.density = dRes.error;
  }

  const overrideActive = Boolean(shape.supportsSectionOverride && useCustomSectionRate);
  let parsedOverrideKgM = null;
  if (overrideActive) {
    const oRes = parsePositiveNumber(customKgPerMeter, 'Manufacturer Section Rate (kg/m)');
    if (oRes.error) {
      errors.customKgPerMeter = oRes.error;
    } else {
      parsedOverrideKgM = oRes.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      valid: false,
      errors,
      geometryError: null,
      crossSectionAreaMm2: null,
      volumePerPieceMm3: null,
      kgPerMeter: null,
      weightPerPieceKg: null,
      weightPerPieceLbs: null,
      totalWeightKg: null,
      totalWeightLbs: null,
      formulaInfo: null,
    };
  }

  const density = dRes.value;
  const L = parsed.length;
  const qty = parsed.quantity;

  let areaMm2 = 0;
  let axialMm = L;
  let hasLinearRate = true;
  let generalFormula = '';
  let substitutedFormula = '';
  let areaNote = '';

  switch (shape.id) {
    case 'round-bar': {
      const D = parsed.diameter;
      areaMm2 = (Math.PI / 4) * D * D;
      generalFormula = 'Weight = (π / 4) × D² × L × ρ / 1,000,000';
      substitutedFormula = `(π / 4) × ${D}² × ${L} × ${density} / 1,000,000`;
      areaNote = `Cross-sectional area = ${areaMm2.toFixed(2)} mm²`;
      break;
    }
    case 'square-bar': {
      const a = parsed.side;
      areaMm2 = a * a;
      generalFormula = 'Weight = a² × L × ρ / 1,000,000';
      substitutedFormula = `${a}² × ${L} × ${density} / 1,000,000`;
      areaNote = `Cross-sectional area = ${areaMm2.toFixed(2)} mm²`;
      break;
    }
    case 'rectangular-bar': {
      const { width: W, height: H } = parsed;
      areaMm2 = W * H;
      generalFormula = 'Weight = W × H × L × ρ / 1,000,000';
      substitutedFormula = `${W} × ${H} × ${L} × ${density} / 1,000,000`;
      areaNote = `Cross-sectional area = ${areaMm2.toFixed(2)} mm²`;
      break;
    }
    case 'flat-bar': {
      const { width: W, thickness: t } = parsed;
      areaMm2 = W * t;
      generalFormula = 'Weight = W × t × L × ρ / 1,000,000';
      substitutedFormula = `${W} × ${t} × ${L} × ${density} / 1,000,000`;
      areaNote = `Cross-sectional area = ${areaMm2.toFixed(2)} mm²`;
      break;
    }
    case 'hexagonal-bar': {
      const af = parsed.acrossFlats;
      areaMm2 = (Math.sqrt(3) / 2) * af * af;
      generalFormula = 'Weight = (√3 / 2) × AF² × L × ρ / 1,000,000';
      substitutedFormula = `(√3 / 2) × ${af}² × ${L} × ${density} / 1,000,000`;
      areaNote = `Cross-sectional area = ${areaMm2.toFixed(2)} mm²`;
      break;
    }
    case 'sheet':
    case 'plate': {
      const { width: W, thickness: t } = parsed;
      areaMm2 = W * t;
      generalFormula = 'Weight = L × W × t × ρ / 1,000,000';
      substitutedFormula = `${L} × ${W} × ${t} × ${density} / 1,000,000`;
      areaNote = `Section profile = ${W} mm × ${t} mm`;
      break;
    }
    case 'round-pipe':
    case 'round-tube': {
      const { outerDiameter: OD, wallThickness: t } = parsed;
      const ID = OD - 2 * t;
      if (ID <= 0) {
        geometryError =
          'Impossible pipe geometry: 2 × Wall Thickness must be strictly less than Outer Diameter so an internal bore remains.';
      } else {
        areaMm2 = (Math.PI / 4) * (OD * OD - ID * ID);
        generalFormula = 'Weight = (π / 4) × (OD² − ID²) × L × ρ / 1,000,000  [ID = OD − 2t]';
        substitutedFormula = `(π / 4) × (${OD}² − ${ID.toFixed(4)}²) × ${L} × ${density} / 1,000,000`;
        areaNote = `Inner Diameter (ID) = ${ID.toFixed(2)} mm • Metal area = ${areaMm2.toFixed(2)} mm²`;
      }
      break;
    }
    case 'square-hollow': {
      const { outerWidth: B, wallThickness: t } = parsed;
      const inner = B - 2 * t;
      if (inner <= 0) {
        geometryError =
          'Impossible hollow square geometry: 2 × Wall Thickness must be strictly less than Outer Width.';
      } else {
        areaMm2 = B * B - inner * inner;
        generalFormula = 'Weight = (B² − (B − 2t)²) × L × ρ / 1,000,000';
        substitutedFormula = `(${B}² − ${inner.toFixed(4)}²) × ${L} × ${density} / 1,000,000`;
        areaNote = `Inner Width = ${inner.toFixed(2)} mm • Metal area = ${areaMm2.toFixed(2)} mm²`;
      }
      break;
    }
    case 'rectangular-hollow': {
      const { outerWidth: B, outerHeight: H, wallThickness: t } = parsed;
      const innerW = B - 2 * t;
      const innerH = H - 2 * t;
      if (innerW <= 0 || innerH <= 0) {
        geometryError =
          'Impossible hollow section geometry: 2 × Wall Thickness must be strictly less than both Outer Width and Outer Height.';
      } else {
        areaMm2 = B * H - innerW * innerH;
        generalFormula = 'Weight = ((B × H) − (IW × IH)) × L × ρ / 1,000,000  [IW = B−2t, IH = H−2t]';
        substitutedFormula = `((${B} × ${H}) − (${innerW.toFixed(4)} × ${innerH.toFixed(4)})) × ${L} × ${density} / 1,000,000`;
        areaNote = `Inner Cavity = ${innerW.toFixed(2)} × ${innerH.toFixed(2)} mm • Metal area = ${areaMm2.toFixed(2)} mm²`;
      }
      break;
    }
    case 'angle': {
      const { legA, legB, thickness: t } = parsed;
      if (t >= legA || t >= legB) {
        geometryError =
          'Impossible L-angle geometry: Leg thickness must be strictly smaller than both Leg A and Leg B.';
      } else {
        // Subtract overlapping corner t² once: t * (LegA + LegB - t)
        areaMm2 = t * (legA + legB - t);
        generalFormula = 'Area = t × (Leg A + Leg B − t)  |  Weight = Area × L × ρ / 1,000,000';
        substitutedFormula = `${t} × (${legA} + ${legB} − ${t}) × ${L} × ${density} / 1,000,000`;
        areaNote = `Exact L-section area (corner overlap removed) = ${areaMm2.toFixed(2)} mm². Standard rolled fillets excluded.`;
      }
      break;
    }
    case 'channel': {
      const { height: H, flangeWidth: B, webThickness: tw, flangeThickness: tf } = parsed;
      if (tw >= B || 2 * tf >= H) {
        geometryError =
          'Impossible C-channel geometry: Web thickness must be less than Flange Width, and 2 × Flange Thickness must be less than Overall Height.';
      } else {
        // Clear web (H - 2*tf)*tw + two full flanges 2*B*tf (avoids double-counting corner overlaps)
        areaMm2 = (H - 2 * tf) * tw + 2 * B * tf;
        generalFormula = 'Area = (H − 2tf)×tw + 2×B×tf  |  Weight = Area × L × ρ / 1,000,000';
        substitutedFormula = `((${H} − 2×${tf})×${tw} + 2×${B}×${tf}) × ${L} × ${density} / 1,000,000`;
        areaNote = `Exact parallel-flange C-channel area (corner overlaps removed) = ${areaMm2.toFixed(2)} mm². Tapered/fillet rolled profiles vary slightly.`;
      }
      break;
    }
    case 'coil': {
      const { outerDiameter: OD, innerDiameter: ID, width: W } = parsed;
      if (ID >= OD) {
        geometryError =
          'Impossible coil geometry: Inner Diameter (ID) must be strictly less than Outer Diameter (OD).';
      } else {
        areaMm2 = (Math.PI / 4) * (OD * OD - ID * ID);
        axialMm = W;
        hasLinearRate = false;
        generalFormula = 'Weight = (π / 4) × (OD² − ID²) × W × ρ / 1,000,000';
        substitutedFormula = `(π / 4) × (${OD}² − ${ID}²) × ${W} × ${density} / 1,000,000`;
        areaNote = `Annular coil face area = ${areaMm2.toFixed(2)} mm² • Coil width = ${W} mm`;
      }
      break;
    }
    case 'circle': {
      const { diameter: D, thickness: t } = parsed;
      areaMm2 = (Math.PI / 4) * D * D;
      axialMm = t;
      hasLinearRate = false;
      generalFormula = 'Weight = (π / 4) × D² × t × ρ / 1,000,000';
      substitutedFormula = `(π / 4) × ${D}² × ${t} × ${density} / 1,000,000`;
      areaNote = `Circular disc area = ${areaMm2.toFixed(2)} mm² • Thickness = ${t} mm`;
      break;
    }
    case 'ring': {
      const { outerDiameter: OD, innerDiameter: ID, thickness: H } = parsed;
      if (ID >= OD) {
        geometryError =
          'Impossible ring geometry: Inner Diameter (ID) must be strictly smaller than Outer Diameter (OD).';
      } else {
        areaMm2 = (Math.PI / 4) * (OD * OD - ID * ID);
        axialMm = H;
        hasLinearRate = false;
        generalFormula = 'Weight = (π / 4) × (OD² − ID²) × H × ρ / 1,000,000';
        substitutedFormula = `(π / 4) × (${OD}² − ${ID}²) × ${H} × ${density} / 1,000,000`;
        areaNote = `Ring face area = ${areaMm2.toFixed(2)} mm² • Axial height = ${H} mm`;
      }
      break;
    }
    default:
      geometryError = 'Unsupported shape selection.';
  }

  if (geometryError) {
    return {
      valid: false,
      errors,
      geometryError,
      crossSectionAreaMm2: null,
      volumePerPieceMm3: null,
      kgPerMeter: null,
      weightPerPieceKg: null,
      weightPerPieceLbs: null,
      totalWeightKg: null,
      totalWeightLbs: null,
      formulaInfo: null,
    };
  }

  let weightPerPieceKg;
  let volumePerPieceMm3;
  let kgPerMeter;

  if (overrideActive && parsedOverrideKgM !== null) {
    kgPerMeter = parsedOverrideKgM;
    weightPerPieceKg = parsedOverrideKgM * (L / 1000);
    volumePerPieceMm3 = (weightPerPieceKg * 1_000_000) / density;
    generalFormula = 'Weight = Manufacturer Rate (kg/m) × (L / 1000)';
    substitutedFormula = `${parsedOverrideKgM} × (${L} / 1000)`;
    areaNote = `Calculated from user/manufacturer supplied linear weight (${parsedOverrideKgM} kg/m).`;
  } else {
    volumePerPieceMm3 = areaMm2 * axialMm;
    weightPerPieceKg = (volumePerPieceMm3 * density) / 1_000_000;
    kgPerMeter = hasLinearRate ? (areaMm2 * density) / 1000 : null;
  }

  const weightPerPieceLbs = weightPerPieceKg * LBS_PER_KG;
  const totalWeightKg = weightPerPieceKg * qty;
  const totalWeightLbs = totalWeightKg * LBS_PER_KG;

  return {
    valid: true,
    errors: {},
    geometryError: null,
    crossSectionAreaMm2: areaMm2,
    volumePerPieceMm3,
    kgPerMeter,
    weightPerPieceKg,
    weightPerPieceLbs,
    totalWeightKg,
    totalWeightLbs,
    formulaInfo: {
      title: `${shape.label} Theoretical Weight Formula`,
      generalFormula,
      substitutedFormula,
      areaNote,
      isManufacturerOverride: overrideActive && parsedOverrideKgM !== null,
    },
  };
}

export function formatWeight(num, decimals = 3) {
  if (typeof num !== 'number' || !Number.isFinite(num)) return '0.000';
  return num.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatDimensionsSummary(shapeId, dimensions) {
  const def = getShapeDefinition(shapeId);
  return def.fields
    .filter((f) => f.key !== 'quantity')
    .map((f) => `${f.label}: ${dimensions?.[f.key] || 0} ${f.unit}`)
    .join(', ');
}
