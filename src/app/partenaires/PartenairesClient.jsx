"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ExternalLink, Globe, FlaskConical, Heart, Shield, Leaf, Building2, CheckCircle2 } from 'lucide-react';
import './Partenaires.css';

const partenaires = [
  {
    id: 'havea',
    name: 'Havea',
    logo: '/images/partenaires/havea.png',
    icon: Leaf,
    color: '#005b52',
    bg: 'rgba(0, 91, 82, 0.05)',
    country: 'France',
    flag: '🇫🇷',
    url: 'https://www.havea.fr',
    tagline: 'Leader européen des compléments alimentaires naturels',
    description:
      'Havea Group est l\'un des leaders européens de la nutrition santé et des compléments alimentaires. Le groupe s\'engage à proposer des solutions naturelles, formulées avec rigueur scientifique.',
    gammes: ['Compléments alimentaires', 'Nutrition santé', 'Bien-être'],
  },
  {
    id: 'yunova',
    name: 'Yunova',
    logo: '/images/partenaires/yunova.png',
    icon: FlaskConical,
    color: '#000000',
    bg: 'rgba(0, 0, 0, 0.04)',
    country: 'France',
    flag: '🇫🇷',
    url: 'https://www.yunova-pharma.com',
    tagline: 'Laboratoire spécialisé en ophtalmologie et ORL',
    description:
      'Yunova Pharma est un laboratoire pharmaceutique français spécialisé dans les solutions ophtalmologiques et ORL de haute technologie.',
    gammes: ['Ophtalmologie', 'ORL', 'Dispositifs médicaux'],
  },
  {
    id: 'perrigo',
    name: 'Perrigo',
    logo: '/images/partenaires/perrigo.png',
    icon: Shield,
    color: '#0059b3',
    bg: 'rgba(0, 89, 179, 0.05)',
    country: 'Irlande',
    flag: '🇮🇪',
    url: 'https://www.perrigo.com',
    tagline: 'Leader mondial des médicaments OTC & génériques',
    description:
      'Perrigo Company plc est l\'une des plus grandes entreprises mondiales de médicaments sans ordonnance (OTC) et de génériques.',
    gammes: ['OTC & Génériques', 'Hygiène & Soins', 'Pédiatrie'],
  },
  {
    id: 'omega',
    name: 'Omega Pharma',
    logo: '/images/partenaires/omega.png',
    icon: Globe,
    color: '#004a99',
    bg: 'rgba(0, 74, 153, 0.05)',
    country: 'Belgique',
    flag: '🇧🇪',
    url: 'https://www.omega-pharma.be',
    tagline: 'Spécialiste en soins d\'hygiène et produits de confort',
    description:
      'Omega Pharma est un groupe pharmaceutique belge de renommée internationale, spécialisé dans les produits de soin et d\'hygiène (Physiomer).',
    gammes: ['Physiomer (ORL)', 'Hygiène nasale', 'Soins bébé'],
  },
  {
    id: 'sobi',
    name: 'SOBI',
    logo: '/images/partenaires/sobi.png',
    icon: Heart,
    color: '#f4821f',
    bg: 'rgba(244, 130, 31, 0.05)',
    country: 'Suède',
    flag: '🇸🇪',
    url: 'https://www.sobi.com',
    tagline: 'Biopharmaceutique spécialisé dans les maladies rares',
    description:
      'Swedish Orphan Biovitrum (SOBI) est une société biopharmaceutique internationale dédiée aux maladies rares et aux soins spécialisés.',
    gammes: ['Maladies rares', 'Hématologie', 'Immunologie'],
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function PartenairesClient() {
  return (
    <main className="partenaires-page">
      {/* Background Blobs */}
      <div className="partenaires-blob blob-1" />
      <div className="partenaires-blob blob-2" />

      {/* Hero Section with Image */}
      <section className="partenaires-hero-split">
        <div className="container">
          <div className="hero-grid">
            <motion.div 
              className="hero-text"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="badge-premium">Partenaires Stratégiques</div>
              <h1>Une Collaboration <span className="text-gradient">Fructueuse</span></h1>
              <p className="partenaires-lead">
                HDC Pharma s'entoure des plus grands laboratoires mondiaux pour offrir
                des solutions de santé innovantes et accessibles à tous nos patients.
              </p>
              <ul className="hero-benefits">
                <li><CheckCircle2 size={18} className="text-primary" /> Standards de qualité internationaux</li>
                <li><CheckCircle2 size={18} className="text-primary" /> Innovation thérapeutique continue</li>
                <li><CheckCircle2 size={18} className="text-primary" /> Engagement pour le bien-être</li>
              </ul>
            </motion.div>
            
            <motion.div 
              className="hero-image-wrapper"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="image-frame">
                <img src="/images/partenaires-hero.png" alt="Collaboration HDC Pharma" className="hero-main-img" />
                <div className="image-overlay-glow" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Liste Verticale */}
      <section className="section partenaires-list-section">
        <div className="container">
          <motion.div
            className="partenaires-vertical-list"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            {partenaires.map((p) => (
              <motion.div
                key={p.id}
                className="partenaire-row"
                variants={itemVariant}
              >
                <div className="partenaire-logo-box">
                  <img src={p.logo} alt={`Logo ${p.name}`} className="partenaire-img" />
                </div>

                <div className="partenaire-details">
                  <div className="partenaire-header">
                    <div className="name-box">
                      <h2 style={{ color: p.color }}>{p.name}</h2>
                      <span className="country-badge">{p.flag} {p.country}</span>
                    </div>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="visit-btn" style={{ background: p.color, color: 'white' }}>
                      Visiter le site <ExternalLink size={16} />
                    </a>
                  </div>

                  <p className="tagline">« {p.tagline} »</p>
                  <p className="description">{p.description}</p>

                  <div className="gammes-row">
                    {p.gammes.map((g) => (
                      <span key={g} className="gamme-pill" style={{ background: p.bg, color: p.color }}>
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section partners-cta">
        <div className="container">
          <div className="cta-banner gradient-bg">
            <div className="cta-content">
              <h2>Devenir Partenaire</h2>
              <p>Vous êtes un laboratoire international ? Rejoignez notre réseau de distribution.</p>
              <Link href="/contact" className="cta-button-main">Contactez notre Direction</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
