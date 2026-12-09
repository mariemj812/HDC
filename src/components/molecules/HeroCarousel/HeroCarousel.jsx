"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Heart } from 'lucide-react';
import './HeroCarousel.css';

const HeroCarousel = ({ images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length === 0) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [images]);

  return (
    <div className="hero-glass-card glass">
      <div className="hero-card-inner">
        <div className="floating-element float-1 glass">
          <Activity size={32} color="var(--primary-blue)" />
        </div>
        <div className="floating-element float-2 glass">
          <Heart size={32} color="var(--secondary-teal)" />
        </div>
        
        <AnimatePresence initial={false} mode="wait">
          {images && images.length > 0 && (
            <motion.img 
              key={currentImageIndex}
              src={images[currentImageIndex]} 
              alt="HDC Pharma Medical Tech" 
              className="hero-image"
              width={800}
              height={800}
              fetchPriority={currentImageIndex === 0 ? 'high' : 'auto'}
              decoding={currentImageIndex === 0 ? 'sync' : 'async'}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{ position: 'absolute', top: 0, left: 0 }}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HeroCarousel;
