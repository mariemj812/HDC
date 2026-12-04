"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, Heart, Shield } from 'lucide-react';
import Badge from '../../atoms/Badge/Badge';
import Button from '../../atoms/Button/Button';
import StatItem from '../../molecules/StatItem/StatItem';
import HeroCarousel from '../../molecules/HeroCarousel/HeroCarousel';
import { slideUp } from '../../../design-system/animations';
import './HeroSection.css';

const HeroSection = () => {
  const heroImages = [
    "/images/hero-1.png",
    "/images/hero-2.png",
    "/images/hero-3.png",
    "/images/hero-4.png"
  ];

  return (
    <section className="hero-section">
      {/* Background decorations */}
      <div className="hero-bg-blob blob-1"></div>
      <div className="hero-bg-blob blob-2"></div>

      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Badge icon={Activity} text="Depuis 2007 à vos côtés" delay={0.3} />

          <motion.h1 variants={slideUp} initial="hidden" animate="show">
            Tous Engagés <br/><span className="text-gradient">Pour une meilleure santé</span>
          </motion.h1>
          
          <motion.p variants={slideUp} initial="hidden" animate="show">
            HDC assure la distribution et la promotion des produits de santé et bien-être. 
            Des produits innovants, de haute qualité qui respectent votre organisme.
          </motion.p>

          <div className="hero-cta-group">
            <Button to="/products" icon={ArrowRight}>Découvrir nos produits</Button>
            <Button to="/about" variant="outline">Qui sommes-nous ?</Button>
          </div>

          <div className="hero-stats">
            <StatItem icon={Heart} value="5" label="Pôles de Santé" color="var(--primary-blue)" />
            <StatItem icon={Shield} value="100%" label="Qualité Garantie" color="var(--secondary-teal)" />
          </div>
        </motion.div>

        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <HeroCarousel images={heroImages} />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
