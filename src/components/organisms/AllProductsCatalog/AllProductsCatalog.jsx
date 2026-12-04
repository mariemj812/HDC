"use client";

import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ProductCard from '../../molecules/ProductCard/ProductCard';
import { getAllGammes, getAllProducts } from '../../../data/catalog';
import './AllProductsCatalog.css';

export default function AllProductsCatalog() {
  const allProducts = getAllProducts();
  const gammes = getAllGammes();

  const [selectedGamme, setSelectedGamme] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');

  const completeCount = useMemo(
    () => allProducts.filter((p) => p.catalogStatus === 'complete').length,
    [allProducts]
  );
  const pendingCount = allProducts.length - completeCount;

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProducts.filter((product) => {
      if (selectedGamme !== 'all' && product.gammeId !== selectedGamme) {
        return false;
      }
      if (statusFilter !== 'all' && product.catalogStatus !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        (product.registeredName || '').toLowerCase().includes(q) ||
        (product.description || '').toLowerCase().includes(q) ||
        (product.gammeName || '').toLowerCase().includes(q)
      );
    });
  }, [allProducts, selectedGamme, statusFilter, query]);

  return (
    <section className="all-products-section section" id="catalogue-produits">
      <div className="container">
        <div className="all-products-header text-center">
          <h2>
            Toutes nos <span className="text-gradient">Fiches Produits</span>
          </h2>
          <p>
            Chaque produit dispose de sa page dédiée ({allProducts.length} produits au total :{' '}
            {completeCount} fiches complètes et {pendingCount} en attente de données).
          </p>
        </div>

        <div className="catalog-controls">
          <div className="catalog-search-wrap">
            <Search size={18} className="catalog-search-icon" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un produit, une gamme..."
              className="catalog-search-input"
              aria-label="Rechercher un produit"
            />
          </div>

          <div className="catalog-status-tabs" role="tablist" aria-label="Filtrer par statut">
            <button
              type="button"
              className={`status-tab ${statusFilter === 'all' ? 'active' : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              Tous ({allProducts.length})
            </button>
            <button
              type="button"
              className={`status-tab ${statusFilter === 'complete' ? 'active' : ''}`}
              onClick={() => setStatusFilter('complete')}
            >
              Fiches complètes ({completeCount})
            </button>
            <button
              type="button"
              className={`status-tab ${statusFilter === 'pending' ? 'active' : ''}`}
              onClick={() => setStatusFilter('pending')}
            >
              En attente ({pendingCount})
            </button>
          </div>
        </div>

        <div className="catalog-gamme-pills">
          <button
            type="button"
            className={`gamme-filter-pill ${selectedGamme === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedGamme('all')}
          >
            Toutes les gammes
          </button>
          {gammes.map((gamme) => (
            <button
              key={gamme.id}
              type="button"
              className={`gamme-filter-pill ${selectedGamme === gamme.id ? 'active' : ''}`}
              onClick={() => setSelectedGamme(gamme.id)}
            >
              {gamme.name}
            </button>
          ))}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="all-products-grid">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.slug} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="catalog-empty-state">
            Aucun produit ne correspond à votre recherche.
          </div>
        )}
      </div>
    </section>
  );
}
