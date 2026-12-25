import { Link } from 'react-router-dom';
import { HiChevronRight, HiHome } from 'react-icons/hi2';

export default function ProductBreadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-secondary">
        <li className="inline-flex items-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-secondary hover:text-accent transition-colors font-medium py-1"
          >
            <HiHome size={14} className="flex-shrink-0" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5 min-w-0">
              <HiChevronRight size={13} className="text-gray-400 flex-shrink-0" aria-hidden="true" />
              {isLast || !item.to ? (
                <span className="font-semibold text-accent truncate" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="text-secondary hover:text-accent transition-colors font-medium py-1 truncate"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
