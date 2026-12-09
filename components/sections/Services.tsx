'use client';

import { servicesData } from '@/lib/data';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const ServiceCard = ({ title, items, icon, index }: { title: string; items: string[]; icon: string; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const card = cardRef.current;
    if (!card) return;

    // We add the hover listeners for desktop
    const handleMouseEnter = () => {
      // Only apply scale on devices with a mouse (desktops)
      if (window.innerWidth > 768) {
        gsap.to(card, {
          scale: 1.03,
          boxShadow: '0 25px 50px -12px rgba(5, 150, 105, 0.25), 0 15px 25px -5px rgba(0, 0, 0, 0.1)',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    };

    const handleMouseLeave = () => {
      if (window.innerWidth > 768) {
        gsap.to(card, {
          scale: 1,
          boxShadow: '0 15px 35px -5px rgba(0, 0, 0, 0.1), 0 5px 15px -3px rgba(0, 0, 0, 0.05)',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="service-card"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(1.5rem, 3vw, 2rem)',
        borderRadius: '0.75rem',
        boxShadow: '0 15px 35px -5px rgba(0, 0, 0, 0.1), 0 5px 15px -3px rgba(0, 0, 0, 0.05)',
        transition: 'all 0.3s ease',
        border: '1px solid #f3f4f6',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        width: '100%', // Ensures it takes full width of its grid column
      }}
    >
      {/* Gradient overlay on hover */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: 'linear-gradient(90deg, #059669, #34d399)',
        opacity: 0,
        transition: 'opacity 0.3s ease'
      }} 
      className="service-gradient"
      onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
      onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
      />

      <div style={{
        fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
        color: '#059669',
        marginBottom: 'clamp(0.75rem, 2vw, 1rem)',
        display: 'inline-block',
        background: 'rgba(5, 150, 105, 0.1)',
        padding: '0.75rem',
        borderRadius: '12px',
        width: 'fit-content'
      }}>
        <i className={`fas fa-${icon}`}></i>
      </div>
      <h3 style={{
        fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
        fontWeight: 700,
        marginBottom: 'clamp(0.75rem, 2vw, 1rem)',
        color: '#1f2937'
      }}>{title}</h3>
      <ul style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(0.4rem, 1vw, 0.5rem)',
        flex: 1
      }}>
        {items.map((item, idx) => (
          <motion.li 
            key={idx} 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            viewport={{ once: true }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#4b5563',
              fontSize: 'clamp(0.8rem, 1.2vw, 1rem)',
              padding: 'clamp(0.2rem, 0.5vw, 0.3rem) 0'
            }}
          >
            <i className="fas fa-check-circle" style={{ 
              color: '#10b981', 
              fontSize: 'clamp(0.7rem, 1vw, 0.875rem)',
              flexShrink: 0
            }}></i>
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo('.service-header',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section 
      id="services" 
      ref={sectionRef}
      style={{
        padding: 'clamp(2rem, 8vh, 5rem) 0',
        backgroundColor: '#f9fafb'
      }}
    >
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 clamp(1rem, 3vw, 2rem)'
      }}>
        <div className="service-header" style={{ textAlign: 'center' }}>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={{
              display: 'inline-block',
              padding: '0.4rem 1rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(5, 150, 105, 0.1)',
              color: '#059669',
              fontSize: '0.875rem',
              fontWeight: 600,
              marginBottom: '0.75rem'
            }}
          >
            <i className="fas fa-cogs" style={{ marginRight: '0.5rem' }}></i>
            Our Services
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: 700,
              marginBottom: 'clamp(0.5rem, 2vh, 1rem)',
              color: '#1f2937'
            }}
          >
            What We Offer
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            style={{
              color: '#6b7280',
              maxWidth: '600px',
              margin: '0 auto clamp(2rem, 4vh, 3rem) auto',
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)'
            }}
          >
            Comprehensive financial solutions designed to drive your business forward
          </motion.p>
        </div>
        
        {/* RESPONSIVE GRID CONTAINER */}
        <div className="service-grid">
          <ServiceCard 
            title="Finance Services" 
            items={servicesData.finance} 
            icon="chart-pie"
            index={0}
          />
          <ServiceCard 
            title="Accounting Services" 
            items={servicesData.accounting} 
            icon="calculator"
            index={1}
          />
          <ServiceCard 
            title="Consulting Services" 
            items={servicesData.consulting} 
            icon="lightbulb"
            index={2}
          />
        </div>
      </div>

      {/* CSS for the exact 1-2-3 column responsive layout */}
      <style>{`
        .service-grid {
          display: grid;
          gap: clamp(1.5rem, 3vw, 2.5rem);
          max-width: 1100px;
          margin: 0 auto;
          /* Default: 1 column on mobile (stacked as full boxes) */
          grid-template-columns: 1fr; 
        }

        /* Tablet: 2 columns */
        @media (min-width: 640px) {
          .service-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Desktop: 3 columns on one line */
        @media (min-width: 1024px) {
          .service-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}