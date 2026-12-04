import React from 'react';
import { motion } from 'framer-motion';

const ophtalmoProducts = [
  { name: "Angiodrop", image: "/images/products_normalized/angiodrop.png", old_image: "/images/products/angiodrop.png" },
  { name: "Keradrop", image: "/images/products_normalized/keradrop.png", old_image: "/images/products/keradrop.png" },
  { name: "Oftaox", image: "/images/products_normalized/oftaox.png", old_image: "/images/products/oftaox.png" },
  { name: "Osmodrop", image: "/images/products_normalized/osmodrop.png", old_image: "/images/products/osmodrop.png" },
  { name: "Glaucoline", image: "/images/products_normalized/glaucoline.png", old_image: "/images/products/glaucoline.png" },
  { name: "Vitrofta", image: "/images/products_normalized/vitrofta.png", old_image: "/images/products/vitrofta.png" }
];

const GammeDetails = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container section"
      style={{ paddingTop: '120px' }}
    >
      <h1 className="text-center" style={{ marginBottom: '3rem' }}>Test Normalisation: Gamme Ophtalmologie</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        
        <div>
          <h2 style={{ color: 'red', textAlign: 'center', marginBottom: '2rem' }}>Avant (Détourage Brut)</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            {ophtalmoProducts.map(p => (
              <div key={"old"+p.name} style={{ border: '1px solid #ccc', padding: '1rem', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
                <img src={p.old_image} alt={p.name} style={{ maxWidth: '100%', maxHeight: '200px' }} />
                <h3 style={{ marginTop: '1rem' }}>{p.name}</h3>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 style={{ color: 'green', textAlign: 'center', marginBottom: '2rem' }}>Après (Normalisé par Script)</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            {ophtalmoProducts.map(p => (
              <div key={"new"+p.name} style={{ border: '1px solid #eee', padding: '0', background: 'transparent', borderRadius: '8px', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <div style={{ background: '#fff', borderRadius: '8px 8px 0 0', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', height: '250px', paddingBottom: '10px' }}>
                  <img src={p.image} alt={p.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                </div>
                <h3 style={{ padding: '1rem', margin: 0, background: '#fff', borderTop: '1px solid #eee', borderRadius: '0 0 8px 8px' }}>{p.name}</h3>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default GammeDetails;
