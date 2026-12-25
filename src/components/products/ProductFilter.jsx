const FILTER_OPTIONS = [
  { id: 'All', label: 'All Metals' },
  { id: 'Ferrous', label: 'Ferrous Metals' },
  { id: 'Non-Ferrous', label: 'Non-Ferrous Metals' },
];

export default function ProductFilter({ activeType, onChange, counts }) {
  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="tablist"
      aria-label="Filter metals by Ferrous or Non-Ferrous"
    >
      {FILTER_OPTIONS.map((opt) => {
        const isActive = activeType === opt.id;
        const count = counts?.[opt.id];
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.id)}
            className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-accent text-white border-accent shadow-sm'
                : 'bg-white text-primary border-gray-300 hover:border-primary/50'
            }`}
          >
            <span>{opt.label}</span>
            {typeof count === 'number' && (
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-secondary'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
