import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiHome } from 'react-icons/hi2';
import { FaCalculator, FaCubes } from 'react-icons/fa';
import { usePageSeo } from '@/utils/seo';

export default function NotFoundPage() {
  usePageSeo({
    title: '404 — Page Not Found',
    description:
      'The requested page could not be found on Ladhani Metal Alloys. Browse our ferrous and non-ferrous metal catalogue or use the Metal Weight Calculator.',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <main className="bg-bg min-h-screen pt-28 pb-20 flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 w-full">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 sm:p-12 text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/20 mb-4">
            Error 404
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-primary tracking-tight">
            Page Not Found
          </h1>
          <p className="mt-4 text-secondary text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            The page you are looking for does not exist or may have moved. Use the links below to explore our ferrous and non-ferrous metal catalogue or estimate weights.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
            <Link
              to="/"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-dark text-white font-display font-semibold text-sm shadow-sm transition-colors"
            >
              <HiHome size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/products"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-bg text-primary border border-primary/80 font-display font-semibold text-sm transition-colors"
            >
              <FaCubes size={14} className="text-accent" aria-hidden="true" />
              <span>Explore Products</span>
              <HiArrowRight size={15} aria-hidden="true" />
            </Link>

            <Link
              to="/metal-weight-calculator"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-bg hover:bg-gray-100 text-primary border border-gray-200 font-display font-semibold text-sm transition-colors"
            >
              <FaCalculator size={14} className="text-accent" aria-hidden="true" />
              <span>Weight Calculator</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
