import { useState, useEffect } from 'react';
import { Routes, Route, useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import BackToTop from '@/components/BackToTop';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Loader from '@/components/Loader';
import Home from '@/pages/Home';
import ProductsPage from '@/pages/products/ProductsPage';
import StainlessSteelPage from '@/pages/products/StainlessSteelPage';
import GradeDetailPage from '@/pages/products/GradeDetailPage';
import StainlessSteelSheetPage from '@/pages/products/StainlessSteelSheetPage';
import StainlessSteelProductPage from '@/pages/products/StainlessSteelProductPage';
import ProductFormDetailPage from '@/pages/products/ProductFormDetailPage';
import MaterialCategoryPage from '@/pages/products/MaterialCategoryPage';
import ProductDetailPage from '@/pages/products/ProductDetailPage';
import MsGratingsPage from '@/pages/products/MsGratingsPage';
import MsWalkwayPanelsPage from '@/pages/products/MsWalkwayPanelsPage';
import MetalWeightCalculatorPage from '@/pages/MetalWeightCalculatorPage';
import NotFoundPage from '@/pages/NotFoundPage';
import LegalPage from '@/pages/LegalPage';
import { getStainlessGradeBySlug } from '@/data/stainlessSteel';
import { resolveStainlessProductBySlug } from '@/data/stainlessSteelProducts';
import { useLenis } from '@/hooks';

function StainlessItemRoute({ scrollTo }) {
  const { itemSlug } = useParams();
  if (itemSlug === 'sheets' || itemSlug === 'sheet') {
    return <StainlessSteelSheetPage scrollTo={scrollTo} />;
  }
  if (getStainlessGradeBySlug(itemSlug)) {
    return <GradeDetailPage gradeSlug={itemSlug} scrollTo={scrollTo} />;
  }
  if (resolveStainlessProductBySlug(itemSlug)) {
    return <StainlessSteelProductPage productSlug={itemSlug} scrollTo={scrollTo} />;
  }
  return (
    <ProductFormDetailPage
      scrollTo={scrollTo}
      overrideCategorySlug="stainless-steel"
      overrideProductSlug={itemSlug}
    />
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollTo } = useLenis();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Loader isLoading={isLoading} />
      <ScrollProgress />
      <Navbar scrollTo={scrollTo} />
      <Routes>
        <Route path="/" element={<Home scrollTo={scrollTo} />} />
        <Route path="/products" element={<ProductsPage scrollTo={scrollTo} />} />
        <Route path="/products/stainless-steel" element={<StainlessSteelPage scrollTo={scrollTo} />} />
        <Route path="/products/stainless-steel/:itemSlug" element={<StainlessItemRoute scrollTo={scrollTo} />} />
        <Route path="/products/mild-steel/ms-gratings" element={<MsGratingsPage scrollTo={scrollTo} />} />
        <Route path="/products/mild-steel/ms-gratings-walkway-panels" element={<MsWalkwayPanelsPage scrollTo={scrollTo} />} />
        <Route path="/products/:categorySlug" element={<MaterialCategoryPage scrollTo={scrollTo} />} />
        <Route path="/products/:categorySlug/:productSlug" element={<ProductDetailPage scrollTo={scrollTo} />} />
        <Route path="/metal-weight-calculator" element={<MetalWeightCalculatorPage scrollTo={scrollTo} />} />
        <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
        <Route path="/terms-of-service" element={<LegalPage type="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <BackToTop scrollTo={scrollTo} />
      <FloatingWhatsApp />
    </>
  );
}
