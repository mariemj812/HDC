"use client";

import React from 'react';
import { motion } from 'framer-motion';
import GammeCard from '../../molecules/GammeCard/GammeCard';
import { staggerContainer, popIn } from '../../../design-system/animations';
import { getAllGammes } from '../../../data/catalog';
import './ProductGrid.css';

const gammesData = getAllGammes();

const ProductGrid = () => {
  return (
    <section className="gammes-section section" id="gammes">
      <div className="container">
        <div className="gammes-header text-center">
          <h2>Nos Domaines d'<span className="text-gradient">Expertise</span></h2>
          <p>
            Nous distribuons des marques de haute qualité sur 4 axes thérapeutiques majeurs. 
            Découvrez nos gammes et les solutions qu'elles apportent à vos patients.
          </p>
        </div>

        <motion.div 
          className="gammes-list"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {gammesData.map((gamme, index) => (
            <GammeCard 
              key={gamme.id || gamme.name} 
              gamme={gamme} 
              itemVariants={popIn} 
              layout="row"
              isReverse={index % 2 !== 0}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
