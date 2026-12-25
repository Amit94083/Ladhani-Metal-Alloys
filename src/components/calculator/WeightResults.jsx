import { useState } from 'react';
import { FaCopy, FaCheck, FaPrint } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi2';
import { formatWeight, formatDimensionsSummary, getShapeDefinition } from '@/utils/metalWeightCalculator';

export default function WeightResults({
  calculation,
  shapeId,
  material,
  densityUsed,
  isCustomDensity,
  dimensions,
  onRequestQuote,
}) {
  const [copied, setCopied] = useState(false);
  const shape = getShapeDefinition(shapeId);
  const qty = dimensions?.quantity || '1';
  const dimSummary = formatDimensionsSummary(shapeId, dimensions);

  const handleCopy = async () => {
    if (!calculation?.valid) return;
    const text = [
      'Ladhani Metal Alloys — Theoretical Weight Estimate',
      `Shape: ${shape.label}`,
      `Material / Grade: ${material.name} (${material.grade})`,
      `Density: ${densityUsed} g/cm³ (${isCustomDensity ? 'User-Supplied' : 'Standard Reference'})`,
      `Dimensions: ${dimSummary}`,
      `Quantity: ${qty} pcs`,
      `Weight per Piece: ${formatWeight(calculation.weightPerPieceKg)} kg (${formatWeight(calculation.weightPerPieceLbs)} lbs)`,
      `Total Estimated Weight: ${formatWeight(calculation.totalWeightKg)} kg (${formatWeight(calculation.totalWeightLbs)} lbs)`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked in headless context
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col h-full justify-between space-y-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              ESTIMATED RESULT
            </span>
            <h3 className="font-display font-bold text-primary text-lg sm:text-xl">
              Theoretical Weight Summary
            </h3>
          </div>

          <div className="flex items-center gap-2 print:hidden">
            <button
              type="button"
              disabled={!calculation?.valid}
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:border-accent text-xs font-semibold text-primary transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {copied ? <FaCheck className="text-accent" size={11} /> : <FaCopy size={11} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              type="button"
              disabled={!calculation?.valid}
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:border-primary text-xs font-semibold text-primary transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <FaPrint size={11} />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Two Prominent Result Cards */}
        {calculation?.valid ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* WEIGHT PER PIECE */}
            <div className="rounded-xl border border-gray-200 bg-bg p-4 sm:p-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-secondary mb-1.5">
                WEIGHT PER PIECE
              </div>
              <div
                data-testid="weight-per-piece-kg"
                className="font-display font-bold text-primary text-2xl sm:text-3xl tracking-tight"
              >
                {formatWeight(calculation.weightPerPieceKg)} <span className="text-base font-semibold">kg</span>
              </div>
              <div
                data-testid="weight-per-piece-lbs"
                className="text-xs sm:text-sm font-medium text-secondary mt-1"
              >
                {formatWeight(calculation.weightPerPieceLbs)} lbs
              </div>
              {calculation.kgPerMeter !== null && (
                <div className="mt-2 pt-2 border-t border-gray-200 text-[11px] text-secondary">
                  Unit rate: <strong className="text-primary">{formatWeight(calculation.kgPerMeter)} kg/m</strong>
                </div>
              )}
            </div>

            {/* TOTAL WEIGHT */}
            <div className="rounded-xl border-2 border-primary bg-primary text-white p-4 sm:p-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/75 mb-1.5">
                TOTAL WEIGHT ({qty} {Number(qty) === 1 ? 'PC' : 'PCS'})
              </div>
              <div
                data-testid="total-weight-kg"
                className="font-display font-bold text-white text-2xl sm:text-3xl tracking-tight"
              >
                {formatWeight(calculation.totalWeightKg)} <span className="text-base font-semibold text-white/85">kg</span>
              </div>
              <div
                data-testid="total-weight-lbs"
                className="text-xs sm:text-sm font-medium text-white/80 mt-1"
              >
                {formatWeight(calculation.totalWeightLbs)} lbs
              </div>
              <div className="mt-2 pt-2 border-t border-white/15 text-[11px] text-white/75">
                Theoretical estimate only
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-gray-200 bg-bg p-6 text-center">
            <p className="font-display font-semibold text-primary text-sm sm:text-base">
              Enter valid positive dimensions to calculate theoretical weight.
            </p>
            <p className="text-xs text-secondary mt-1">
              Check highlighted fields or wall-thickness constraints on the left.
            </p>
          </div>
        )}

        {/* Selected Parameters Recap */}
        <dl className="mt-4 rounded-xl border border-gray-200 bg-white divide-y divide-gray-200 text-xs sm:text-sm">
          <div className="px-4 py-2.5 flex flex-wrap justify-between gap-2">
            <dt className="text-secondary font-medium">Shape</dt>
            <dd className="font-semibold text-primary">{shape.label}</dd>
          </div>
          <div className="px-4 py-2.5 flex flex-wrap justify-between gap-2">
            <dt className="text-secondary font-medium">Material / Grade</dt>
            <dd className="font-semibold text-primary text-right">{material.name}</dd>
          </div>
          <div className="px-4 py-2.5 flex flex-wrap justify-between gap-2">
            <dt className="text-secondary font-medium">Density Used</dt>
            <dd className="font-semibold text-primary text-right">
              {densityUsed} g/cm³ ({isCustomDensity ? 'User-Supplied' : 'Standard Ref.'})
            </dd>
          </div>
          <div className="px-4 py-2.5 flex flex-wrap justify-between gap-2">
            <dt className="text-secondary font-medium">Dimensions</dt>
            <dd className="font-semibold text-primary text-right">{dimSummary}</dd>
          </div>
          <div className="px-4 py-2.5 flex flex-wrap justify-between gap-2">
            <dt className="text-secondary font-medium">Quantity</dt>
            <dd className="font-semibold text-primary">{qty} pcs</dd>
          </div>
        </dl>
      </div>

      {/* Quotation Bridge CTA & Theoretical Disclaimer */}
      <div className="pt-4 border-t border-gray-200 space-y-3 print:hidden">
        <div className="rounded-xl bg-bg border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-display font-bold text-primary text-sm sm:text-base">
              Need a quotation for this material?
            </div>
            <div className="text-xs text-secondary mt-0.5">
              Prefill the enquiry form below with your calculated shape, grade, dimensions &amp; weight.
            </div>
          </div>

          <button
            type="button"
            disabled={!calculation?.valid}
            onClick={onRequestQuote}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-dark text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer flex-shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <span>Request a Quote</span>
            <HiArrowRight size={14} />
          </button>
        </div>

        <p className="text-[11px] text-secondary leading-relaxed">
          <strong className="text-primary">Theoretical Estimate Disclaimer:</strong> All results show theoretical estimated weight using standard reference or user-supplied density. Actual supplied weight can differ due to dimensional tolerances, rolling mill radii, manufacturing processes, material density variation, and applicable ASTM / IS / EN standards.
        </p>
      </div>
    </div>
  );
}
