import { useState, useMemo, useEffect } from 'react';
import {
  getDefaultDimensions,
  calculateMetalWeight,
  getShapeDefinition,
  formatWeight,
  formatDimensionsSummary,
} from '@/utils/metalWeightCalculator';
import { getMaterialOptionById, resolveMaterialPreset } from '@/data/materialDensities';
import ShapeSelector from './ShapeSelector';
import MaterialSelector from './MaterialSelector';
import DimensionInputs from './DimensionInputs';
import WeightResults from './WeightResults';
import FormulaDisplay from './FormulaDisplay';

export default function MetalWeightCalculator({
  initialMaterialHint = 'ss-304',
  initialShapeId = 'round-bar',
  selectedMaterialIdExternal = null,
  onQuotePrefill,
}) {
  const [shapeId, setShapeId] = useState(initialShapeId);
  const [materialId, setMaterialId] = useState(() => resolveMaterialPreset(initialMaterialHint));
  const [densityInput, setDensityInput] = useState(() => {
    const resolved = resolveMaterialPreset(initialMaterialHint);
    return String(getMaterialOptionById(resolved)?.density ?? 7.93);
  });
  const [isCustomDensity, setIsCustomDensity] = useState(false);
  const [dimensions, setDimensions] = useState(() => getDefaultDimensions(initialShapeId));
  const [useCustomSectionRate, setUseCustomSectionRate] = useState(false);
  const [customKgPerMeter, setCustomKgPerMeter] = useState('');

  // Sync if URL query parameter or external DensityReference click changes material
  useEffect(() => {
    if (!initialMaterialHint) return;
    const resolved = resolveMaterialPreset(initialMaterialHint);
    const opt = getMaterialOptionById(resolved);
    if (opt) {
      setMaterialId(opt.id);
      setDensityInput(String(opt.density));
      setIsCustomDensity(false);
    }
  }, [initialMaterialHint]);

  useEffect(() => {
    if (!selectedMaterialIdExternal) return;
    const opt = getMaterialOptionById(selectedMaterialIdExternal);
    if (opt) {
      setMaterialId(opt.id);
      setDensityInput(String(opt.density));
      setIsCustomDensity(false);
    }
  }, [selectedMaterialIdExternal]);

  const activeMaterial = useMemo(
    () => getMaterialOptionById(materialId) || getMaterialOptionById('ss-304'),
    [materialId]
  );

  const handleShapeChange = (nextShapeId) => {
    setShapeId(nextShapeId);
    setDimensions(getDefaultDimensions(nextShapeId));
    setUseCustomSectionRate(false);
    setCustomKgPerMeter('');
  };

  const handleSelectMaterial = (item) => {
    setMaterialId(item.id);
    setDensityInput(String(item.density));
    setIsCustomDensity(false);
  };

  const handleChangeDensity = (val) => {
    setDensityInput(val);
    setIsCustomDensity(Number(val) !== activeMaterial.density);
  };

  const handleResetDensity = () => {
    setDensityInput(String(activeMaterial.density));
    setIsCustomDensity(false);
  };

  const handleChangeDimension = (key, value) => {
    setDimensions((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetAll = () => {
    setDimensions(getDefaultDimensions(shapeId));
    setDensityInput(String(activeMaterial.density));
    setIsCustomDensity(false);
    setUseCustomSectionRate(false);
    setCustomKgPerMeter('');
  };

  const handleClearAll = () => {
    const def = getShapeDefinition(shapeId);
    const cleared = {};
    def.fields.forEach((f) => {
      cleared[f.key] = f.key === 'quantity' ? '1' : '';
    });
    setDimensions(cleared);
    setCustomKgPerMeter('');
  };

  const calculation = useMemo(
    () =>
      calculateMetalWeight({
        shapeId,
        dimensions,
        densityGcm3: densityInput,
        customKgPerMeter,
        useCustomSectionRate,
      }),
    [shapeId, dimensions, densityInput, customKgPerMeter, useCustomSectionRate]
  );

  const handleRequestQuote = () => {
    if (!calculation?.valid) return;
    const shape = getShapeDefinition(shapeId);
    const qty = dimensions?.quantity || '1';
    onQuotePrefill?.({
      material: activeMaterial.material,
      grade: activeMaterial.grade,
      form: shape.label,
      size: formatDimensionsSummary(shapeId, dimensions),
      quantity: `${qty} pcs (Est. ${formatWeight(calculation.totalWeightKg)} kg)`,
      message: `Theoretical Weight Calculation Reference — Shape: ${shape.label}, Material: ${activeMaterial.name} (${densityInput} g/cm³), Dimensions: ${formatDimensionsSummary(shapeId, dimensions)}, Quantity: ${qty} pcs, Estimated Total Weight: ${formatWeight(calculation.totalWeightKg)} kg (${formatWeight(calculation.totalWeightLbs)} lbs). Please share availability & quotation.`,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
        {/* Left Column: Inputs */}
        <div className="lg:col-span-6 space-y-5 min-w-0">
          <ShapeSelector shapeId={shapeId} onChange={handleShapeChange} />

          <MaterialSelector
            materialId={materialId}
            onSelectMaterial={handleSelectMaterial}
            densityValue={densityInput}
            isCustomDensity={isCustomDensity}
            onChangeDensity={handleChangeDensity}
            onResetDensity={handleResetDensity}
            densityError={calculation?.errors?.density}
          />

          <DimensionInputs
            shapeId={shapeId}
            dimensions={dimensions}
            errors={calculation?.errors}
            geometryError={calculation?.geometryError}
            useCustomSectionRate={useCustomSectionRate}
            customKgPerMeter={customKgPerMeter}
            onToggleSectionRate={setUseCustomSectionRate}
            onChangeCustomKgPerMeter={setCustomKgPerMeter}
            onChangeDimension={handleChangeDimension}
            onReset={handleResetAll}
            onClear={handleClearAll}
          />
        </div>

        {/* Right Column: Automatic Real-Time Results */}
        <div className="lg:col-span-6 lg:border-l lg:border-gray-200 lg:pl-9 min-w-0">
          <WeightResults
            calculation={calculation}
            shapeId={shapeId}
            material={activeMaterial}
            densityUsed={densityInput}
            isCustomDensity={isCustomDensity}
            dimensions={dimensions}
            onRequestQuote={handleRequestQuote}
          />
        </div>
      </div>

      {/* Collapsible Formula Breakdown */}
      <FormulaDisplay
        calculation={calculation}
        quantity={dimensions?.quantity}
        densityUsed={densityInput}
        isCustomDensity={isCustomDensity}
      />
    </div>
  );
}
