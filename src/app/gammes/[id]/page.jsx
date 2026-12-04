import { notFound } from 'next/navigation';
import Link from 'next/link';
import productsData from '../../../data/products.json';
import GammeDetailClient from './GammeDetailClient';

// Génère les métadonnées SEO dynamiques pour chaque gamme
export async function generateMetadata({ params }) {
  const { id } = await params;
  const gamme = productsData.find((g) => g.id === id);
  if (!gamme) return { title: 'Gamme introuvable' };
  return {
    title: `${gamme.name} | HDC Pharma`,
    description: gamme.description,
  };
}

// Pré-génère les routes statiques pour chaque gamme
export async function generateStaticParams() {
  return productsData.map((g) => ({ id: g.id }));
}

export default async function GammePage({ params }) {
  const { id } = await params;
  const gamme = productsData.find((g) => g.id === id);
  if (!gamme) notFound();

  return <GammeDetailClient gamme={gamme} />;
}
