'use client';

import { companyData } from '@/lib/data';
import { motion } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import AnimatedText from '@/components/AnimatedText';
import dynamic from 'next/dynamic';

// Lazy load heavy components
const ThreeDGlobe = dynamic(() => import('@/components/ThreeDGlobe'), {
  ssr: false,
  loading: () => null,
});

const ParticleBackground = dynamic(() => import('@/components/ParticleBackground'), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo('.hero-badge',
        { opacity: 0, y: 30, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.3 }
      )
      .fromTo('.hero-buttons',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2 },
        '-=0.4'
      )
      .fromTo('.hero-stats',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2 },
        '-=0.4'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Lazy load video only when in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && videoRef.current) {
          videoRef.current.load();
        }
      },
      { threshold: 0.1 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleVideoError = () => {
    setVideoError(true);
  };

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    
    if (targetId === 'home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }
    
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navHeight = 64;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      ref={containerRef}
      style={{
        position: 'relative',
        minHeight: '90vh',
        height: '90vh',
        maxHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.95) 0%, rgba(4, 120, 87, 0.9) 50%, rgba(6, 78, 59, 0.95) 100%)'
      }}
    >
      {/* Video Background - Optimized with lazy loading */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        onLoadedData={() => setIsVideoLoaded(true)}
        onError={handleVideoError}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          opacity: isVideoLoaded && !videoError ? 1 : 0,
          transition: 'opacity 0.8s ease-in-out'
        }}
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>

      {/* Darker Green Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.88) 0%, rgba(4, 120, 87, 0.82) 50%, rgba(6, 78, 59, 0.88) 100%)',
        zIndex: 1,
      }} />

      {/* Strong Dark Gradient for Text Contrast */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.3) 100%)',
        zIndex: 1,
      }} />

      {/* Particle Background - Lazy Loaded */}
      <ParticleBackground />

      {/* 3D Globe - Lazy Loaded */}
      <ThreeDGlobe />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '1.5rem 1.5rem',
        width: '100%'
      }}>
        <div style={{
          maxWidth: '56rem'
        }}>
          <motion.div 
            className="hero-badge"
            style={{
              display: 'inline-block',
              padding: '0.5rem 1.5rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.35)',
              marginBottom: '1.5rem',
              fontSize: 'clamp(0.85rem, 1vw, 1rem)',
              color: '#ffffff',
              boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
              fontWeight: 600,
              letterSpacing: '0.02em'
            }}
          >
            <i className="fas fa-rocket" style={{ marginRight: '0.5rem', color: '#ffffff' }}></i>
            Trusted by 500+ businesses worldwide
          </motion.div>

          {/* HEADING - With responsive font size */}
          <AnimatedText
            text={companyData.tagline}
            className="hero-title"
            type="words"
            delay={0.5}
            stagger={0.05}
            style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 2.2rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#ffffff',
              textShadow: '0 4px 50px rgba(0,0,0,0.5), 0 2px 20px rgba(0,0,0,0.3), 0 8px 80px rgba(0,0,0,0.2)',
              letterSpacing: '-0.02em',
              textRendering: 'optimizeLegibility',
            }}
          />

          {/* PARAGRAPH */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            style={{
              fontSize: 'clamp(0.9rem, 1.2vw, 1.1rem)',
              color: 'rgba(255,255,255,0.95)',
              marginBottom: '1.5rem',
              maxWidth: '48rem',
              lineHeight: 1.6,
              textShadow: '0 2px 30px rgba(0,0,0,0.3)',
              fontWeight: 400,
              letterSpacing: '0.01em'
            }}
          >
            Empowering businesses with strategic financial insights, 
            meticulous accounting, and forward-thinking consulting solutions.
          </motion.p>

          {/* BUTTONS */}
          <motion.div 
            className="hero-buttons"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.8rem',
              marginBottom: '1.5rem'
            }}
          >
            <motion.a 
              href="#contact" 
              onClick={(e) => handleSmoothScroll(e, 'contact')}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              style={{
                backgroundColor: '#ffffff',
                color: '#047857',
                padding: '0.7rem 2rem',
                borderRadius: '9999px',
                fontWeight: 700,
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: 'clamp(0.8rem, 0.9vw, 0.95rem)',
                border: '1px solid rgba(255,255,255,0.2)',
                letterSpacing: '0.01em'
              }}
            >
              <i className="fas fa-calendar-check" style={{ marginRight: '0.5rem' }}></i> 
              Book a Consultation
            </motion.a>
            
            <motion.a 
              href="#services" 
              onClick={(e) => handleSmoothScroll(e, 'services')}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              style={{
                backgroundColor: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                color: '#ffffff',
                border: '2px solid rgba(255,255,255,0.3)',
                padding: '0.7rem 2rem',
                borderRadius: '9999px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: 'clamp(0.8rem, 0.9vw, 0.95rem)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                letterSpacing: '0.01em'
              }}
            >
              <i className="fas fa-play" style={{ marginRight: '0.5rem' }}></i> 
              Get Started
            </motion.a>
            
            <motion.a 
              href="#contact" 
              onClick={(e) => handleSmoothScroll(e, 'contact')}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              style={{
                backgroundColor: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                color: '#ffffff',
                border: '2px solid rgba(255,255,255,0.15)',
                padding: '0.7rem 2rem',
                borderRadius: '9999px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: 'clamp(0.8rem, 0.9vw, 0.95rem)',
                letterSpacing: '0.01em'
              }}
            >
              <i className="fas fa-envelope" style={{ marginRight: '0.5rem' }}></i> 
              Contact Us
            </motion.a>
          </motion.div>

          {/* STATS */}
          <motion.div 
            className="hero-stats"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 'clamp(1.5rem, 2.5vw, 3rem)',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255,255,255,0.15)'
            }}
          >
            {[
              { value: '12+', label: 'Years Experience' },
              { value: '500+', label: 'Clients Served' },
              { value: '98%', label: 'Satisfaction Rate' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  fontSize: 'clamp(1.4rem, 2.2vw, 2rem)',
                  fontWeight: 800,
                  color: '#ffffff',
                  textShadow: '0 2px 20px rgba(0,0,0,0.2)',
                  letterSpacing: '0.02em'
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: 'clamp(0.7rem, 0.8vw, 0.85rem)',
                  color: 'rgba(255,255,255,0.75)',
                  fontWeight: 500,
                  letterSpacing: '0.03em'
                }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: 'absolute',
          bottom: '1.2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.3rem',
          color: 'rgba(255,255,255,0.6)',
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase'
        }}
      >
        <span>Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <i className="fas fa-chevron-down" style={{ fontSize: '0.875rem' }}></i>
        </motion.div>
      </motion.div>
    </section>
  );
}