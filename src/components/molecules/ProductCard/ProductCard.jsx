"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getProductBySlug, getProductSlug } from '../../../data/catalog';
import './ProductCard.css';

const ProductCard = ({ product, index = 0 }) => {
  const slug = getProductSlug(product);
  const enriched = getProductBySlug(slug) || product;

  return (
    <Link href={`/products/${slug}`} className="product-card-link">
      <motion.article
        className="product-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: Math.min(index, 8) * 0.06, type: 'spring', stiffness: 260, damping: 22 }}
        whileHover={{ y: -6 }}
      >
        <div className="product-card-image-bg">
          <img
            src={enriched.image}
            alt={enriched.name}
            className="product-card-img"
            style={enriched.name === 'Physiomer Unidoses' ? { maxHeight: '100px' } : {}}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80';
            }}
          />
        </div>
        <div className="product-card-body">
          <div className="product-card-top">
            <h3 className="product-card-name">{enriched.name}</h3>
            {enriched.packaging && (
              <span className="product-card-packaging">{enriched.packaging}</span>
            )}
          </div>
          <p className="product-card-desc">{enriched.description}</p>
          <span className="product-card-cta">
            Voir la fiche <ArrowRight size={15} />
          </span>
        </div>
      </motion.article>
    </Link>
  );
};

export default ProductCard;
