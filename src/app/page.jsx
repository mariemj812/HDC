import React from 'react';
import HeroSection from '../components/organisms/HeroSection/HeroSection';
import WinterSeasonSection from '../components/organisms/WinterSeasonSection/WinterSeasonSection';
import ProductGrid from '../components/organisms/ProductGrid/ProductGrid';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <WinterSeasonSection />
      <ProductGrid />
    </main>
  );
}
