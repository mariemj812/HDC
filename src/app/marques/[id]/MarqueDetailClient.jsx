"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Globe, Building2 } from 'lucide-react';
import ProductCard from '../../../components/molecules/ProductCard/ProductCard';
import './MarqueDetail.css';

const MarqueDetailClient = ({ marque }) => {
  return (
    <main className="marque-detail-page">
      {/* Hero de la marque */}
      <div className="marque-detail-hero" style={{ backgroundImage: `url(${marque.gamme_image})` }}>
        <div className="marque-detail-hero-overlay" />
        <div className="container marque-detail-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {marque.logo ? (
              <img src={marque.logo} alt={`Logo ${marque.name}`} className="marque-detail-logo" />
            ) : (
              <h1 className="marque-detail-title">{marque.name}</h1>
            )}
          </motion.div>
        </div>
      </div>

      {/* Grille des produits */}
      <section className="marque-products-section section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="marque-products-title">
              Produits de la marque — <span className="text-gradient">{marque.name}</span>
            </h2>
            <p className="marque-products-description">{marque.description}</p>
            <p className="marque-products-count">{marque.products.length} produit{marque.products.length > 1 ? 's' : ''}</p>
          </motion.div>

          <div className="marque-products-grid">
            {marque.products.map((product, index) => (
              <ProductCard key={product.name} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer de la marque (Liens externes & Labo) */}
      <section className="marque-footer">
        <div className="container">
          <div className="marque-footer-top">
            {/* Colonne 1 : Nom de la marque & Action principale */}
            <div className="marque-footer-col brand-col">
              <h3 className="marque-footer-name">{marque.name}</h3>
              {marque.links?.website && (
                <a href={marque.links.website} target="_blank" rel="noopener noreferrer" className="marque-footer-btn">
                  Visiter le site officiel
                </a>
              )}
              {marque.links?.facebook && (
                <a href={marque.links.facebook} target="_blank" rel="noopener noreferrer" className="marque-footer-btn fb-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  Rejoindre Facebook
                </a>
              )}
              {marque.links?.instagram && (
                <a href={marque.links.instagram} target="_blank" rel="noopener noreferrer" className="marque-footer-btn insta-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  Suivre sur Instagram
                </a>
              )}
            </div>

            {/* Colonne 2 & + : Liens extraits dynamiquement */}
            {marque.footer_columns?.map((col, idx) => (
              <div key={idx} className="marque-footer-col links-col">
                <h4 className="marque-footer-col-title">{col.title}</h4>
                {col.links.map((link, lIdx) => (
                  <a key={lIdx} href={link.url} target="_blank" rel="noopener noreferrer" className="marque-footer-link">
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>

          <hr className="marque-footer-divider" />

          {/* Ligne du bas : Légal & Logo Labo */}
          <div className="marque-footer-bottom">
            <div className="marque-footer-legal">
              {marque.regulatory_text ? (
                <p className="regulatory-text">{marque.regulatory_text}</p>
              ) : marque.lab ? (
                <p>Laboratoire partenaire / Fabricant légal : <strong>{marque.lab.name}</strong></p>
              ) : null}
              <p className="distribution-info">Distribution officielle : HDC Pharma</p>
              <p className="copyright">© {new Date().getFullYear()} {marque.name} all rights reserved | Confidentialité</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MarqueDetailClient;
