"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from '../components/organisms/HeroSection/HeroSection';
import WinterSeasonSection from '../components/organisms/WinterSeasonSection/WinterSeasonSection';
import ProductGrid from '../components/organisms/ProductGrid/ProductGrid';

export default function Home() {
  return (
    <AnimatePresence mode="wait">
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <HeroSection />
        <WinterSeasonSection />
        <ProductGrid />
      </motion.main>
    </AnimatePresence>
  );
}
