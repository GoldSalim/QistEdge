'use client';

import { industriesData } from '@/lib/data';
import { useState } from 'react';

export default function Industries() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="industries" style={{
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
        }} className="md:text-4xl">Industries We Serve</h2>
        <div style={{
          width: '5rem',
          height: '0.25rem',
          backgroundColor: '#059669',
          margin: '0 auto 3rem auto'
        }}></div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1.5rem'
        }} className="md:grid-cols-3 lg:grid-cols-6">
          {industriesData.map((industry, idx) => (
            <div key={idx} style={{
              backgroundColor: hoveredIndex === idx ? '#ecfdf5' : '#f9fafb',
              padding: '1.5rem',
              borderRadius: '0.75rem',
              textAlign: 'center',
              border: '1px solid #f3f4f6',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}>
              <i className={`fas fa-${getIcon(industry)}`} style={{
                fontSize: '1.875rem',
                color: '#059669',
                marginBottom: '0.75rem',
                display: 'block'
              }}></i>
              <span style={{ fontWeight: 500 }}>{industry}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function getIcon(industry: string): string {
  const icons: Record<string, string> = {
    'Banking': 'university',
    'Retail': 'store',
    'Healthcare': 'heartbeat',
    'Manufacturing': 'industry',
    'Technology': 'microchip',
    'SMEs & Startups': 'rocket'
  };
  return icons[industry] || 'building';
}