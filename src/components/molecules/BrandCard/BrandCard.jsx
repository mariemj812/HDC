"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Droplets, Wind, Activity } from 'lucide-react';
import './BrandCard.css';

const iconMap = {
  "Droplets": Droplets,
  "Wind": Wind,
  "Activity": Activity,
};

const colorMap = {
  "Droplets": { from: '#0284c7', to: '#38bdf8' }, // Physiomer (Bleu océan)
  "Wind":     { from: '#059669', to: '#10b981' }, // Toumix (Vert nature)
  "Activity": { from: '#ef4444', to: '#f97316' }, // Flamilase (Rouge/Orange inflammation)
};

const BrandCard = ({ brand, itemVariants }) => {
  const Icon = iconMap[brand.icon] || Activity;
  const colors = colorMap[brand.icon] || { from: '#0284c7', to: '#0d9488' };
  const [imgError, setImgError] = useState(false);
  const count = brand.products?.length || 0;

  return (
    <motion.div
      className="brand-card"
      variants={itemVariants}
      whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
    >
      {/* Hero Product en débordement (remplace le badge texte) */}
      {brand.hero_product ? (
        <img 
          src={brand.hero_product} 
          alt={`Produit phare ${brand.name}`} 
          className="brand-hero-product"
        />
      ) : (
        <div className="brand-badge">
          {count} Produit{count > 1 ? 's' : ''}
        </div>
      )}

      {/* Image / Fallback gradient */}
      <div className="brand-image-wrapper">
        {!imgError && brand.gamme_image ? (
          <img
            src={brand.gamme_image}
            alt={`Marque ${brand.name}`}
            className="brand-cover-image"
            onError={() => setImgError(true)}
          />
        ) : (
          <div 
            className="brand-gradient-bg"
            style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
          />
        )}
      </div>

      <div className="brand-content">
        <div 
          className="brand-icon-wrapper"
          style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
        >
          <Icon size={24} color="white" strokeWidth={2.5} />
        </div>

        {brand.logo ? (
          <img src={brand.logo} alt={`Logo ${brand.name}`} className="brand-logo" />
        ) : (
          <h3 className="brand-title">{brand.name}</h3>
        )}
        <p className="brand-desc">{brand.description}</p>

        <Link href={`/marques/${brand.id}`} className="brand-link" style={{ color: colors.from }}>
          Découvrir la marque
          <ArrowRight size={18} className="brand-link-icon" />
        </Link>
      </div>
    </motion.div>
  );
};

export default BrandCard;
