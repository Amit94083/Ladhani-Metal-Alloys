import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCalculator, FaTimes } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi2';
import { METAL_DENSITIES } from '@/data/materials';
import { resolveMaterialPreset } from '@/data/materialDensities';

const SHAPES = [
  { id: 'sheet', label: 'Sheet / Plate / Flat' },
  { id: 'round-bar', label: 'Round Bar / Rod' },
  { id: 'square-bar', label: 'Square Bar' },
  { id: 'hex-bar', label: 'Hexagon Bar' },
  { id: 'round-pipe', label: 'Round Pipe / Tube' },
  { id: 'rect-pipe', label: 'Square / Rect Tube' },
];

function computeWeightKg({ shape, density, dimA, dimB, dimC, lengthM, quantity }) {
  if (!(density > 0) || !(lengthM > 0) || !(quantity > 0)) return null;

  let kgPerMeter = 0;
  switch (shape) {
    case 'sheet': {
      // dimA = width (mm), dimB = thickness (mm)
      if (!(dimA > 0) || !(dimB > 0)) return null;
      kgPerMeter = (dimA * dimB * density) / 1000;
      break;
    }
    case 'round-bar': {
      // dimA = diameter (mm)
      if (!(dimA > 0)) return null;
      kgPerMeter = ((Math.PI / 4) * dimA * dimA * density) / 1000;
      break;
    }
    case 'square-bar': {
      // dimA = side (mm)
      if (!(dimA > 0)) return null;
      kgPerMeter = (dimA * dimA * density) / 1000;
      break;
    }
    case 'hex-bar': {
      // dimA = across flats (mm)
      if (!(dimA > 0)) return null;
      kgPerMeter = ((Math.sqrt(3) / 2) * dimA * dimA * density) / 1000;
      break;
    }
    case 'round-pipe': {
      // dimA = outer diameter (mm), dimB = wall thickness (mm)
      if (!(dimA > 0) || !(dimB > 0) || dimA <= 2 * dimB) return null;
      kgPerMeter = (Math.PI * (dimA - dimB) * dimB * density) / 1000;
      break;
    }
    case 'rect-pipe': {
      // dimA = width (mm), dimB = height (mm), dimC = wall thickness (mm)
      if (!(dimA > 0) || !(dimB > 0) || !(dimC > 0) || dimA <= 2 * dimC || dimB <= 2 * dimC) {
        return null;
      }
      const areaMm2 = dimA * dimB - (dimA - 2 * dimC) * (dimB - 2 * dimC);
      kgPerMeter = (areaMm2 * density) / 1000;
      break;
    }
    default:
      return null;
  }

  const singlePieceKg = kgPerMeter * lengthM;
  return {
    kgPerMeter,
    singlePieceKg,
    totalKg: singlePieceKg * quantity,
  };
}

export default function WeightCalculatorCTA({
  defaultDensityKey = 'stainless-steel',
  materialName,
  presetKey = null,
  shapePreset = null,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [shape, setShape] = useState('sheet');
  const [metalKey, setMetalKey] = useState(defaultDensityKey);
  const [dimA, setDimA] = useState('1250');
  const [dimB, setDimB] = useState('2');
  const [dimC, setDimC] = useState('2');
  const [lengthM, setLengthM] = useState('2.5');
  const [quantity, setQuantity] = useState('1');

  const resolvedMaterialPreset = useMemo(
    () => resolveMaterialPreset(presetKey || materialName || defaultDensityKey),
    [presetKey, materialName, defaultDensityKey]
  );
  const calculatorUrl = shapePreset
    ? `/metal-weight-calculator?shape=${encodeURIComponent(shapePreset)}&material=${encodeURIComponent(resolvedMaterialPreset)}`
    : `/metal-weight-calculator?material=${encodeURIComponent(resolvedMaterialPreset)}`;

  useEffect(() => {
    setMetalKey(defaultDensityKey || 'stainless-steel');
  }, [defaultDensityKey]);

  const activeDensity = useMemo(
    () => METAL_DENSITIES.find((m) => m.key === metalKey)?.density || 7.85,
    [metalKey]
  );

  const result = useMemo(
    () =>
      computeWeightKg({
        shape,
        density: activeDensity,
        dimA: parseFloat(dimA),
        dimB: parseFloat(dimB),
        dimC: parseFloat(dimC),
        lengthM: parseFloat(lengthM),
        quantity: parseFloat(quantity),
      }),
    [shape, activeDensity, dimA, dimB, dimC, lengthM, quantity]
  );

  const handleShapeChange = (nextShape) => {
    setShape(nextShape);
    if (nextShape === 'sheet') {
      setDimA('1250');
      setDimB('2');
      setLengthM('2.5');
    } else if (nextShape === 'round-pipe') {
      setDimA('50.8');
      setDimB('2');
      setLengthM('6');
    } else if (nextShape === 'rect-pipe') {
      setDimA('50');
      setDimB('25');
      setDimC('2');
      setLengthM('6');
    } else {
      setDimA('25');
      setLengthM('6');
    }
  };

  return (
    <section className="py-6 pb-14 sm:pb-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="rounded-xl bg-bg border border-gray-200 px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center flex-shrink-0">
              <FaCalculator size={16} />
            </span>
            <div>
              <p className="font-display font-semibold text-primary text-sm sm:text-base">
                Need the weight for these sizes?
              </p>
              <p className="text-secondary text-xs sm:text-sm">
                Use our metal weight calculator for bars, sheets, plates, pipes and sections.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
            <Link
              to={calculatorUrl}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-dark text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <FaCalculator size={13} />
              <span>Weight Calculator</span>
              <HiArrowRight size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-primary hover:text-white border border-gray-300 text-primary text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              {isOpen ? <FaTimes size={13} /> : <FaCalculator size={13} />}
              <span>{isOpen ? 'Hide Quick Calc' : 'Quick Estimate'}</span>
            </button>
          </div>
        </div>

        {/* Collapsible Working Theoretical Weight Calculator */}
        {isOpen && (
          <div className="mt-4 rounded-xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Material &amp; Density
                </label>
                <select
                  value={metalKey}
                  onChange={(e) => setMetalKey(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-gray-300 text-xs sm:text-sm text-primary bg-white focus:outline-none focus:border-accent"
                >
                  {METAL_DENSITIES.map((m) => (
                    <option key={m.key} value={m.key}>
                      {m.label} ({m.density} g/cm³)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Product Shape
                </label>
                <select
                  value={shape}
                  onChange={(e) => handleShapeChange(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-gray-300 text-xs sm:text-sm text-primary bg-white focus:outline-none focus:border-accent"
                >
                  {SHAPES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  {shape === 'sheet'
                    ? 'Width (mm)'
                    : shape === 'round-bar'
                      ? 'Diameter (mm)'
                      : shape === 'square-bar'
                        ? 'Side (mm)'
                        : shape === 'hex-bar'
                          ? 'Across Flats (mm)'
                          : shape === 'round-pipe'
                            ? 'Outer Dia (mm)'
                            : 'Width (mm)'}
                </label>
                <input
                  type="number"
                  min="0.1"
                  step="any"
                  value={dimA}
                  onChange={(e) => setDimA(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-gray-300 text-xs sm:text-sm text-primary bg-white focus:outline-none focus:border-accent"
                />
              </div>

              {(shape === 'sheet' || shape === 'round-pipe' || shape === 'rect-pipe') && (
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    {shape === 'rect-pipe' ? 'Height (mm)' : shape === 'round-pipe' ? 'Wall Thickness (mm)' : 'Thickness (mm)'}
                  </label>
                  <input
                    type="number"
                    min="0.1"
                    step="any"
                    value={dimB}
                    onChange={(e) => setDimB(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-gray-300 text-xs sm:text-sm text-primary bg-white focus:outline-none focus:border-accent"
                  />
                </div>
              )}

              {shape === 'rect-pipe' && (
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    Wall Thickness (mm)
                  </label>
                  <input
                    type="number"
                    min="0.1"
                    step="any"
                    value={dimC}
                    onChange={(e) => setDimC(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-gray-300 text-xs sm:text-sm text-primary bg-white focus:outline-none focus:border-accent"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Length (meters)
                </label>
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  value={lengthM}
                  onChange={(e) => setLengthM(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-gray-300 text-xs sm:text-sm text-primary bg-white focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Quantity (pieces)
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-gray-300 text-xs sm:text-sm text-primary bg-white focus:outline-none focus:border-accent"
                />
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
              {result ? (
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                      Weight per Meter
                    </div>
                    <div className="font-display font-bold text-primary text-lg">
                      {result.kgPerMeter.toFixed(2)} kg/m
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                      Single Piece
                    </div>
                    <div className="font-display font-bold text-primary text-lg">
                      {result.singlePieceKg.toFixed(2)} kg
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                      Estimated Total Weight
                    </div>
                    <div className="font-display font-bold text-accent text-xl sm:text-2xl">
                      {result.totalKg.toFixed(2)} kg
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-red-600 font-medium">
                  Enter positive dimensions (wall thickness must be less than half of outer width/diameter).
                </p>
              )}

              <p className="text-[11px] text-secondary">
                Note: Theoretical estimate only. Actual mill supply weights may vary within standard tolerances.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
