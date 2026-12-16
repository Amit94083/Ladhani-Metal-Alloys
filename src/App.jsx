import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import BackToTop from '@/components/BackToTop';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Loader from '@/components/Loader';
import Home from '@/pages/Home';
import { useLenis } from '@/hooks';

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
      <Home scrollTo={scrollTo} />
      <Footer />
      <BackToTop scrollTo={scrollTo} />
      <FloatingWhatsApp />
    </>
  );
}
