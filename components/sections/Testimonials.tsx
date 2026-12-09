'use client';

import { useState } from 'react';
import { testimonialsData } from '@/lib/data';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const testimonial = testimonialsData[current];

  const next = () => setCurrent((prev) => (prev + 1) % testimonialsData.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);

  return (
    <section style={{
      padding: '5rem 0',
      backgroundColor: '#ffffff'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        <h2 style={{
          fontSize: '1.875rem',
          fontWeight: 700,
          textAlign: 'center',
          marginBottom: '1rem'
        }} className="md:text-4xl">Client Testimonials</h2>
        <div style={{
          width: '5rem',
          height: '0.25rem',
          backgroundColor: '#059669',
          margin: '0 auto 3rem auto'
        }}></div>
        
        <div style={{
          maxWidth: '48rem',
          margin: '0 auto',
          backgroundColor: '#f9fafb',
          padding: '2rem',
          borderRadius: '1rem',
          position: 'relative'
        }} className="md:p-12">
          <i className="fas fa-quote-left" style={{
            fontSize: '2.25rem',
            color: '#a7f3d0',
            marginBottom: '1rem',
            display: 'block'
          }}></i>
          <p style={{
            fontSize: '1.25rem',
            color: '#374151',
            marginBottom: '1.5rem'
          }}>"{testimonial.quote}"</p>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <p style={{
                fontWeight: 700,
                fontSize: '1.125rem'
              }}>{testimonial.name}</p>
              <p style={{ color: '#6b7280' }}>{testimonial.company}</p>
              <div style={{
                color: '#10b981',
                marginTop: '0.25rem'
              }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <i key={i} className="fas fa-star" style={{ fontSize: '0.875rem' }}></i>
                ))}
              </div>
            </div>
            <div style={{
              display: 'flex',
              gap: '0.5rem'
            }}>
              <button onClick={prev} style={{
                backgroundColor: '#ffffff',
                padding: '0.5rem',
                borderRadius: '9999px',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#ecfdf5'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}>
                <i className="fas fa-chevron-left"></i>
              </button>
              <button onClick={next} style={{
                backgroundColor: '#ffffff',
                padding: '0.5rem',
                borderRadius: '9999px',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#ecfdf5'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}>
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}