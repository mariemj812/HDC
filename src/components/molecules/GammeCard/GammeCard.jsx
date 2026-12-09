"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, Eye, Wind, Baby, FlaskConical, Droplets, Zap } from 'lucide-react';
import './GammeCard.css';

const iconMap = {
  "Eye":          Eye,          // Ophtalmologie → œil
  "Wind":         Wind,         // ORL → voies respiratoires
  "Baby":         Baby,         // Maternité → bébé
  "Zap":          Zap,          // Douleur → douleur aiguë
  "FlaskConical": FlaskConical, // Gastro → chimie digestive
  "Droplets":     Droplets,     // Urologie → fluides
  "Activity":     Activity,     // fallback
};

const colorMap = {
  "Eye":          { from: '#0284c7', to: '#38bdf8' }, // Bleu → clarté oculaire
  "Wind":         { from: '#0891b2', to: '#06b6d4' }, // Cyan → air, respiration
  "Baby":         { from: '#ec4899', to: '#f472b6' }, // Rose → naissance
  "Zap":          { from: '#ef4444', to: '#f97316' }, // Rouge-orange → douleur
  "FlaskConical": { from: '#059669', to: '#10b981' }, // Vert → digestion
  "Droplets":     { from: '#7c3aed', to: '#a78bfa' }, // Violet → urinaire
  "Activity":     { from: '#0284c7', to: '#0d9488' }, // fallback
};

const GammeCard = ({ gamme, itemVariants, layout = "card", isReverse = false }) => {
  const Icon = iconMap[gamme.icon] || Activity;
  const colors = colorMap[gamme.icon] || { from: '#0284c7', to: '#0d9488' };
  const [imgError, setImgError] = useState(false);
  const count = gamme.products?.length || 0;

  if (layout === "row") {
    return (
      <motion.div
        className={`gamme-row ${isReverse ? 'reverse' : ''}`}
        variants={itemVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <div className="gamme-row-image">
          {!imgError && gamme.gamme_image ? (
            <img
              src={gamme.gamme_image}
              alt={gamme.name}
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
            />
          ) : (
            <div
              className="gamme-fallback"
              style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
            >
              <Icon size={64} color="rgba(255,255,255,0.25)" />
            </div>
          )}
        </div>

        <div className="gamme-row-content">
          <div className="gamme-row-header">
            <div
              className="gamme-icon-circle"
              style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
            >
              <Icon size={24} color="white" />
            </div>
            <h3>{gamme.name}</h3>
          </div>
          
          <p className="gamme-row-desc">{gamme.description}</p>
          
          <div className="gamme-row-details">
            <h4>Ce que nous proposons :</h4>
            <ul className="gamme-products-list">
              {gamme.products?.slice(0, 4).map((p, i) => (
                <li key={i}>
                  <span className="dot" style={{ backgroundColor: colors.from }} />
                  {p.description.split('.')[0]}
                </li>
              ))}
              {count > 4 && <li className="more-link">Expertise complète sur l'ensemble de la gamme.</li>}
            </ul>
          </div>

          <Link href={`/gammes/${gamme.id}`} className="gamme-row-btn" style={{ color: colors.from }}>
            <span>Explorer la gamme</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="gamme-card"
      variants={itemVariants}
      whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
    >
      {/* ... code original pour le mode carte si besoin de le garder ... */}
      <div className="gamme-image-wrapper">
        {!imgError && gamme.gamme_image ? (
          <img
            src={gamme.gamme_image}
            alt={gamme.name}
            className="gamme-illustration"
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="gamme-fallback"
            style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
          >
            <Icon size={64} color="rgba(255,255,255,0.25)" />
          </div>
        )}
        <div className="gamme-image-overlay" />

        {/* Badge nombre de produits */}
        <div className="gamme-count-badge">
          <span>{count}</span>
          <span>produit{count > 1 ? 's' : ''}</span>
        </div>

        {/* Icon badge */}
        <div
          className="gamme-icon-badge"
          style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
        >
          <Icon size={20} color="white" />
        </div>
      </div>

      <div className="gamme-info">
        <h3>{gamme.name}</h3>
        <p>{gamme.description}</p>
        <Link href={`/gammes/${gamme.id}`} className="gamme-link-btn">
          <span>Voir les produits</span>
          <span className="gamme-link-arrow"><ArrowRight size={16} /></span>
        </Link>
      </div>
    </motion.div>
  );
};

export default GammeCard;
