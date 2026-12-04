"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Heart, CheckCircle } from 'lucide-react';
import './About.css';

const poles = [
  'Médicaments',
  'Nutrition infantile',
  'Hygiène et soins',
  'Compléments alimentaires',
  'Consommables et dispositifs médicaux',
];

const performances = [
  'Une expertise scientifique et technique du domaine pharmaceutique',
  'Un savoir-faire novateur',
  'Une alliance avec des laboratoires de renommée internationale',
  'Des gammes internationales référencées selon la réglementation en vigueur',
  'Des produits innovants formulés dans le respect des normes pharmaceutiques',
  'Un réseau de distribution des plus performants, opérant sur le territoire national',
  'Une connaissance parfaite du marché Tunisien',
];

const pillars = [
  {
    icon: Target,
    title: 'Notre Objectif',
    subtitle: '« Être le partenaire de choix en matière de santé et de bien-être »',
    color: 'var(--primary-blue)',
  },
  {
    icon: TrendingUp,
    title: 'Notre Performance',
    subtitle: '« Toute notre expertise à votre service »',
    color: 'var(--secondary-teal)',
  },
  {
    icon: Heart,
    title: 'Notre Engagement',
    subtitle: '« Améliorer la qualité de vie de chacun »',
    color: '#8b5cf6',
  },
];

export default function AboutClient() {
  return (
    <main className="about-page">
      {/* Hero */}
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-blob blob-1" />
        <div className="about-hero-blob blob-2" />
        <div className="container about-hero-grid">
          <motion.div
            className="about-hero-text"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-label">Depuis 2007</span>
            <h1>Qui sommes-<span className="text-gradient">nous ?</span></h1>
            <p className="about-lead">
              HDC assure la distribution et la promotion des produits de santé et bien-être. 
              Notre mission est d'accompagner le client à prendre soin de sa santé en lui proposant 
              des produits innovants, de haute qualité qui respectent son organisme et l'écosystème 
              dans lequel nous évoluons.
            </p>
          </motion.div>
          <motion.div 
            className="about-hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="image-wrapper glass">
              <img src="/images/about/team.png" alt="Équipe HDC Pharma" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3 pilliers */}
      <section className="section about-pillars">
        <div className="container">
          <div className="pillars-grid">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                className="pillar-card glass"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, type: 'spring', stiffness: 260, damping: 22 }}
              >
                <div className="pillar-icon" style={{ background: `${p.color}20` }}>
                  <p.icon size={28} style={{ color: p.color }} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 pôles */}
      <section className="section about-poles">
        <div className="container">
          <div className="about-split-grid">
            <motion.div
              className="about-split-content"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2>Nos <span className="text-gradient">5 Pôles</span></h2>
              <p className="about-sub">
                Notre portefeuille produit est organisé autour de 5 pôles pour répondre 
                aux besoins de santé et de confort de chaque patient.
              </p>
              <div className="poles-list">
                {poles.map((pole, i) => (
                  <motion.div
                    key={pole}
                    className="pole-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="pole-dot" />
                    {pole}
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              className="about-split-image"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="image-wrapper glass">
                <img src="/images/about/quality.png" alt="Qualité HDC Pharma" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Performances */}
      <section className="section about-performance bg-light">
        <div className="container">
          <div className="about-split-grid reverse">
            <motion.div
              className="about-split-content"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2>Notre <span className="text-gradient">Performance</span></h2>
              <p className="about-sub">
                Toute notre expertise mise au service de votre santé et de votre bien-être.
              </p>
              <div className="performance-list">
                {performances.map((item, i) => (
                  <motion.div
                    key={i}
                    className="performance-item"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <CheckCircle size={18} className="check-icon" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              className="about-split-image"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="image-wrapper glass">
                <img src="/images/about/warehouse.png" alt="Logistique HDC Pharma" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
