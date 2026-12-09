"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const navLinks = [
  { title: "Accueil", path: "/" },
  { title: "Qui sommes-nous", path: "/about" },
  { title: "Produits", path: "/products" },
  { title: "Marques", path: "/marques" },
  { title: "Services", path: "/services" },
  { title: "Nos partenaires", path: "/partenaires" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled glass' : ''}`}>
      <div className="container nav-container">

        {/* Logo */}
        <Link href="/" className="nav-logo">
          <img src="/logo.png" alt="HDC Pharma Logo" className="nav-logo-img" width={83} height={52} fetchPriority="high" />
        </Link>

        {/* Desktop Menu */}
        <nav className="nav-desktop">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`nav-link ${pathname === link.path ? 'active' : ''}`}
            >
              {link.title}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary nav-cta">
            Contactez-nous
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button className="nav-mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="nav-mobile-menu glass"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`nav-mobile-link ${pathname === link.path ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {link.title}
              </Link>
            ))}
            <Link href="/contact" className="btn btn-primary" onClick={() => setIsOpen(false)}>
              Contactez-nous
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;
