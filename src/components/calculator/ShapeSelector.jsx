import { METAL_SHAPES, getShapeDefinition } from '@/utils/metalWeightCalculator';

export default function ShapeSelector({ shapeId, onChange }) {
  const activeShape = getShapeDefinition(shapeId);

  return (
    <div>
      <label
        htmlFor="calc-shape-select"
        className="block text-[11px] font-bold uppercase tracking-[0.14em] text-primary mb-1.5"
      >
        1. Select Shape / Profile
      </label>
      <select
        id="calc-shape-select"
        value={shapeId}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg border border-gray-300 focus:border-accent text-sm font-medium text-primary bg-white outline-none transition-colors cursor-pointer"
      >
        {METAL_SHAPES.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>
      <p className="mt-1.5 text-xs text-secondary">
        {activeShape.shortDesc}
      </p>
    </div>
  );
}
