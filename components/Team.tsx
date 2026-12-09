'use client';

import { teamData } from '@/lib/data';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

// Added interface to fix the "any" TypeScript error
interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio?: string;
  perspective?: string;
  expertise?: string[];
}

export default function Team() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalContentRef = useRef<HTMLDivElement>(null);
  const scrollPositionRef = useRef<number>(0);

  const handleMemberClick = (member: TeamMember) => {
    scrollPositionRef.current = window.scrollY;
    setSelectedMember(member);
    setIsModalOpen(true);
    // eslint-disable-next-line react-hooks/immutability
    document.body.style.overflow = 'hidden';
    // eslint-disable-next-line react-hooks/immutability
    document.body.style.position = 'fixed';
    // eslint-disable-next-line react-hooks/immutability
    document.body.style.width = '100%';
    // eslint-disable-next-line react-hooks/immutability
    document.body.style.top = `-${scrollPositionRef.current}px`;
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // eslint-disable-next-line react-hooks/immutability
    document.body.style.overflow = '';
    // eslint-disable-next-line react-hooks/immutability
    document.body.style.position = '';
    // eslint-disable-next-line react-hooks/immutability
    document.body.style.width = '';
    // eslint-disable-next-line react-hooks/immutability
    document.body.style.top = '';
    window.scrollTo(0, scrollPositionRef.current);
    setTimeout(() => setSelectedMember(null), 300);
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isModalOpen]);

  useEffect(() => {
    if (isModalOpen && modalContentRef.current) {
      const handleWheel = (e: WheelEvent) => {
        e.stopPropagation();
      };
      modalContentRef.current.addEventListener('wheel', handleWheel, { passive: true });
      
      return () => {
        if (modalContentRef.current) {
          modalContentRef.current.removeEventListener('wheel', handleWheel);
        }
      };
    }
  }, [isModalOpen]);

  const handleCardClick = (e: React.MouseEvent, member: TeamMember) => {
    e.preventDefault();
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
    handleMemberClick(member);
  };

  return (
    <>
      <section 
        id="team"
        style={{
          padding: 'clamp(2rem, 8vh, 5rem) 0',
          backgroundColor: '#f9fafb',
          position: 'relative',
          zIndex: 1,
          scrollMarginTop: '64px'
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 clamp(1rem, 3vw, 2rem)'
        }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{
              fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
              fontWeight: 700,
              textAlign: 'center',
              marginBottom: 'clamp(0.5rem, 2vh, 1rem)',
              color: '#1f2937'
            }}
          >
            Our Team
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 'clamp(3rem, 8vw, 5rem)' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            style={{
              height: '0.25rem',
              backgroundColor: '#059669',
              margin: '0 auto clamp(1.5rem, 4vh, 3rem) auto'
            }}
          ></motion.div>
          
          <div 
            className="team-grid"
            style={{
              display: 'grid',
              gap: 'clamp(1rem, 2vw, 2rem)',
            }}
          >
            {teamData.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -8,
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                }}
                onClick={(e) => handleCardClick(e, member as TeamMember)}
                style={{
                  backgroundColor: '#ffffff',
                  padding: 'clamp(1.2rem, 3vw, 1.5rem)',
                  borderRadius: '0.75rem',
                  boxShadow: hoveredIndex === idx 
                    ? '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' 
                    : '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: hoveredIndex === idx ? '2px solid #059669' : '2px solid transparent',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div style={{
                  width: 'clamp(4rem, 8vw, 6rem)',
                  height: 'clamp(4rem, 8vw, 6rem)',
                  borderRadius: '9999px',
                  margin: '0 auto clamp(0.75rem, 2vw, 1rem) auto',
                  overflow: 'hidden',
                  border: hoveredIndex === idx ? '3px solid #059669' : '3px solid transparent',
                  transition: 'all 0.3s ease',
                  flexShrink: 0,
                  position: 'relative'
                }}>
                  <Image
                    src={member.image || '/mariam.jpg'}
                    alt={member.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 4rem, (max-width: 1024px) 5rem, 6rem"
                  />
                </div>

                <h4 style={{
                  fontWeight: 700,
                  fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                  color: '#1f2937',
                  marginBottom: 'clamp(0.25rem, 0.5vw, 0.5rem)'
                }}>{member.name}</h4>
                <p style={{
                  color: hoveredIndex === idx ? '#047857' : '#059669',
                  fontSize: 'clamp(0.75rem, 1vw, 0.875rem)',
                  transition: 'all 0.3s ease',
                  fontWeight: 500
                }}>{member.role}</p>
                
                {hoveredIndex === idx && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '3rem' }}
                    transition={{ duration: 0.3 }}
                    style={{
                      height: '2px',
                      backgroundColor: '#059669',
                      marginTop: 'clamp(0.5rem, 1vw, 0.75rem)',
                      borderRadius: '1px'
                    }}
                  />
                )}

                <div style={{
                  marginTop: '0.75rem',
                  fontSize: '0.65rem',
                  color: '#9ca3af',
                  opacity: hoveredIndex === idx ? 1 : 0,
                  transition: 'opacity 0.3s ease'
                }}>
                  <i className="fas fa-arrow-right" style={{ marginRight: '0.25rem' }}></i>
                  Click to learn more
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <style>{`
          /* Mobile First - Strict 1 column on all phones */
          .team-grid {
            grid-template-columns: 1fr;
          }
          
          /* Small tablets (2 columns) */
          @media (min-width: 640px) {
            .team-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }
          
          /* Tablets (3 columns) */
          @media (min-width: 768px) {
            .team-grid {
              grid-template-columns: repeat(3, 1fr);
            }
          }
          
          /* Desktop (4 columns) */
          @media (min-width: 1024px) {
            .team-grid {
              grid-template-columns: repeat(4, 1fr);
            }
          }
        `}</style>
      </section>

      {/* Modal - Full functionality restored */}
      <AnimatePresence>
        {isModalOpen && selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              zIndex: 99999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
              overscrollBehavior: 'contain'
            }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              closeModal();
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 30 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '1.5rem',
                maxWidth: '600px',
                width: '100%',
                maxHeight: '85vh',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                overflow: 'hidden'
              }}
            >
              <div style={{
                position: 'sticky',
                top: 0,
                backgroundColor: '#ffffff',
                zIndex: 10,
                padding: '1rem 1.5rem 0.5rem 1.5rem',
                display: 'flex',
                justifyContent: 'flex-end',
                borderBottom: '1px solid #f3f4f6',
                flexShrink: 0
              }}>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    closeModal();
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#6b7280',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backgroundColor: '#f3f4f6'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#e5e7eb';
                    e.currentTarget.style.color = '#1f2937';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#f3f4f6';
                    e.currentTarget.style.color = '#6b7280';
                  }}
                >
                  <i className="fas fa-times"></i>
                  Cancel
                </button>
              </div>

              <div 
                ref={modalContentRef}
                style={{
                  overflowY: 'auto',
                  padding: '1.5rem 2rem 2rem 2rem',
                  flex: 1,
                  overscrollBehavior: 'contain',
                  WebkitOverflowScrolling: 'touch',
                  cursor: 'default'
                }}
                onWheel={(e) => {
                  e.stopPropagation();
                }}
                onKeyDown={(e) => {
                  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) {
                    e.stopPropagation();
                  }
                }}
                tabIndex={0}
              >
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    width: '8rem',
                    height: '8rem',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '3px solid #059669',
                    position: 'relative',
                    marginBottom: '1rem'
                  }}>
                    <Image
                      src={selectedMember.image || '/mariam.jpg'}
                      alt={selectedMember.name}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#1f2937',
                    marginBottom: '0.25rem'
                  }}>
                    {selectedMember.name}
                  </h3>
                  <p style={{
                    color: '#059669',
                    fontWeight: 600,
                    fontSize: '1rem'
                  }}>
                    {selectedMember.role}
                  </p>
                </div>

                <div style={{
                  borderTop: '2px solid #f3f4f6',
                  paddingTop: '1.5rem'
                }}>
                  <h4 style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#1f2937',
                    marginBottom: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <i className="fas fa-user-circle" style={{ color: '#059669' }}></i>
                    About {selectedMember.name}
                  </h4>
                  <p style={{
                    color: '#4b5563',
                    lineHeight: 1.7,
                    fontSize: '0.95rem'
                  }}>
                    {selectedMember.bio || `${selectedMember.name} is a dedicated ${selectedMember.role} at QistEdge Professionals with a passion for delivering exceptional financial and accounting services.`}
                  </p>
                </div>

                <div style={{
                  borderTop: '2px solid #f3f4f6',
                  paddingTop: '1.5rem',
                  marginTop: '1.5rem'
                }}>
                  <h4 style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#1f2937',
                    marginBottom: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <i className="fas fa-lightbulb" style={{ color: '#059669' }}></i>
                    {selectedMember.name === 'Onikola Hameed' ? 'Aims & Objectives' : 'Perspective on Accounting'}
                  </h4>
                  <p style={{
                    color: '#4b5563',
                    lineHeight: 1.7,
                    fontSize: '0.95rem'
                  }}>
                    {selectedMember.perspective || `${selectedMember.name} believes in a client-centric approach to ${selectedMember.role.toLowerCase()}, focusing on transparency, integrity, and delivering measurable results.`}
                  </p>
                </div>

                <div style={{
                  borderTop: '2px solid #f3f4f6',
                  paddingTop: '1.5rem',
                  marginTop: '1.5rem'
                }}>
                  <h4 style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#1f2937',
                    marginBottom: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <i className="fas fa-graduation-cap" style={{ color: '#059669' }}></i>
                    Experience & Expertise
                  </h4>
                  <ul style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}>
                    {selectedMember.expertise ? (
                      selectedMember.expertise.map((item: string, i: number) => (
                        <li key={i} style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          color: '#4b5563',
                          fontSize: '0.9rem'
                        }}>
                          <i className="fas fa-check-circle" style={{ color: '#059669', fontSize: '0.75rem' }}></i>
                          {item}
                        </li>
                      ))
                    ) : (
                      <li style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: '#4b5563',
                        fontSize: '0.9rem'
                      }}>
                        <i className="fas fa-check-circle" style={{ color: '#059669', fontSize: '0.75rem' }}></i>
                        {selectedMember.expertise || 'Financial Analysis & Strategy'}
                      </li>
                    )}
                  </ul>
                </div>

                <div style={{
                  marginTop: '1.5rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid #f3f4f6',
                  textAlign: 'center'
                }}>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      closeModal();
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      color: '#059669',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      padding: '0.5rem 1.5rem',
                      borderRadius: '0.5rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      backgroundColor: 'rgba(5, 150, 105, 0.1)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(5, 150, 105, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(5, 150, 105, 0.1)';
                    }}
                  >
                    <i className="fas fa-arrow-left"></i>
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}