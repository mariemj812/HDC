import '../design-system/global.css';
import Navbar from '../components/organisms/Navbar/Navbar';
import Footer from '../components/organisms/Footer/Footer';

export const metadata = {
  metadataBase: new URL('https://hdcpharma.com'),
  title: 'HDC Pharma | Votre Partenaire Santé de Confiance',
  description: 'HDC Pharma assure la distribution et la promotion des produits de santé et bien-être. Des solutions innovantes, de haute qualité pour votre organisme.',
  keywords: ['pharmacie', 'santé', 'bien-être', 'distribution', 'médical', 'produits naturels'],
  authors: [{ name: 'HDC Pharma' }],
  openGraph: {
    title: 'HDC Pharma | Votre Partenaire Santé',
    description: 'Distribution de produits de santé de haute qualité.',
    url: 'https://hdcpharma.com',
    siteName: 'HDC Pharma',
    images: ['/logo.png'],
    locale: 'fr_FR',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
