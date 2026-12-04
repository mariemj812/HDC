"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Droplets,
  FlaskConical,
  Layers,
  Package,
  ShieldCheck,
  Users,
} from 'lucide-react';
import ProductCard from '../../../components/molecules/ProductCard/ProductCard';
import './ProductDetail.css';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80';

export default function ProductDetailClient({ product, relatedProducts = [] }) {
  const isComplete = product.catalogStatus === 'complete';
  const displayName = product.registeredName || product.name;

  const specs = [
    { label: 'Conditionnement', value: product.packaging, icon: Package },
    { label: 'Composition / Actif', value: product.activeIngredient, icon: FlaskConical },
    { label: 'Public cible', value: product.targetAudience, icon: Users },
    { label: 'Gamme thérapeutique', value: product.gammeName, icon: Layers },
  ].filter((item) => Boolean(item.value));

  return (
    <main className="product-detail-page">
      <div className="product-detail-blob blob-1" />
      <div className="product-detail-blob blob-2" />

      <div className="container product-detail-container">
        {/* Fil d'Ariane */}
        <nav className="product-breadcrumb" aria-label="Fil d'Ariane">
          <Link href="/">Accueil</Link>
          <span>/</span>
          <Link href="/products">Produits</Link>
          <span>/</span>
          <Link href={`/gammes/${product.gammeId}`}>{product.gammeName}</Link>
          <span>/</span>
          <span className="current">{product.name}</span>
        </nav>

        <Link href={`/gammes/${product.gammeId}`} className="product-back-link">
          <ArrowLeft size={18} />
          <span>Retour à la gamme {product.gammeName}</span>
        </Link>

        {/* Fiche principale */}
        <section className="product-hero-grid">
          {/* Visuel Packshot */}
          <motion.div
            className="product-visual-card"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="product-visual-stage">
              {product.packaging && (
                <div className="product-visual-badges">
                  <span className="packaging-pill">
                    <Package size={14} /> {product.packaging}
                  </span>
                </div>
              )}

              <img
                src={product.image}
                alt={displayName}
                className="product-detail-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = FALLBACK_IMAGE;
                }}
              />
            </div>
          </motion.div>

          {/* Informations Produit */}
          <motion.div
            className="product-info-col"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="product-meta-pills">
              <Link href={`/gammes/${product.gammeId}`} className="gamme-pill-link">
                {product.gammeName}
              </Link>
              {product.brandInfo && (
                <Link href={`/marques/${product.brandInfo.id}`} className="brand-pill-link">
                  Marque {product.brandInfo.name}
                </Link>
              )}
            </div>

            <h1 className="product-detail-title">{displayName}</h1>

            {product.categoryTag && (
              <p className="product-category-tag">{product.categoryTag}</p>
            )}

            <p className="product-detail-description">{product.description}</p>

            {product.boxMentions && product.boxMentions.length > 0 && (
              <div className="product-mentions-row">
                {product.boxMentions.map((mention) => (
                  <span key={mention} className="mention-chip">
                    <ShieldCheck size={15} />
                    {mention}
                  </span>
                ))}
              </div>
            )}

            {/* Contenu issu du PDF ou état en attente */}
            {isComplete ? (
              <div className="product-catalog-card">
                <div className="catalog-card-header">
                  <h2>Points clés &amp; Indications</h2>
                </div>

                {product.highlights && product.highlights.length > 0 && (
                  <ul className="product-highlights-list">
                    {product.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={20} className="highlight-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {specs.length > 0 && (
                  <div className="product-specs-grid">
                    {specs.map((spec) => (
                      <div key={spec.label} className="spec-box">
                        <div className="spec-label">
                          <spec.icon size={16} />
                          <span>{spec.label}</span>
                        </div>
                        <div className="spec-value">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                )}

                {(product.posology || product.precautions) && (
                  <div className="product-usage-blocks">
                    {product.posology && (
                      <div className="usage-block">
                        <div className="usage-block-title">
                          <Droplets size={16} />
                          <span>Posologie &amp; Mode d&apos;emploi</span>
                        </div>
                        <p>{product.posology}</p>
                      </div>
                    )}
                    {product.precautions && (
                      <div className="usage-block usage-block-warning">
                        <div className="usage-block-title">
                          <AlertCircle size={16} />
                          <span>Précautions d&apos;emploi</span>
                        </div>
                        <p>{product.precautions}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="product-pending-card">
                <div className="pending-header">
                  <div className="pending-icon-wrap">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h2>Fiche produit en attente de données</h2>
                    <p className="pending-subtitle">
                      Produit absent du fichier <strong>Catalogue 2026 HDC.pdf</strong>
                    </p>
                  </div>
                </div>

                <p className="pending-text">
                  La page dédiée de <strong>{product.name}</strong> est déjà créée et accessible
                  à son URL propre. Ses informations détaillées (indications, composition,
                  conditionnement et mentions du catalogue) seront affichées ici dès réception
                  de ses données.
                </p>

                <div className="product-specs-grid">
                  <div className="spec-box">
                    <div className="spec-label">
                      <Layers size={16} />
                      <span>Gamme thérapeutique</span>
                    </div>
                    <div className="spec-value">{product.gammeName}</div>
                  </div>
                  {product.brandInfo && (
                    <div className="spec-box">
                      <div className="spec-label">
                        <ShieldCheck size={16} />
                        <span>Marque associée</span>
                      </div>
                      <div className="spec-value">{product.brandInfo.name}</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {product.brandInfo?.regulatory_text && (
              <p className="product-regulatory-note">
                {product.brandInfo.regulatory_text}
              </p>
            )}

            <div className="product-actions-row">
              <Link href="/contact" className="btn btn-primary">
                <span>Demander des informations</span>
                <ArrowRight size={18} />
              </Link>
              <Link href="/products" className="btn btn-outline">
                <span>Tout le catalogue</span>
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Produits similaires */}
        {relatedProducts.length > 0 && (
          <section className="related-products-section">
            <div className="related-header">
              <h2>
                Dans la même gamme :{' '}
                <span className="text-gradient">{product.gammeName}</span>
              </h2>
              <Link href={`/gammes/${product.gammeId}`} className="related-see-all">
                Voir toute la gamme <ArrowRight size={16} />
              </Link>
            </div>

            <div className="related-products-grid">
              {relatedProducts.map((item, idx) => (
                <ProductCard key={item.slug} product={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
