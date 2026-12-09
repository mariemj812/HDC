import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { getAllGammes } from '../../../data/catalog';
import './Footer.css';

const navLinks = [
  { title: 'Accueil', path: '/' },
  { title: 'Qui sommes-nous', path: '/about' },
  { title: 'Produits', path: '/products' },
  { title: 'Marques', path: '/marques' },
  { title: 'Services', path: '/services' },
  { title: 'Nos partenaires', path: '/partenaires' },
  { title: 'Contactez-nous', path: '/contact' },
];

export default function Footer() {
  const gammes = getAllGammes();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-accent" />
      <div className="container">
        <div className="site-footer-grid">
          {/* Colonne 1 : Logo & Réseaux */}
          <div className="footer-brand-col">
            <Link href="/" className="footer-logo-link">
              <img src="/logo-white.png" alt="HDC Pharma Logo" className="footer-logo-img" width={83} height={52} loading="lazy" decoding="async" />
            </Link>
            <p className="footer-tagline">
              Tous engagés, pour une meilleure santé. Depuis 2007, HDC assure la distribution et
              la promotion de produits de santé et de bien-être de haute qualité.
            </p>
            <div className="footer-socials">
              <a
                href="https://www.facebook.com/Health.DrugCorporation"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn fb"
                aria-label="Facebook HDC Pharma"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/hdc.pharma"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn insta"
                aria-label="Instagram HDC Pharma"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Colonne 2 : Navigation */}
          <div className="footer-links-col">
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-links-list">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="footer-link">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Nos Gammes */}
          <div className="footer-links-col">
            <h3 className="footer-col-title">Nos Gammes</h3>
            <ul className="footer-links-list">
              {gammes.map((gamme) => (
                <li key={gamme.id}>
                  <Link href={`/gammes/${gamme.id}`} className="footer-link">
                    {gamme.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : Coordonnées */}
          <div className="footer-contact-col">
            <h3 className="footer-col-title">Contact</h3>
            <ul className="footer-contact-list">
              <li>
                <a href="tel:+21671427038" className="footer-contact-item">
                  <span className="footer-contact-icon">
                    <Phone size={16} />
                  </span>
                  <span>71 427 038</span>
                </a>
              </li>
              <li>
                <a href="mailto:contact@hdcpharma.com" className="footer-contact-item">
                  <span className="footer-contact-icon">
                    <Mail size={16} />
                  </span>
                  <span>contact@hdcpharma.com</span>
                </a>
              </li>
              <li className="footer-contact-item is-address">
                <span className="footer-contact-icon">
                  <MapPin size={16} />
                </span>
                <span>Lot Nour, sur GP1, Mégrine, Ben Arous, Tunisie</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p className="footer-copyright">
            © {currentYear} HDC Pharma — Health Drug Corporation. Tous droits réservés.
          </p>
          <p className="footer-subtitle">
            Distribution &amp; promotion de produits de santé en Tunisie
          </p>
        </div>
      </div>
    </footer>
  );
}
