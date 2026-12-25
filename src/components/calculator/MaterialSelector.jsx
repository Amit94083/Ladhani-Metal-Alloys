import { useState, useMemo, useRef, useEffect } from 'react';
import { HiChevronDown, HiMagnifyingGlass, HiXMark } from 'react-icons/hi2';
import { MATERIAL_GROUPS, getMaterialOptionById } from '@/data/materialDensities';

export default function MaterialSelector({
  materialId,
  onSelectMaterial,
  densityValue,
  isCustomDensity,
  onChangeDensity,
  onResetDensity,
  densityError,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [showAdvancedDensity, setShowAdvancedDensity] = useState(false);
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  const selected = getMaterialOptionById(materialId) || MATERIAL_GROUPS[0].items[2];

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    } else {
      setSearch('');
    }
  }, [isOpen]);

  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return MATERIAL_GROUPS;
    return MATERIAL_GROUPS.map((grp) => ({
      group: grp.group,
      items: grp.items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.material.toLowerCase().includes(q) ||
          item.grade.toLowerCase().includes(q) ||
          grp.group.toLowerCase().includes(q)
      ),
    })).filter((grp) => grp.items.length > 0);
  }, [search]);

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <label
          htmlFor="calc-material-trigger"
          className="block text-[11px] font-bold uppercase tracking-[0.14em] text-primary"
        >
          2. Select Material / Grade
        </label>
        <span
          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
            isCustomDensity
              ? 'bg-accent-light border-accent/30 text-accent'
              : 'bg-bg border-gray-200 text-secondary'
          }`}
        >
          {isCustomDensity ? 'User-Supplied Density' : 'Standard Reference Density'}
        </span>
      </div>

      {/* Trigger button */}
      <button
        id="calc-material-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg border border-gray-300 hover:border-primary focus:border-accent bg-white flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
      >
        <div className="min-w-0">
          <div className="text-sm font-semibold text-primary truncate">
            {selected.name}
            <span className="text-secondary font-normal ml-1.5 text-xs">
              ({selected.group})
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-xs font-semibold text-primary bg-bg px-2 py-0.5 rounded border border-gray-200">
            {densityValue || selected.density} g/cm³
          </span>
          <HiChevronDown
            size={16}
            className={`text-secondary transition-transform duration-200 ${isOpen ? 'rotate-180 text-accent' : ''}`}
          />
        </div>
      </button>

      {/* Searchable Grouped Dropdown Popover */}
      {isOpen && (
        <div
          role="listbox"
          aria-label="Material and Grade Options"
          className="absolute left-0 right-0 top-full mt-1.5 z-40 bg-white rounded-xl border border-gray-300 shadow-xl overflow-hidden"
        >
          <div className="p-2.5 border-b border-gray-200 bg-bg">
            <div className="relative">
              <HiMagnifyingGlass
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search grade or metal (e.g. SS 316, Brass, Aluminium)..."
                aria-label="Search material or grade"
                className="w-full min-h-[38px] pl-9 pr-8 py-1.5 rounded-lg border border-gray-300 focus:border-accent bg-white text-xs sm:text-sm text-primary outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear material search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-accent cursor-pointer"
                >
                  <HiXMark size={15} />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-gray-100">
            {filteredGroups.length === 0 ? (
              <div className="p-4 text-center text-xs text-secondary">
                No matching grades found. Try clearing the search filter or enter a custom density below.
              </div>
            ) : (
              filteredGroups.map((grp) => (
                <div key={grp.group} className="py-1.5">
                  <div className="px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent bg-bg/60">
                    {grp.group}
                  </div>
                  {grp.items.map((item) => {
                    const isActive = item.id === materialId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onClick={() => {
                          onSelectMaterial(item);
                          setIsOpen(false);
                        }}
                        className={`w-full px-3.5 py-2 flex items-center justify-between gap-3 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-primary text-white font-semibold'
                            : 'text-primary hover:bg-bg'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate">{item.name}</div>
                          <div
                            className={`text-[11px] truncate ${
                              isActive ? 'text-white/75' : 'text-secondary'
                            }`}
                          >
                            {item.grade}
                          </div>
                        </div>
                        <span
                          className={`text-xs font-semibold flex-shrink-0 ${
                            isActive ? 'text-white' : 'text-secondary'
                          }`}
                        >
                          {item.density.toFixed(2)} g/cm³
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Advanced editable density option */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-secondary">
          Ref. standard: <strong className="text-primary">{selected.standard}</strong>
        </span>

        <button
          type="button"
          onClick={() => setShowAdvancedDensity((v) => !v)}
          className="text-xs font-semibold text-accent hover:text-accent-dark underline-offset-2 hover:underline cursor-pointer"
        >
          {showAdvancedDensity ? 'Hide Custom Density' : 'Edit Density (Advanced)'}
        </button>
      </div>

      {showAdvancedDensity && (
        <div className="mt-2.5 p-3.5 rounded-lg bg-bg border border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor="calc-density-input"
              className="text-[11px] font-bold uppercase tracking-wider text-primary"
            >
              Custom Density Override (g/cm³)
            </label>
            {isCustomDensity && (
              <button
                type="button"
                onClick={onResetDensity}
                className="text-[11px] font-semibold text-accent hover:underline cursor-pointer"
              >
                Reset to {selected.density.toFixed(2)} g/cm³
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input
              id="calc-density-input"
              type="number"
              min="0.01"
              step="0.01"
              value={densityValue}
              onChange={(e) => onChangeDensity(e.target.value)}
              className={`w-full min-h-[40px] px-3 py-1.5 rounded-lg border text-sm text-primary bg-white outline-none transition-colors ${
                densityError ? 'border-red-500' : 'border-gray-300 focus:border-accent'
              }`}
            />
            <span className="text-xs font-semibold text-secondary whitespace-nowrap">g/cm³</span>
          </div>
          {densityError && <p className="mt-1 text-xs text-red-600">{densityError}</p>}
          <p className="mt-1.5 text-[11px] text-secondary">
            Modifying density switches calculation basis from standard reference data to user-supplied value.
          </p>
        </div>
      )}
    </div>
  );
}
