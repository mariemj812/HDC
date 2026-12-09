"use client";

import React from 'react';
import { ArrowRight, Activity, Heart, Shield } from 'lucide-react';
import Badge from '../../atoms/Badge/Badge';
import Button from '../../atoms/Button/Button';
import StatItem from '../../molecules/StatItem/StatItem';
import HeroCarousel from '../../molecules/HeroCarousel/HeroCarousel';
import './HeroSection.css';

const HeroSection = () => {
  const heroImages = [
    "/images/hero-1.jpg",
    "/images/hero-2.jpg",
    "/images/hero-3.jpg",
    "/images/hero-4.jpg"
  ];

  return (
    <section className="hero-section">
      {/* Background decorations */}
      <div className="hero-bg-blob blob-1"></div>
      <div className="hero-bg-blob blob-2"></div>

      <div className="container hero-container">
        <div className="hero-content">
          <Badge icon={Activity} text="Depuis 2007 à vos côtés" delay={0} />

          <h1>
            Tous Engagés <br/><span className="text-gradient">Pour une meilleure santé</span>
          </h1>
          
          <p>
            HDC assure la distribution et la promotion des produits de santé et bien-être. 
            Des produits innovants, de haute qualité qui respectent votre organisme.
          </p>

          <div className="hero-cta-group">
            <Button to="/products" icon={ArrowRight}>Découvrir nos produits</Button>
            <Button to="/about" variant="outline">Qui sommes-nous ?</Button>
          </div>

          <div className="hero-stats">
            <StatItem icon={Heart} value="5" label="Pôles de Santé" color="var(--primary-blue)" />
            <StatItem icon={Shield} value="100%" label="Qualité Garantie" color="var(--secondary-teal)" />
          </div>
        </div>

        <div className="hero-visual">
          <HeroCarousel images={heroImages} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
