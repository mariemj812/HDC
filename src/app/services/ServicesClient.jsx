"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ClipboardList, Megaphone, Briefcase, Building2, CheckCircle2, Factory } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: ClipboardList,
    title: 'Affaires Réglementaires',
    image: '/images/services/regulatory.png',
    color: 'var(--primary-blue)',
    bg: 'rgba(2, 132, 199, 0.08)',
    description:
      'La société HDC assure, au nom de ses laboratoires partenaires, l\'enregistrement des produits pharmaceutiques auprès des autorités de santé compétentes. Nous gérons l\'ensemble du dossier réglementaire pour garantir la conformité de chaque produit.',
    points: [
      'Enregistrement auprès des autorités de santé',
      'Constitution et suivi des dossiers AMM et AMC',
      'Veille réglementaire permanente',
      'Gestion des renouvellements et modifications',
    ],
  },
  {
    icon: Megaphone,
    title: 'Promotion & Visite Médicale',
    image: '/images/services/promotion.png',
    color: 'var(--secondary-teal)',
    bg: 'rgba(13, 148, 136, 0.08)',
    description:
      'Mise à la disposition du laboratoire partenaire d\'une équipe de délégués ou visiteurs médicaux (à plein temps ou à temps partiel) composée d\'un superviseur et d\'un nombre adéquat de DM/VM.',
    points: [
      'Équipe de délégués médicaux dédiée',
      'Supervision terrain qualifiée',
      'Plans de visite optimisés par zone',
      'Reporting et suivi des performances',
    ],
  },
  {
    icon: Briefcase,
    title: 'Consulting & Management',
    image: '/images/services/consulting.png',
    color: '#8b5cf6',
    bg: 'rgba(139, 92, 246, 0.08)',
    description:
      'HDC met en place une approche de proximité dans le souci de l\'épanouissement réciproque des intervenants et l\'optimisation des actions et des résultats.',
    points: [
      'Accompagnement stratégique personnalisé',
      'Optimisation des processus commerciaux',
      'Formation des équipes terrain',
      'Analyse de marché et veille concurrentielle',
    ],
  },
  {
    icon: Building2,
    title: 'Domiciliation & Hosting',
    image: '/images/services/domiciliation.png',
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.08)',
    description:
      'HDC propose des solutions de domiciliation complètes pour les laboratoires partenaires souhaitant établir une présence administrative en Tunisie rapidement et efficacement.',
    points: [
      'Mise à disposition de locaux administratifs',
      'Ligne téléphonique dédiée',
      'Support administratif et bureautique',
      'Adresse commerciale officielle',
    ],
  },
  {
    icon: Factory,
    title: 'Fabrication en Marque Blanche',
    image: '/images/services/manufacturing.png',
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.08)',
    description:
      'Production de haute qualité pour vos gammes de produits pharmaceutiques et compléments alimentaires sous votre propre marque. HDC garantit des standards industriels rigoureux.',
    points: [
      'Production industrielle certifiée',
      'Personnalisation complète du packaging',
      'Contrôle qualité à chaque étape',
      'Solutions de formulation sur mesure',
    ],
  },
];

export default function ServicesClient() {
  return (
    <main className="services-page">
      {/* Hero */}
      <section className="services-hero">
        <div className="services-hero-blob blob-1" />
        <div className="services-hero-blob blob-2" />
        <div className="container">
          <div className="services-hero-grid">
            <motion.div
              className="services-hero-text"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="services-label">Notre expertise au service de votre succès</span>
              <h1>Nos <span className="text-gradient">Services</span></h1>
              <p className="services-lead">
                HDC accompagne ses laboratoires partenaires à chaque étape de leur développement 
                en Tunisie — du réglementaire au terrain, en passant par la stratégie et la logistique.
              </p>
            </motion.div>

            <motion.div
              className="services-hero-image"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="hero-img-frame">
                <img src="/images/services-hero.png" alt="HDC Services" className="hero-main-img" />
                <div className="hero-img-glow" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vertical Rows */}
      <section className="section services-vertical-list">
        <div className="container">
          <div className="services-rows">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                className={`service-row ${i % 2 === 1 ? 'row-reverse' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <div className="service-text-content">
                  <div className="service-title-area">
                    <div className="service-icon-box" style={{ background: s.bg }}>
                      <s.icon size={32} style={{ color: s.color }} />
                    </div>
                    <h2 style={{ color: 'var(--primary-dark)' }}>{s.title}</h2>
                  </div>
                  <p className="service-desc">{s.description}</p>
                  <ul className="service-points-list">
                    {s.points.map((pt) => (
                      <li key={pt}>
                        <CheckCircle2 size={18} style={{ color: s.color }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="service-image-container">
                  <div className="image-decoration" style={{ background: s.color }} />
                  <div className="service-img-wrapper">
                    <img src={s.image} alt={s.title} className="service-main-img" />
                    <div className="img-overlay" style={{ background: `linear-gradient(45deg, ${s.color}20, transparent)` }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section services-cta">
        <div className="container">
          <div className="cta-box gradient-bg">
            <h2>Prêt à lancer vos produits en Tunisie ?</h2>
            <p>Bénéficiez de l'expertise de HDC Pharma pour une implantation réussie et pérenne.</p>
            <Link href="/contact" className="cta-button-white">Discuter de votre projet</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
