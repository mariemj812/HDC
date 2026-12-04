import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { products } from '../../data/products';
import ProductCard from '../../components/molecules/ProductCard/ProductCard';

const ProductsIndex = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="container section"
    style={{ paddingTop: '120px' }}
  >
    <h1 className="text-center" style={{ marginBottom: '3rem' }}>Nos Produits</h1>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
      {products.map((p) => (
        <Link key={p.slug} href={`/products/${p.slug}`} passHref>
          <a>
            <ProductCard product={p} />
          </a>
        </Link>
      ))}
    </div>
  </motion.div>
);

export default ProductsIndex;
