import { useState, useCallback } from 'react';
import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Products from '@/components/home/Products';
import Process from '@/components/home/Process';
import Industries from '@/components/home/Industries';
import QualityAssurance from '@/components/home/QualityAssurance';
import Statistics from '@/components/home/Statistics';
import ClientLogos from '@/components/home/ClientLogos';
import Gallery from '@/components/home/Gallery';
import FAQ from '@/components/home/FAQ';
import CTA from '@/components/home/CTA';
import Contact from '@/components/home/Contact';

export default function Home({ scrollTo }) {
  const [categoryTrigger, setCategoryTrigger] = useState(null);

  const handleHeroCategorySelect = useCallback((category) => {
    setCategoryTrigger({ category, nonce: Date.now() });
  }, []);

  return (
    <main>
      <Hero scrollTo={scrollTo} onSelectCategory={handleHeroCategorySelect} />
      <About />
      <WhyChooseUs />
      <Statistics />
      <Products scrollTo={scrollTo} categoryTrigger={categoryTrigger} />
      <Process />
      <Industries />
      <QualityAssurance />
      <ClientLogos />
      <Gallery />
      <FAQ />
      <CTA scrollTo={scrollTo} />
      <Contact />
    </main>
  );
}
