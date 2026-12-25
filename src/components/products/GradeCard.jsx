import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';

export default function GradeCard({ grade, to, onClick, isSelected = false }) {
  const symbol = grade.symbol || 'SS';

  const cardClasses = `group w-full min-w-0 h-full flex items-center justify-between gap-3 rounded-full bg-white border px-4 py-2.5 transition-all duration-200 shadow-2xs ${
    isSelected
      ? 'border-accent ring-2 ring-accent/20 bg-accent-light/40'
      : 'border-gray-200 hover:border-accent hover:shadow-md'
  }`;

  const subtitle = grade.uns || grade.standard;

  const content = (
    <>
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {/* Small circular dark-navy icon with white SS symbol */}
        <span
          className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-display font-bold text-xs tracking-tight flex-shrink-0"
          aria-hidden="true"
        >
          {symbol}
        </span>

        <div className="min-w-0 text-left">
          <span className="block font-display font-bold text-primary text-xs sm:text-sm leading-tight truncate">
            {grade.name}
          </span>
          {subtitle && (
            <div className="text-[11px] font-medium text-secondary truncate mt-0.5">
              {subtitle}
            </div>
          )}
        </div>
      </div>

      <HiArrowRight
        size={15}
        className="text-primary group-hover:text-accent group-hover:translate-x-0.5 transition-all flex-shrink-0"
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cardClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`${cardClasses} cursor-pointer`}>
      {content}
    </button>
  );
}
