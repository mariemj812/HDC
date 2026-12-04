"use client";

import React from 'react';
import { motion } from 'framer-motion';
import BrandCard from '../../molecules/BrandCard/BrandCard';
import { staggerContainer, popIn } from '../../../design-system/animations';
import marquesData from '../../../data/marques.json';
import './BrandGrid.css';

const BrandGrid = () => {
  return (
    <section className="marques-section" id="marques">
      <div className="marques-hero">
        <img src="/images/marques/hero_star.png" alt="Nos Big Brands" className="marques-hero-bg" />
        <div className="marques-hero-overlay" />
        <div className="container">
          <motion.div 
            className="marques-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Nos <span className="text-gradient">Big Brands</span></h1>
            <p>
              Découvrez nos principales marques ombrelles reconnues pour leur qualité 
              et leur efficacité, couvrant plusieurs besoins thérapeutiques essentiels.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container marques-grid-container">

        <motion.div 
          className="marques-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {marquesData.map((marque) => (
            <BrandCard key={marque.id} brand={marque} itemVariants={popIn} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BrandGrid;
