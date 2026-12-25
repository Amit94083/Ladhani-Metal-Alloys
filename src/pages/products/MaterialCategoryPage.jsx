import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMaterialBySlug } from '@/data/materials';
import { usePageSeo } from '@/utils/seo';
import MaterialDetailPage from '@/components/products/MaterialDetailPage';

export default function MaterialCategoryPage({ scrollTo }) {
  const { categorySlug } = useParams();
  const material = getMaterialBySlug(categorySlug);

  usePageSeo({
    title: material ? `${material.name} — Grades, Product Forms & Specifications` : 'Material Not Found',
    description: material
      ? `${material.shortDesc} Supplied by ISO 9001:2015 certified Ladhani Metal Alloys.`
      : 'Explore Ferrous and Non-Ferrous metals at Ladhani Metal Alloys.',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [categorySlug]);

  if (!material) {
    return (
      <main className="min-h-screen bg-bg pt-32 pb-20 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-xl border border-gray-200 p-8 text-center">
          <h1 className="font-display font-bold text-primary text-2xl mb-2">
            Material Category Not Found
          </h1>
          <p className="text-secondary text-sm mb-6">
            The requested material category could not be located. Browse all Ferrous and Non-Ferrous categories below.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors"
          >
            Back to Our Products
          </Link>
        </div>
      </main>
    );
  }

  return <MaterialDetailPage material={material} scrollTo={scrollTo} />;
}
