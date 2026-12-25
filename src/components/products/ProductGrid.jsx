export default function ProductGrid({ children, columns = 4 }) {
  const colClass =
    columns === 3
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  return <div className={`grid ${colClass} gap-5 sm:gap-6`}>{children}</div>;
}
