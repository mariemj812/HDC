import React from 'react';
import { motion } from 'framer-motion';

const processedProducts = [
  { name: "Angiflash", img: "/images/products_final/angiflash.png" },
  { name: "Calmofta Collyre", img: "/images/products_final/calmofta_collyre.png" },
  { name: "Diarfon", img: "/images/products_final/diarfon.png" },
  { name: "Duofta Caps", img: "/images/products_final/duofta_caps.png" },
  { name: "Flamilase Gélules", img: "/images/products_final/flamilase_gelules.png" },
  { name: "Flamilase Nourrisson Syrup", img: "/images/products_final/flamilase_nourrisson_syrup.png" },
  { name: "Flamilase Syrup", img: "/images/products_final/flamilase_syrup.png" },
  { name: "Flamixen Gélule", img: "/images/products_final/flamixen_gelule.png" },
  { name: "Gavis Sachets", img: "/images/products_final/gavis_sachets.png" },
  { name: "Glaucoline", img: "/images/products_final/glaucoline.png" },
  { name: "Pack Bioferrum", img: "/images/products_final/pack_bioferrum.png" },
  { name: "Pack Bioscledyn", img: "/images/products_final/pack_bioscledyn.png" },
  { name: "Physiokid D3", img: "/images/products_final/physiokid_d3.png" },
  { name: "Physiomer Bébé Confort", img: "/images/products_final/physiomer_bebe_confort.png" },
  { name: "Physiomer Eucalyptus", img: "/images/products_final/physiomer_eucalyptus.png" },
  { name: "Physiomer Hypertonique", img: "/images/products_final/physiomer_hypertonique.png" },
  { name: "Physiomer Jet Fort", img: "/images/products_final/physiomer_jet_fort.png" },
  { name: "Physiomer Jet Normal", img: "/images/products_final/physiomer_jet_normal.png" },
  { name: "Physiomer Mouche BB", img: "/images/products_final/physiomer_mouche_bb.png" },
  { name: "Physiomer Unidoses B30", img: "/images/products_final/physiomer_unidoses_b30.png" },
  { name: "Prostatix Gélules", img: "/images/products_final/prostatix_gelules.png" },
  { name: "Rhinaction", img: "/images/products_final/rhinaction.png" },
  { name: "Sirop Umeplex", img: "/images/products_final/sirop_umeplex.png" },
  { name: "Toumix Adulte", img: "/images/products_final/toumix_adulte.png" },
  { name: "Toumix Enfant", img: "/images/products_final/toumix_enfant.png" },
  { name: "Toumix Sans Sucre", img: "/images/products_final/toumix_sans_sucre.png" },
  { name: "Umeplex Gélule", img: "/images/products_final/umeplex_gelule.png" },
  { name: "Viscodrop Collyre", img: "/images/products_final/viscodrop_collyre.png" },
  { name: "Vitrofta", img: "/images/products_final/vitrofta.png" },
  { name: "Vomecta", img: "/images/products_final/vomecta.png" },
  { name: "Physiokid Zinc", img: "/images/products_final/physiokid_zinc.png" }
];

const VisualValidation = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container section"
      style={{ paddingTop: '120px' }}
    >
      <div className="text-center" style={{ marginBottom: '4rem' }}>
        <h1 className="text-gradient">Validation Visuelle : Packshots Premium</h1>
        <p style={{ maxWidth: '700px', margin: '1rem auto', color: '#666' }}>
            Voici les 9 premiers produits traités avec le nouveau workflow (Isolation → Taille Harmonisée → Double Ombre → Reflet Miroir).
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: '3rem',
        padding: '2rem'
      }}>
        {processedProducts.map((p, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass"
            style={{ 
              borderRadius: '16px', 
              overflow: 'hidden',
              background: 'rgba(255, 255, 255, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.05)'
            }}
          >
            <div style={{ 
              height: '350px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              padding: '20px',
              background: '#fff'
            }}>
              <img 
                src={p.img} 
                alt={p.name} 
                style={{ 
                  maxWidth: '100%', 
                  maxHeight: '100%', 
                  objectFit: 'contain'
                }} 
              />
            </div>
            <div style={{ padding: '1.5rem', textAlign: 'center', borderTop: '1px solid #eee' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600' }}>{p.name}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center" style={{ marginTop: '4rem', paddingBottom: '4rem' }}>
        <p style={{ fontWeight: '500' }}>Le rendu vous convient-il pour généraliser à tout le catalogue ?</p>
      </div>
    </motion.div>
  );
};

export default VisualValidation;
