import { notFound } from 'next/navigation';
import marquesData from '../../../data/marques.json';
import MarqueDetailClient from './MarqueDetailClient';

// Génère les métadonnées SEO dynamiques pour chaque marque
export async function generateMetadata({ params }) {
  const { id } = await params;
  const marque = marquesData.find((m) => m.id === id);
  if (!marque) return { title: 'Marque introuvable' };
  
  return {
    title: `Gamme ${marque.name} | Produits de santé HDC Pharma`,
    description: marque.description,
  };
}

// Pré-génère les routes statiques pour chaque marque
export async function generateStaticParams() {
  return marquesData.map((m) => ({ id: m.id }));
}

export default async function MarquePage({ params }) {
  const { id } = await params;
  const marque = marquesData.find((m) => m.id === id);
  
  if (!marque) notFound();

  return <MarqueDetailClient marque={marque} />;
}
