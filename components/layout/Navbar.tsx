'use client';

import { useUIStore } from '@/store/uiStore';
import { companyData } from '@/lib/data';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';

const navLinks = [
  { href: '#home', label: 'Home', id: 'home' },
  { href: '#about', label: 'About', id: 'about' },
  { href: '#services', label: 'Services', id: 'services' },
  { href: '#industries', label: 'Industries', id: 'industries' },
  { href: '#halal-investment', label: 'Halal Investment', id: 'halal-investment' },
  { href: '#team', label: 'Team', id: 'team' },
  { href: '#blog', label: 'Blog', id: 'blog' },
  { href: '#contact', label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const { isMobileMenuOpen, toggleMobileMenu } = useUIStore();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      // Only track active sections on the home page
      if (pathname === '/') {
        const sections = navLinks.map(link => ({
          id: link.id,
          element: document.getElementById(link.id)
        }));

        let currentSection = 'home';
        
        for (const section of sections) {
          if (section.element) {
            const rect = section.element.getBoundingClientRect();
            if (rect.top <= 150) {
              currentSection = section.id;
            }
          }
        }
        setActiveSection(currentSection);
      } else {
        setActiveSection(''); // No active section on other pages
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    
    if (isMobileMenuOpen) {
      toggleMobileMenu();
    }
    
    // If we are NOT on the home page, route back to the home page first
    if (pathname !== '/') {
      router.push(`/#${targetId}`);
      return;
    }

    // If we ARE on the home page, smooth scroll
    setTimeout(() => {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const navHeight = 64;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        backgroundColor: isScrolled ? 'rgba(255,255,255,0.95)' : '#ffffff',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(10px)' : 'none',
        boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.08)' : '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        position: 'fixed', // ← CHANGED TO FIXED
        top: 0,
        width: '100%',     // ← ADDED WIDTH
        zIndex: 9999,      // ← INCREASED Z-INDEX
        height: '64px',
        transition: 'all 0.3s ease'
      }}
    >
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 1rem',
        height: '100%'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '100%'
        }}>
          {/* Logo */}
          <motion.a 
            href="#home"
            onClick={(e) => handleSmoothScroll(e, 'home')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: 'clamp(1rem, 1.2vw, 1.25rem)',
              fontWeight: 700,
              color: '#1f2937',
              textDecoration: 'none',
              cursor: 'pointer'
            }}
          >
            <i className="fas fa-chart-simple" style={{ color: '#059669' }}></i>
            {companyData.name}
          </motion.a>
          
          {/* Desktop Navigation */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem'
          }}
          className="desktop-nav">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <motion.a 
                  key={link.id} 
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    color: isActive ? '#047857' : (hoveredLink === link.label ? '#047857' : '#4b5563'),
                    fontWeight: isActive ? 700 : 500,
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    fontSize: '1rem',
                    padding: '0.5rem 0',
                    borderBottom: isActive ? '2px solid #047857' : (hoveredLink === link.label ? '2px solid #047857' : '2px solid transparent'),
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeDot"
                      style={{
                        position: 'absolute',
                        bottom: '-2px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: '#047857'
                      }}
                    />
                  )}
                </motion.a>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={toggleMobileMenu}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
              display: 'block',
              fontSize: '1.5rem',
              color: '#374151',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0.5rem'
            }}
            className="mobile-menu-btn"
          >
            <i className={`fas fa-${isMobileMenuOpen ? 'times' : 'bars'}`}></i>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{
                overflow: 'hidden',
                backgroundColor: '#ffffff',
                position: 'absolute',
                left: 0,
                right: 0,
                top: '64px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                zIndex: 100
              }}
              className="mobile-menu"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a 
                    key={link.id} 
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.id)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * navLinks.indexOf(link) }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0.75rem 1.5rem',
                      color: isActive ? '#047857' : (hoveredLink === link.label ? '#047857' : '#4b5563'),
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      fontWeight: isActive ? 700 : 500,
                      backgroundColor: isActive ? '#ecfdf5' : (hoveredLink === link.label ? '#ecfdf5' : 'transparent'),
                      cursor: 'pointer',
                      borderBottom: '1px solid #f3f4f6',
                      borderLeft: isActive ? '4px solid #047857' : '4px solid transparent'
                    }}
                    onMouseEnter={() => setHoveredLink(link.label)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <i className={`fas fa-${getIcon(link.id)}`} style={{ 
                      marginRight: '0.75rem', 
                      color: isActive ? '#047857' : '#059669',
                      width: '1.25rem',
                      textAlign: 'center'
                    }}></i>
                    {link.label}
                    {isActive && (
                      <span style={{
                        marginLeft: 'auto',
                        fontSize: '0.75rem',
                        color: '#047857',
                        fontWeight: 600
                      }}>
                        <i className="fas fa-check-circle"></i>
                      </span>
                    )}
                  </motion.a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
          .mobile-menu {
            display: none !important;
          }
        }
        
        @media (max-width: 767px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </motion.nav>
  );
}

function getIcon(id: string): string {
  const icons: Record<string, string> = {
    'home': 'home',
    'about': 'info-circle',
    'services': 'cogs',
    'industries': 'building',
    'halal-investment': 'hand-holding-usd',
    'team': 'users',
    'blog': 'newspaper',
    'contact': 'envelope'
  };
  return icons[id] || 'circle';
}