'use client';

import { companyData } from '@/lib/data';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" style={{
      padding: '5rem 0',
      backgroundColor: '#ffffff'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            maxWidth: '56rem',
            margin: '0 auto'
          }}
        >
          <h2 style={{
            fontSize: '1.875rem',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '1rem'
          }} className="md:text-4xl">
            About {companyData.name}
          </h2>
          <div style={{
            width: '5rem',
            height: '0.25rem',
            backgroundColor: '#059669',
            margin: '0 auto 2rem auto'
          }}></div>
          
          <div style={{
            display: 'grid',
            gap: '3rem',
            alignItems: 'center'
          }} className="md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p style={{
                fontSize: '1.125rem',
                color: '#4b5563',
                marginBottom: '1.5rem'
              }}>
                Founded in <strong>{companyData.founded}</strong>, {companyData.name} has been a trusted partner 
                for businesses seeking clarity in their financial journey. We combine deep industry 
                expertise with innovative approaches to deliver results that matter.
              </p>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem'
                  }}
                >
                  <i className="fas fa-bullseye" style={{ color: '#059669', fontSize: '1.25rem', marginTop: '0.25rem' }}></i>
                  <div>
                    <h4 style={{ fontWeight: 600 }}>Our Mission</h4>
                    <p style={{ color: '#4b5563' }}>To empower businesses with financial clarity and strategic insight for sustainable growth.</p>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem'
                  }}
                >
                  <i className="fas fa-eye" style={{ color: '#059669', fontSize: '1.25rem', marginTop: '0.25rem' }}></i>
                  <div>
                    <h4 style={{ fontWeight: 600 }}>Our Vision</h4>
                    <p style={{ color: '#4b5563' }}>To be the most trusted financial advisory partner for businesses worldwide.</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              style={{
                backgroundColor: '#ecfdf5',
                padding: '2rem',
                borderRadius: '1rem'
              }}
            >
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1.5rem',
                textAlign: 'center'
              }}>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <div style={{
                    fontSize: '2.25rem',
                    fontWeight: 700,
                    color: '#047857'
                  }}>{companyData.experience}+</div>
                  <div style={{ color: '#4b5563' }}>Years Experience</div>
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div style={{
                    fontSize: '2.25rem',
                    fontWeight: 700,
                    color: '#047857'
                  }}>500+</div>
                  <div style={{ color: '#4b5563' }}>Clients Served</div>
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div style={{
                    fontSize: '2.25rem',
                    fontWeight: 700,
                    color: '#047857'
                  }}>98%</div>
                  <div style={{ color: '#4b5563' }}>Satisfaction Rate</div>
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div style={{
                    fontSize: '2.25rem',
                    fontWeight: 700,
                    color: '#047857'
                  }}>15+</div>
                  <div style={{ color: '#4b5563' }}>Expert Team</div>
                </motion.div>
              </div>
              <div style={{
                marginTop: '1.5rem',
                textAlign: 'center',
                fontSize: '0.875rem',
                color: '#6b7280'
              }}>
                <i className="fas fa-shield-alt" style={{ color: '#059669', marginRight: '0.25rem' }}></i> Trusted by leading businesses
              </div>
            </motion.div>
          </div>

          {/* NEW HALAL INVESTMENT ADDITION */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            style={{
              marginTop: '4rem',
              padding: '2.5rem',
              backgroundColor: '#f9fafb',
              borderRadius: '1rem',
              border: '1px solid #f3f4f6'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{
                backgroundColor: '#d1fae5',
                color: '#047857',
                padding: '0.75rem',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <i className="fas fa-hand-holding-usd" style={{ fontSize: '1.5rem' }}></i>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827' }}>
                Our Halal Investment Approach
              </h3>
            </div>
            
            <p style={{ fontSize: '1.125rem', color: '#4b5563', marginBottom: '1.5rem', lineHeight: 1.7 }}>
              Beyond traditional accounting, we are proud to offer <strong>Sharia-compliant investment solutions</strong>. We believe in investing done differently—going beyond compliance tick-boxing. We finance small businesses to generate a positive societal impact, and every member shares directly in the outcome. 
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(1, 1fr)',
              gap: '1.5rem'
            }} className="md:grid-cols-3">
              <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #e5e7eb' }}>
                <h4 style={{ fontWeight: 600, color: '#047857', marginBottom: '0.5rem' }}>Strictly Profit-Sharing</h4>
                <p style={{ color: '#4b5563', fontSize: '0.95rem' }}>No fixed management fees. We only earn a share of the profit we actually make for you. No profit, no fee.</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #e5e7eb' }}>
                <h4 style={{ fontWeight: 600, color: '#047857', marginBottom: '0.5rem' }}>Impact-Driven</h4>
                <p style={{ color: '#4b5563', fontSize: '0.95rem' }}>We prioritize investments that fund small businesses and create a measurable, positive societal impact.</p>
              </div>
              <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #e5e7eb' }}>
                <h4 style={{ fontWeight: 600, color: '#047857', marginBottom: '0.5rem' }}>Ethical Screening</h4>
                <p style={{ color: '#4b5563', fontSize: '0.95rem' }}>Every investment undergoes strict Sharia-compliance and ethical screening, so you can grow your wealth with peace of mind.</p>
              </div>
            </div>
          </motion.div>
          {/* END OF NEW ADDITION */}

        </motion.div>
      </div>
    </section>
  );
}