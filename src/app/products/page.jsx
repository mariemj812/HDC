import ProductGrid from '../../components/organisms/ProductGrid/ProductGrid';
import AllProductsCatalog from '../../components/organisms/AllProductsCatalog/AllProductsCatalog';

export const metadata = {
  title: 'Nos Produits | HDC Pharma',
  description: 'Explorez notre gamme complète de produits de santé et bien-être.',
};

export default function Products() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <ProductGrid />
      <AllProductsCatalog />
    </div>
  );
}
