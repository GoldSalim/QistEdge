'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const reasons = [
  { icon: 'users', title: 'Experienced Professionals', desc: 'Our team brings decades of combined financial and business expertise.' },
  { icon: 'puzzle-piece', title: 'Customized Solutions', desc: 'We tailor every strategy to your unique business needs and goals.' },
  { icon: 'chart-line', title: 'Data-Driven Insights', desc: 'We leverage advanced analytics to provide actionable financial intelligence.' },
  { icon: 'shield-alt', title: 'Regulatory Compliance', desc: 'Stay compliant with ever-changing financial regulations and standards.' },
  { icon: 'trophy', title: 'Proven Results', desc: 'Our clients consistently achieve measurable growth and financial stability.' },
];

export default function WhyChooseUs() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section style={{
      padding: 'clamp(2rem, 8vh, 5rem) 0',
      backgroundColor: '#f9fafb'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 clamp(1rem, 3vw, 2rem)'
      }}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: 'clamp(0.5rem, 2vh, 1rem)',
            color: '#1f2937'
          }}
        >
          Why Choose Us
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 'clamp(3rem, 8vw, 5rem)' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          style={{
            height: '0.25rem',
            backgroundColor: '#059669',
            margin: '0 auto clamp(1.5rem, 4vh, 3rem) auto'
          }}
        ></motion.div>
        
        <div 
          className="reasons-grid"
          style={{
            display: 'grid',
            gap: 'clamp(1rem, 2vw, 2rem)',
          }}
        >
          {reasons.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -8,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                borderColor: '#059669'
              }}
              className="reason-card"
              style={{
                backgroundColor: '#ffffff',
                padding: 'clamp(1.2rem, 3vw, 2rem)',
                borderRadius: '0.75rem',
                boxShadow: hoveredIndex === idx 
                  ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' 
                  : '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                border: '1px solid transparent',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div 
                className="reason-icon"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 2.5rem)',
                  color: '#059669',
                  marginBottom: 'clamp(0.75rem, 2vw, 1rem)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 'clamp(3rem, 6vw, 4rem)',
                  height: 'clamp(3rem, 6vw, 4rem)',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(5, 150, 105, 0.1)',
                  transition: 'all 0.3s ease'
                }}
              >
                <i className={`fas fa-${item.icon}`}></i>
              </div>
              <h4 style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                fontWeight: 700,
                marginBottom: 'clamp(0.5rem, 1vw, 0.75rem)',
                color: '#1f2937'
              }}>{item.title}</h4>
              <p style={{ 
                color: '#4b5563',
                fontSize: 'clamp(0.85rem, 1vw, 1rem)',
                lineHeight: 1.6,
                maxWidth: '90%',
                margin: '0 auto'
              }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Responsive Styles */}
      <style>{`
        /* Mobile First - Strict Single column */
        .reasons-grid {
          grid-template-columns: 1fr;
        }
        
        /* Tablets - 2 columns */
        @media (min-width: 768px) {
          .reasons-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        /* Desktop - 3 columns */
        @media (min-width: 1024px) {
          .reasons-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        
        /* Very small phones - adjust padding */
        @media (max-width: 380px) {
          .reason-card {
            padding: 1rem !important;
          }
          .reason-card h4 {
            font-size: 0.95rem !important;
          }
          .reason-card p {
            font-size: 0.8rem !important;
          }
          .reason-icon {
            width: 2.5rem !important;
            height: 2.5rem !important;
            font-size: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}