import { FaRedo, FaEraser } from 'react-icons/fa';
import { getShapeDefinition } from '@/utils/metalWeightCalculator';

export default function DimensionInputs({
  shapeId,
  dimensions,
  errors,
  geometryError,
  useCustomSectionRate,
  customKgPerMeter,
  onToggleSectionRate,
  onChangeCustomKgPerMeter,
  onChangeDimension,
  onReset,
  onClear,
}) {
  const shape = getShapeDefinition(shapeId);

  return (
    <div className="pt-4 border-t border-gray-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          3. Enter Dimensions &amp; Quantity
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-bg hover:bg-gray-200 border border-gray-200 text-xs font-semibold text-primary transition-colors cursor-pointer"
          >
            <FaRedo size={10} />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-accent-light border border-gray-200 hover:border-accent/30 text-xs font-semibold text-secondary hover:text-accent transition-colors cursor-pointer"
          >
            <FaEraser size={11} />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {shape.fields.map((field) => {
          const err = errors?.[field.key];
          return (
            <div key={field.key}>
              <label
                htmlFor={`dim-${field.key}`}
                className="block text-xs font-semibold text-primary mb-1"
              >
                {field.label}
              </label>
              <div className="relative flex items-center">
                <input
                  id={`dim-${field.key}`}
                  type="number"
                  min={field.integer ? '1' : '0.01'}
                  step={field.integer ? '1' : 'any'}
                  value={dimensions?.[field.key] ?? ''}
                  onChange={(e) => onChangeDimension(field.key, e.target.value)}
                  placeholder={`Enter ${field.label}`}
                  className={`w-full min-h-[44px] pl-3.5 pr-12 py-2 rounded-lg border text-sm text-primary bg-white outline-none transition-colors ${
                    err ? 'border-red-500 bg-red-50/30' : 'border-gray-300 focus:border-accent'
                  }`}
                />
                <span className="absolute right-3 text-xs font-semibold text-secondary pointer-events-none">
                  {field.unit}
                </span>
              </div>
              {err && <p className="mt-1 text-xs text-red-600">{err}</p>}
            </div>
          );
        })}
      </div>

      {/* Optional manufacturer section weight (kg/m) override for rolled structural profiles */}
      {shape.supportsSectionOverride && (
        <div className="mt-4 p-3.5 rounded-lg bg-bg border border-gray-200">
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={useCustomSectionRate}
              onChange={(e) => onToggleSectionRate(e.target.checked)}
              className="mt-0.5 rounded border-gray-300 text-accent focus:ring-accent"
            />
            <span className="text-xs text-primary leading-relaxed">
              <strong>Use manufacturer-supplied linear weight (kg/m)</strong> for exact rolled profiles with root fillets/tapered flanges
            </span>
          </label>

          {useCustomSectionRate && (
            <div className="mt-2.5">
              <div className="relative flex items-center max-w-xs">
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  value={customKgPerMeter}
                  onChange={(e) => onChangeCustomKgPerMeter(e.target.value)}
                  placeholder="e.g. 9.56"
                  aria-label="Manufacturer linear weight kg/m"
                  className={`w-full min-h-[40px] pl-3 pr-14 py-1.5 rounded-lg border text-sm text-primary bg-white outline-none transition-colors ${
                    errors?.customKgPerMeter ? 'border-red-500' : 'border-gray-300 focus:border-accent'
                  }`}
                />
                <span className="absolute right-3 text-xs font-semibold text-secondary pointer-events-none">
                  kg/m
                </span>
              </div>
              {errors?.customKgPerMeter && (
                <p className="mt-1 text-xs text-red-600">{errors.customKgPerMeter}</p>
              )}
            </div>
          )}
        </div>
      )}

      {geometryError && (
        <div
          role="alert"
          className="mt-4 p-3.5 rounded-lg bg-accent-light border border-accent/30 text-xs sm:text-sm font-medium text-accent"
        >
          {geometryError}
        </div>
      )}
    </div>
  );
}
