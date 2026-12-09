'use client';

import { companyData } from '@/lib/data';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (targetId === 'home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } else {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const navHeight = 64;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      style={{
        backgroundColor: '#111827',
        color: '#ffffff',
        padding: '3rem 0'
      }}
    >
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        <div style={{
          display: 'grid',
          gap: '2rem'
        }} className="grid md:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              marginBottom: '1rem'
            }}>{companyData.name}</h3>
            <p style={{
              color: '#9ca3af',
              fontSize: '0.875rem'
            }}>{companyData.tagline}</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              fontWeight: 600,
              marginBottom: '1rem'
            }}>Quick Links</h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              fontSize: '0.875rem',
              color: '#9ca3af'
            }}>
              <li>
                <a 
                  href="#about"
                  onClick={(e) => handleSmoothScroll(e, 'about')}
                  style={{
                    color: hoveredLink === 'about' ? '#ffffff' : '#9ca3af',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={() => setHoveredLink('about')}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  href="#services"
                  onClick={(e) => handleSmoothScroll(e, 'services')}
                  style={{
                    color: hoveredLink === 'services' ? '#ffffff' : '#9ca3af',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={() => setHoveredLink('services')}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  Services
                </a>
              </li>
              <li>
                <a 
                  href="#contact"
                  onClick={(e) => handleSmoothScroll(e, 'contact')}
                  style={{
                    color: hoveredLink === 'contact' ? '#ffffff' : '#9ca3af',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={() => setHoveredLink('contact')}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              fontWeight: 600,
              marginBottom: '1rem'
            }}>Services</h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              fontSize: '0.875rem',
              color: '#9ca3af'
            }}>
              <li>Financial Planning</li>
              <li>Accounting</li>
              <li>Business Consulting</li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              fontWeight: 600,
              marginBottom: '1rem'
            }}>Connect</h4>
            <div style={{
              display: 'flex',
              gap: '1rem',
              fontSize: '1.5rem'
            }}>
              <a 
                href={companyData.social.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{
                  color: hoveredLink === 'linkedin' ? '#34d399' : '#9ca3af',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={() => setHoveredLink('linkedin')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a 
                href={companyData.social.twitter} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{
                  color: hoveredLink === 'twitter' ? '#34d399' : '#9ca3af',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={() => setHoveredLink('twitter')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href={companyData.social.facebook} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{
                  color: hoveredLink === 'facebook' ? '#34d399' : '#9ca3af',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={() => setHoveredLink('facebook')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <i className="fab fa-facebook"></i>
              </a>
            </div>
            <p style={{
              marginTop: '1rem',
              fontSize: '0.875rem',
              color: '#9ca3af'
            }}>{companyData.email}</p>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          style={{
            borderTop: '1px solid #1f2937',
            marginTop: '2rem',
            paddingTop: '2rem',
            fontSize: '0.875rem',
            color: '#9ca3af',
            textAlign: 'center'
          }}
        >
          © {new Date().getFullYear()} {companyData.name}. All rights reserved.
        </motion.div>
      </div>
    </motion.footer>
  );
}