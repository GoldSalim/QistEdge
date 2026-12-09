'use client';

import { useState } from 'react';
import { faqsData } from '@/lib/data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section style={{
      padding: '5rem 0',
      backgroundColor: '#f9fafb'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 1rem',
        maxWidth: '56rem'
      }}>
        <h2 style={{
          fontSize: '1.875rem',
          fontWeight: 700,
          textAlign: 'center',
          marginBottom: '1rem'
        }} className="md:text-4xl">Frequently Asked Questions</h2>
        <div style={{
          width: '5rem',
          height: '0.25rem',
          backgroundColor: '#059669',
          margin: '0 auto 3rem auto'
        }}></div>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {faqsData.map((faq, idx) => (
            <div key={idx} style={{
              backgroundColor: '#ffffff',
              borderRadius: '0.5rem',
              boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
              overflow: 'hidden'
            }}>
              <button
                style={{
                  width: '100%',
                  padding: '1rem 1.5rem',
                  textAlign: 'left',
                  fontWeight: 600,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                {faq.question}
                <i className={`fas fa-chevron-${openIndex === idx ? 'up' : 'down'}`} style={{ color: '#059669' }}></i>
              </button>
              {openIndex === idx && (
                <div style={{
                  padding: '0 1.5rem 1rem 1.5rem',
                  color: '#4b5563',
                  borderTop: '1px solid #f3f4f6',
                  paddingTop: '0.75rem'
                }}>
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}