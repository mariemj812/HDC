import BrandGrid from '../../components/organisms/BrandGrid/BrandGrid';

export const metadata = {
  title: 'Nos Marques Partenaires | HDC Pharma',
  description: 'Découvrez les marques ombrelles de haute qualité distribuées par HDC Pharma : Physiomer, Toumix, Flamilase et bien d\'autres.',
};

export default function MarquesPage() {
  return (
    <main style={{ paddingTop: '100px' }}>
      <BrandGrid />
    </main>
  );
}
