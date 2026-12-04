"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import ProductCard from '../../../components/molecules/ProductCard/ProductCard';
import './GammeDetail.css';

const GammeDetailClient = ({ gamme }) => {
  return (
    <main className="gamme-detail-page">
      {/* Hero de la gamme */}
      <div className="gamme-detail-hero" style={{ backgroundImage: `url(${gamme.gamme_image})` }}>
        <div className="gamme-detail-hero-overlay" />
        <div className="container gamme-detail-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/products" className="gamme-back-link">
              <ArrowLeft size={18} /> Retour aux gammes
            </Link>
            <h1 className="gamme-detail-title">{gamme.name}</h1>
            <p className="gamme-detail-subtitle">{gamme.description}</p>
          </motion.div>
        </div>
      </div>

      {/* Grille des produits */}
      <section className="gamme-products-section section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="gamme-products-title">
              Nos Produits — <span className="text-gradient">{gamme.name}</span>
            </h2>
            <p className="gamme-products-count">{gamme.products.length} produit{gamme.products.length > 1 ? 's' : ''} dans cette gamme</p>
          </motion.div>

          <div className="gamme-products-grid">
            {gamme.products.map((product, index) => (
              <ProductCard key={product.name} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default GammeDetailClient;
