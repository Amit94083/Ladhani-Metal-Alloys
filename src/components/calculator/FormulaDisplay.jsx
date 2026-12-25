import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi2';
import { formatWeight, LBS_PER_KG } from '@/utils/metalWeightCalculator';

export default function FormulaDisplay({
  calculation,
  quantity,
  densityUsed,
  isCustomDensity,
}) {
  const [isOpen, setIsOpen] = useState(false);

  if (!calculation?.valid || !calculation.formulaInfo) return null;

  const { formulaInfo, weightPerPieceKg, weightPerPieceLbs, totalWeightKg, totalWeightLbs } = calculation;
  const qty = Number(quantity) || 1;

  return (
    <div className="mt-6 rounded-xl border border-gray-200 bg-bg/70 overflow-hidden print:block">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((v) => !v)}
        className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left bg-white hover:bg-bg transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
          <span className="font-display font-bold text-primary text-sm sm:text-base">
            Formula Used
          </span>
          <span className="text-xs text-secondary hidden sm:inline">
            — {formulaInfo.title}
          </span>
        </div>

        <HiChevronDown
          size={18}
          className={`text-secondary transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-accent' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="px-5 py-4 border-t border-gray-200 space-y-3 text-xs sm:text-sm text-secondary">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-lg bg-white border border-gray-200 p-3.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-accent mb-1">
                Mathematical Formula
              </div>
              <div className="font-mono text-xs sm:text-sm text-primary break-words">
                {formulaInfo.generalFormula}
              </div>
              <div className="mt-1.5 text-[11px] text-secondary">
                {formulaInfo.areaNote}
              </div>
            </div>

            <div className="rounded-lg bg-white border border-gray-200 p-3.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-accent mb-1">
                Substituted Calculation
              </div>
              <div className="font-mono text-xs sm:text-sm text-primary break-words">
                Weight / pc = {formulaInfo.substitutedFormula}
              </div>
              <div className="mt-1.5 text-[11px] text-secondary">
                Density = <strong className="text-primary">{densityUsed} g/cm³</strong> (
                {isCustomDensity ? 'User-supplied override' : 'Standard reference data'})
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white border border-gray-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <strong className="text-primary">Per Piece Result:</strong>{' '}
              <span className="font-mono text-primary font-semibold">
                {formatWeight(weightPerPieceKg)} kg
              </span>{' '}
              = {formatWeight(weightPerPieceLbs)} lbs{' '}
              <span className="text-[11px] text-secondary">(1 kg = {LBS_PER_KG} lbs)</span>
            </div>
            <div>
              <strong className="text-primary">Total ({qty} pcs):</strong>{' '}
              <span className="font-mono text-accent font-bold">
                {formatWeight(weightPerPieceKg)} × {qty} = {formatWeight(totalWeightKg)} kg
              </span>{' '}
              ({formatWeight(totalWeightLbs)} lbs)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
