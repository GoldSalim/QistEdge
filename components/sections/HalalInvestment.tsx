'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function HalalInvestment() {
  const [formEmail, setFormEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formEmail }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setMessage('🎉 You\'re on the waitlist! Check your inbox for confirmation.');
        setFormEmail('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  return (
    <section id="halal-investment" style={{
      padding: 'clamp(3rem, 6vw, 6rem) 0',
      backgroundColor: '#f8fafc',
      position: 'relative',
      overflow: 'hidden',
      width: '100%'
    }}>
      {/* Subtle background decoration */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        height: '500px',
        background: 'radial-gradient(circle at 50% -20%, rgba(5, 150, 105, 0.08) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem',
        position: 'relative',
        zIndex: 1,
        width: '100%'
      }}>
        
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 6rem)' }}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#ecfdf5',
              color: '#047857',
              padding: '0.5rem 1.25rem',
              borderRadius: '50px',
              fontWeight: 600,
              fontSize: '0.875rem',
              marginBottom: '2rem',
              border: '1px solid #d1fae5'
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
            Fund I — Fully Subscribed
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '1.5rem',
              lineHeight: 1.15,
              letterSpacing: '-0.02em'
            }}
          >
            Investing, done <span style={{ color: '#059669' }}>differently.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.125rem)',
              color: '#475569',
              maxWidth: '750px',
              margin: '0 auto 2.5rem auto',
              lineHeight: 1.7
            }}
          >
            QistEdge is a Sharia-compliant investment club that goes beyond compliance tickboxing. We finance small businesses to generate a positive societal impact, and every member shares in the outcome.
          </motion.p>
          
          <motion.a
            href="#waitlist-form"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'inline-block',
              backgroundColor: '#059669',
              color: '#ffffff',
              padding: '1rem 2.5rem',
              borderRadius: '0.5rem',
              fontWeight: 600,
              fontSize: '1.05rem',
              textDecoration: 'none',
              boxShadow: '0 10px 20px -5px rgba(5, 150, 105, 0.4)',
              transition: 'background-color 0.3s'
            }}
          >
            Join the waitlist
          </motion.a>
        </div>

        {/* NEW STYLED "OUR STORY" SECTION */}
        <div style={{ marginBottom: 'clamp(3rem, 6vw, 6rem)' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              maxWidth: '950px', 
              margin: '0 auto',
              backgroundColor: '#f0fdf4', 
              border: '1px solid #bbf7d0', 
              borderRadius: '1.5rem',
              padding: 'clamp(1.5rem, 4vw, 4rem)',
              boxShadow: '0 10px 30px -10px rgba(5, 150, 105, 0.1)'
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 800, color: '#064e3b', marginBottom: '0.5rem' }}>
                Our Story
              </h2>
              <div style={{ width: '3rem', height: '4px', backgroundColor: '#059669', margin: '0 auto', borderRadius: '2px' }}></div>
            </div>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr', // Strictly 1 column on mobile
              gap: '2rem',
              alignItems: 'center'
            }} className="story-grid">
              
              {/* Text Side */}
              <div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <i className="fas fa-quote-left" style={{ fontSize: '2rem', color: '#34d399' }}></i>
                </div>
                <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', fontWeight: 600, color: '#065f46', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  "This is the investment I wanted but couldn't find."
                </p>
                <p style={{ color: '#047857', marginBottom: '1.25rem', lineHeight: 1.7, fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)' }}>
                  A few years ago I was advising world-leading companies and had most of my money invested in them, directly or indirectly. However, I became uneasy about the impact of how I was using my time and money. Leaving my job was easy, but finding Sharia-compliant investments that went beyond minimum compliance wasn't.
                </p>
                <p style={{ color: '#047857', lineHeight: 1.7, fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)' }}>
                  It began as a small group of friends pooling capital and doing the homework ourselves, looking at the investments, the companies being funded, and the impact on society. It worked. So we built the structure, registered it properly, and opened it to others who had been looking for the same thing.
                </p>
              </div>
              
              {/* Founder Card Side */}
              <div style={{
                backgroundColor: '#ffffff',
                padding: 'clamp(1.5rem, 3vw, 2rem)',
                borderRadius: '1rem',
                boxShadow: '0 15px 35px -5px rgba(0,0,0,0.08)',
                border: '1px solid #d1fae5',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                position: 'relative'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: '#ecfdf5',
                  color: '#059669',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  marginBottom: '1.5rem'
                }}>
                  OH
                </div>
                <h3 style={{ fontSize: 'clamp(1.2rem, 2vw, 1.35rem)', fontWeight: 700, color: '#0f172a' }}>Onikola Hameed</h3>
                <p style={{ color: '#059669', fontWeight: 600, marginBottom: '1rem', fontSize: '0.9rem' }}>Founder & Managing Partner</p>
                <p style={{ color: '#64748b', fontSize: 'clamp(0.85rem, 1.5vw, 0.9rem)', lineHeight: 1.7 }}>
                  Ex-economic consultant advising the likes of Uber, Amazon and Airbnb. Studied economics at Warwick and Cambridge. PhD candidate in Islamic Finance at Durham.
                </p>
              </div>

            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <div style={{ marginBottom: 'clamp(3rem, 6vw, 6rem)' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
              Everything you get as a partner
            </h2>
            <p style={{ color: '#64748b', fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)' }}>Here's what membership actually includes.</p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)', // Strictly 1 column on mobile
            gap: '1rem'
          }} className="features-grid">
            {[
              'Impact-driven investments',
              'Invest from $1,000',
              '6-8% net returns (expected)',
              'Strictly profit-sharing - no fixed fees',
              '6-month profit distributions',
              '3-month withdrawal notice',
              'Registered as an LLC',
              'Regular reporting & investor dashboard',
              'Have your say in investor meetings'
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -3, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}
                style={{
                  backgroundColor: '#ffffff',
                  padding: '1.25rem 1.5rem',
                  borderRadius: '0.75rem',
                  border: '1px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  transition: 'all 0.3s ease',
                  width: '100%'
                }}
              >
                <div style={{ backgroundColor: '#ecfdf5', padding: '0.5rem', borderRadius: '50%', display: 'flex', flexShrink: 0 }}>
                  <i className="fas fa-check" style={{ color: '#059669', fontSize: '0.875rem' }}></i>
                </div>
                <span style={{ fontWeight: 500, color: '#1e293b', fontSize: 'clamp(0.85rem, 1.5vw, 0.95rem)' }}>{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Fee Structure */}
        <div style={{ marginBottom: 'clamp(3rem, 6vw, 6rem)' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
              We only earn when you earn
            </h2>
            <p style={{ color: '#64748b', fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)' }}>One fee. No management fee, no admin fees, no entry or exit charge.</p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr', // Strictly 1 column on mobile
            gap: '2rem'
          }} className="fee-grid">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              style={{ padding: 'clamp(1rem, 3vw, 2rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            >
              <h3 style={{ fontSize: 'clamp(3rem, 8vw, 4rem)', color: '#059669', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1 }}>30%</h3>
              <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', fontWeight: 600, color: '#0f172a', marginBottom: '1rem' }}>of profits</p>
              <p style={{ color: '#475569', marginBottom: '2rem', fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)', lineHeight: 1.6 }}>
                We take 30% of the profit we actually make for you and nothing else. If there's no profit, we don't get paid.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {['Management fee: $0', 'Administration fee: $0', 'Entry / exit fee: $0', 'Owed in a losing year: $0'].map((item, idx) => (
                  <li key={idx} style={{ padding: '0.85rem 0', borderBottom: '1px dashed #cbd5e1', color: '#334155', display: 'flex', justifyContent: 'space-between', fontWeight: 500, fontSize: 'clamp(0.9rem, 1.5vw, 1rem)' }}>
                    <span>{item.split(':')[0]}</span>
                    <span style={{ color: '#059669', fontWeight: 700 }}>{item.split(':')[1]}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              style={{
                backgroundColor: '#ffffff',
                padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                borderRadius: '1rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 20px 40px -10px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <h4 style={{ fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', fontWeight: 700, color: '#0f172a', marginBottom: '1rem' }}>Why this is our edge</h4>
              <p style={{ color: '#475569', marginBottom: '2rem', lineHeight: 1.6, fontSize: 'clamp(0.95rem, 1.5vw, 1rem)' }}>
                A fund that charges a percentage of the money you hand over gets paid whether it performs or not. Its incentive is to gather assets. Ours is to grow yours.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: 'auto' }}>
                <div style={{ padding: '1.25rem', backgroundColor: '#f8fafc', borderRadius: '0.75rem', border: '1px solid #e2e8f0' }}>
                  <strong style={{ display: 'block', marginBottom: '0.25rem', color: '#64748b', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Typical fund</strong>
                  <span style={{ color: '#334155', fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)' }}>2% of assets, every year, plus 20% of profits.</span>
                </div>
                <div style={{ padding: '1.25rem', backgroundColor: '#ecfdf5', borderRadius: '0.75rem', border: '1px solid #a7f3d0' }}>
                  <strong style={{ display: 'block', marginBottom: '0.25rem', color: '#047857', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>QistEdge</strong>
                  <span style={{ color: '#065f46', fontWeight: 600, fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)' }}>30% of profits only. No profit, no fee.</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Waitlist CTA Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          id="waitlist-form" 
          style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            color: '#ffffff',
            padding: 'clamp(2.5rem, 6vw, 4rem) 1.5rem',
            borderRadius: '1.5rem',
            textAlign: 'center',
            maxWidth: '800px',
            margin: '0 auto',
            boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.4)',
            position: 'relative',
            overflow: 'hidden',
            width: '100%'
          }}
        >
          {/* Subtle glow inside the dark card */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle, rgba(5, 150, 105, 0.15) 0%, transparent 60%)',
            pointerEvents: 'none'
          }} />

          <h3 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 700, marginBottom: '1rem', position: 'relative' }}>
            Be first in line for the next fund
          </h3>
          <p style={{ color: '#94a3b8', marginBottom: '2.5rem', fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)', position: 'relative' }}>
            Join the waitlist. We'll reach out the moment a new allocation opens.
          </p>
          
          <form onSubmit={handleWaitlistSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '420px', margin: '0 auto', position: 'relative' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
              <label htmlFor="email" style={{ fontSize: '0.875rem', color: '#cbd5e1', fontWeight: 500, paddingLeft: '0.25rem' }}>Email Address</label>
              <input 
                id="email"
                type="email" 
                placeholder="you@example.com" 
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                required
                disabled={status === 'loading'}
                style={{
                  padding: '1rem 1.25rem',
                  borderRadius: '0.5rem',
                  border: '1px solid #334155',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  color: '#ffffff',
                  fontSize: '1rem',
                  width: '100%',
                  outline: 'none',
                  transition: 'border-color 0.3s',
                  opacity: status === 'loading' ? 0.6 : 1
                }}
              />
            </div>
            
            <button 
              type="submit" 
              disabled={status === 'loading'}
              style={{
                backgroundColor: status === 'success' ? '#10b981' : '#059669',
                color: '#ffffff',
                padding: '1rem',
                borderRadius: '0.5rem',
                fontWeight: 600,
                border: 'none',
                cursor: status === 'loading' ? 'wait' : 'pointer',
                fontSize: '1rem',
                transition: 'all 0.3s',
                opacity: status === 'loading' ? 0.7 : 1,
                marginTop: '0.5rem',
                boxShadow: '0 4px 14px 0 rgba(5, 150, 105, 0.39)'
              }}
            >
              {status === 'loading' ? 'Sending...' : status === 'success' ? '✓ Added to Waitlist' : 'Join the waitlist'}
            </button>

            {message && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginTop: '0.5rem',
                  fontSize: '0.9rem',
                  color: status === 'success' ? '#34d399' : '#f87171',
                  textAlign: 'center',
                  fontWeight: 500
                }}
              >
                {message}
              </motion.p>
            )}
          </form>
        </motion.div>

      </div>

      {/* CSS for the Halal section responsive grids */}
      <style>{`
        .story-grid { grid-template-columns: 1fr; }
        .features-grid { grid-template-columns: 1fr; }
        .fee-grid { grid-template-columns: 1fr; }

        @media (min-width: 768px) {
          .story-grid { grid-template-columns: 1.2fr 0.8fr; }
          .features-grid { grid-template-columns: repeat(3, 1fr); }
          .fee-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </section>
  );
}