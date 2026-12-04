import { notFound } from 'next/navigation';
import { getAllProducts, getProductBySlug, getRelatedProducts } from '../../../data/catalog';
import ProductDetailClient from './ProductDetailClient';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: 'Produit introuvable | HDC Pharma' };
  }

  return {
    title: `${product.registeredName || product.name} | HDC Pharma`,
    description: product.description,
  };
}

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
