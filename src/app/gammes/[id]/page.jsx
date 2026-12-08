import { notFound } from 'next/navigation';
import { getAllGammes, getGammeById } from '../../../data/catalog';
import GammeDetailClient from './GammeDetailClient';

// Génère les métadonnées SEO dynamiques pour chaque gamme
export async function generateMetadata({ params }) {
  const { id } = await params;
  const gamme = getGammeById(id);
  if (!gamme) return { title: 'Gamme introuvable' };
  return {
    title: `${gamme.name} | HDC Pharma`,
    description: gamme.description,
  };
}

// Pré-génère les routes statiques pour chaque gamme
export async function generateStaticParams() {
  return getAllGammes().map((g) => ({ id: g.id }));
}

export default async function GammePage({ params }) {
  const { id } = await params;
  const gamme = getGammeById(id);
  if (!gamme) notFound();

  return <GammeDetailClient gamme={gamme} />;
}
