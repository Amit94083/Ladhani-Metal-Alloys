import { HiMagnifyingGlass, HiXMark } from 'react-icons/hi2';

export default function ProductSearch({ value, onChange, placeholder = 'Search metals, products, grades, standards...' }) {
  return (
    <div className="relative w-full">
      <HiMagnifyingGlass
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        size={18}
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full min-h-[46px] pl-10 pr-10 py-2.5 rounded-xl bg-white border border-gray-300 text-sm text-primary placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 transition-all"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg text-gray-400 hover:text-primary hover:bg-gray-100 flex items-center justify-center cursor-pointer transition-colors"
        >
          <HiXMark size={16} />
        </button>
      )}
    </div>
  );
}
