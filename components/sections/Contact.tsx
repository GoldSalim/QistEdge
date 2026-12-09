'use client';

import { companyData } from '@/lib/data';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [showCopyToast, setShowCopyToast] = useState(false);

  const handleCopyPhone = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setShowCopyToast(true);
      setTimeout(() => setShowCopyToast(false), 3000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const contactItems = [
    {
      icon: 'fa-envelope',
      label: 'Email',
      value: 'qistedge@gmail.com',
      link: `https://mail.google.com/mail/?view=cm&fs=1&to=hamonikola@gmail.com`,
      id: 'email',
      color: '#059669'
    },
    {
      icon: 'fa-phone',
      label: 'Phone',
      value: companyData.phone,
      link: `tel:${companyData.phone.replace(/\s/g, '')}`,
      id: 'phone',
      color: '#059669',
      showCopy: true
    },
    {
      icon: 'fa-map-marker-alt',
      label: 'Office',
      value: companyData.address,
      link: null,
      id: 'address',
      color: '#059669'
    }
  ];

  return (
    <section id="contact" style={{
      padding: '5rem 0',
      backgroundColor: '#f9fafb',
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 1.5rem',
        width: '100%'
      }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <span style={{
            display: 'inline-block',
            padding: '0.4rem 1.2rem',
            borderRadius: '9999px',
            backgroundColor: 'rgba(5, 150, 105, 0.1)',
            color: '#059669',
            fontSize: '0.875rem',
            fontWeight: 600,
            marginBottom: '0.75rem'
          }}>
            <i className="fas fa-phone-alt" style={{ marginRight: '0.5rem' }}></i>
            Get in Touch
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700,
            color: '#1f2937',
            marginBottom: '0.75rem'
          }}>
            Let's Connect
          </h2>
          <p style={{
            color: '#6b7280',
            fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            We'd love to hear from you. Reach out to us through any of the channels below.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div style={{
          display: 'grid',
          gap: '2rem',
          maxWidth: '900px',
          margin: '0 auto'
        }} className="sm:grid-cols-2 lg:grid-cols-3">
          {contactItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -8,
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
              }}
              style={{
                backgroundColor: '#ffffff',
                padding: '2rem 1.5rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                border: '1px solid rgba(0,0,0,0.04)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '200px'
              }}
            >
              {/* Icon Circle */}
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'rgba(5, 150, 105, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
                transition: 'all 0.3s ease',
                fontSize: '1.5rem',
                color: '#059669'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#059669';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(5, 150, 105, 0.1)';
                e.currentTarget.style.color = '#059669';
              }}
              >
                <i className={`fas ${item.icon}`}></i>
              </div>

              {/* Label */}
              <p style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#9ca3af',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.5rem'
              }}>
                {item.label}
              </p>

              {/* Value / Link */}
              {item.link ? (
                <a 
                  href={item.link}
                  target={item.id === 'email' ? '_blank' : '_self'}
                  rel={item.id === 'email' ? 'noopener noreferrer' : ''}
                  style={{
                    color: hoveredLink === item.id ? '#047857' : '#1f2937',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    fontSize: 'clamp(0.9rem, 1vw, 1rem)',
                    fontWeight: 500,
                    wordBreak: 'break-word'
                  }}
                  onMouseEnter={() => setHoveredLink(item.id)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {item.value}
                </a>
              ) : (
                <p style={{
                  color: '#1f2937',
                  fontSize: 'clamp(0.9rem, 1vw, 1rem)',
                  fontWeight: 500
                }}>
                  {item.value}
                </p>
              )}

              {/* Copy Button for Phone */}
              {item.showCopy && (
                <button
                  onClick={() => handleCopyPhone(item.value)}
                  style={{
                    marginTop: '0.75rem',
                    background: 'none',
                    border: 'none',
                    color: '#6b7280',
                    cursor: 'pointer',
                    padding: '0.3rem 0.75rem',
                    borderRadius: '0.375rem',
                    fontSize: '0.75rem',
                    transition: 'all 0.3s ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    backgroundColor: '#f3f4f6'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#e5e7eb';
                    e.currentTarget.style.color = '#059669';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#f3f4f6';
                    e.currentTarget.style.color = '#6b7280';
                  }}
                >
                  <i className="fas fa-copy" style={{ fontSize: '0.65rem' }}></i>
                  Copy Number
                </button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          style={{
            textAlign: 'center',
            marginTop: '3rem',
            paddingTop: '2rem',
            borderTop: '1px solid #e5e7eb',
            maxWidth: '600px',
            margin: '3rem auto 0'
          }}
        >
          <p style={{
            fontSize: '0.875rem',
            color: '#6b7280',
            marginBottom: '1rem',
            fontWeight: 500
          }}>
            Connect with us on social media
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem'
          }}>
            <a 
              href={companyData.social.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: '#f3f4f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#4b5563',
                fontSize: '1.25rem',
                transition: 'all 0.3s ease',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#059669';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
                e.currentTarget.style.color = '#4b5563';
              }}
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a 
              href={companyData.social.twitter} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: '#f3f4f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#4b5563',
                fontSize: '1.25rem',
                transition: 'all 0.3s ease',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1DA1F2';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
                e.currentTarget.style.color = '#4b5563';
              }}
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a 
              href={companyData.social.facebook} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: '#f3f4f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#4b5563',
                fontSize: '1.25rem',
                transition: 'all 0.3s ease',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1877F2';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
                e.currentTarget.style.color = '#4b5563';
              }}
            >
              <i className="fab fa-facebook-f"></i>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Copy Toast Notification */}
      {showCopyToast && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#047857',
          color: '#ffffff',
          padding: '0.75rem 1.5rem',
          borderRadius: '0.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          zIndex: 1000,
          fontWeight: 500,
          animation: 'fadeInUp 0.3s ease'
        }}>
          <i className="fas fa-check-circle" style={{ marginRight: '0.5rem' }}></i>
          Phone number copied!
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }
      `}</style>
    </section>
  );
}