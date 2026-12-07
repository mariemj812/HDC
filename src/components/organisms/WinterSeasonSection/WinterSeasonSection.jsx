"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Snowflake, Wind, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import ProductCard from '../../molecules/ProductCard/ProductCard';
import { getProductBySlug } from '../../../data/catalog';
import './WinterSeasonSection.css';

const WINTER_CATEGORIES = [
  {
    id: 'all',
    label: 'Tous les essentiels',
    icon: Sparkles,
    slugs: [
      'angiflash',
      'rhinaction',
      'actigrip',
      'toumix-sachets',
      'toumix-lierre',
      'physiomer-eucalyptus',
    ],
  },
  {
    id: 'toux-gorge',
    label: 'Toux & Gorge',
    icon: ShieldCheck,
    slugs: [
      'angiflash',
      'toumix-adulte',
      'toumix-lierre',
      'toumix-sachets',
      'toumix-enfant',
    ],
  },
  {
    id: 'nez-rhume',
    label: 'Nez bouché & Rhume',
    icon: Wind,
    slugs: [
      'rhinaction',
      'physiomer-eucalyptus',
      'physiomer-hypertonique',
      'physiomer-bebe-confort',
    ],
  },
];

const SEASON_TAGS = {
  angiflash: 'Maux de gorge',
  rhinaction: 'Nez bouché',
  actigrip: 'État grippal',
  'toumix-sachets': 'Toux • Nomade',
  'toumix-lierre': 'Expectoration',
  'toumix-adulte': 'Toux • Adultes',
  'toumix-enfant': 'Toux • Dès 3 ans',
  'physiomer-eucalyptus': 'Voies respiratoires',
  'physiomer-hypertonique': 'Décongestion',
  'physiomer-bebe-confort': 'Nourrisson',
};

const WinterSeasonSection = () => {
  const [activeTab, setActiveTab] = useState('all');

  const activeCategory = useMemo(
    () => WINTER_CATEGORIES.find((c) => c.id === activeTab) || WINTER_CATEGORIES[0],
    [activeTab]
  );

  const products = useMemo(
    () => activeCategory.slugs.map((slug) => getProductBySlug(slug)).filter(Boolean),
    [activeCategory]
  );

  return (
    <section className="winter-section section" id="saison-hiver">
      {/* Subtle decorative snowflakes */}
      <div className="winter-bg-flakes" aria-hidden="true">
        <Snowflake className="flake flake-1" size={44} />
        <Snowflake className="flake flake-2" size={28} />
        <Snowflake className="flake flake-3" size={56} />
        <Snowflake className="flake flake-4" size={32} />
      </div>

      <div className="container winter-container">
        <motion.div
          className="winter-header text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="winter-badge">
            <Snowflake size={15} className="winter-badge-icon" />
            Sélection Saisonnière • Hiver
          </span>
          <h2>
            Vos Essentiels de <span className="winter-gradient">l&apos;Hiver</span>
          </h2>
          <p>
            Anticipez les maux hivernaux — gorge irritée, nez bouché, toux ou états grippaux —
            avec nos solutions ORL ciblées pour toute la famille.
          </p>
        </motion.div>

        <div className="winter-tabs" role="tablist" aria-label="Filtrer les produits d'hiver">
          {WINTER_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`winter-tab ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(cat.id)}
              >
                <Icon size={16} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="winter-grid">
          {products.map((product, index) => (
            <div key={product.slug} className="winter-card-wrapper">
              {SEASON_TAGS[product.slug] && (
                <span className="winter-card-pill">
                  <Snowflake size={12} />
                  {SEASON_TAGS[product.slug]}
                </span>
              )}
              <ProductCard product={product} index={index} />
            </div>
          ))}
        </div>

        <div className="winter-footer">
          <Link href="/gammes/orl" className="winter-cta">
            <span>Explorer toute la gamme ORL</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WinterSeasonSection;
