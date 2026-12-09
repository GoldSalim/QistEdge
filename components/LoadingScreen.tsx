'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Loading...');

  const loadingMessages = [
    'Loading...',
    'Preparing your experience...',
    'Almost ready...',
  ];

  useEffect(() => {
    let progressInterval: NodeJS.Timeout;
    let textInterval: NodeJS.Timeout;
    let timeoutId: NodeJS.Timeout;

    // Start progress animation - will reach 100% in 3 seconds
    const startTime = Date.now();
    const totalDuration = 3000; // 3 seconds

    progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / totalDuration) * 100, 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(progressInterval);
      }
    }, 20); // Update every 20ms for smooth animation

    // Change loading text every second
    let textIndex = 0;
    textInterval = setInterval(() => {
      textIndex = (textIndex + 1) % loadingMessages.length;
      setLoadingText(loadingMessages[textIndex]);
    }, 1000);

    // Force hide after 3 seconds
    timeoutId = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setIsLoading(false);
        clearInterval(progressInterval);
        clearInterval(textInterval);
      }, 300);
    }, totalDuration);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
      clearTimeout(timeoutId);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 99999,
          }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2rem',
              maxWidth: '400px',
              width: '100%',
              padding: '0 2rem'
            }}
          >
            {/* Animated Logo / Icon */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 360]
              }}
              transition={{ 
                scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 3, repeat: Infinity, ease: "linear" }
              }}
              style={{
                fontSize: '3.5rem',
                color: '#059669'
              }}
            >
              <i className="fas fa-chart-line"></i>
            </motion.div>

            {/* Company Name */}
            <h1 style={{
              fontSize: '2rem',
              fontWeight: 700,
              color: '#047857',
              letterSpacing: '-0.5px'
            }}>
              QistEdge Professionals
            </h1>

            {/* Tagline */}
            <p style={{
              color: '#6b7280',
              fontSize: '0.9rem',
              textAlign: 'center'
            }}>
              Finance • Accounting • Consulting
            </p>

            {/* Progress Bar Container */}
            <div style={{
              width: '100%',
              height: '6px',
              backgroundColor: '#e5e7eb',
              borderRadius: '3px',
              overflow: 'hidden',
              marginTop: '1rem',
              position: 'relative'
            }}>
              {/* Progress Bar Fill */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
                style={{
                  height: '100%',
                  backgroundColor: '#059669',
                  borderRadius: '3px',
                  position: 'relative'
                }}
              >
                {/* Shimmer Effect */}
                <motion.div
                  animate={{ x: ['0%', '100%'] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                    width: '50%'
                  }}
                />
              </motion.div>
            </div>

            {/* Progress Percentage */}
            <p style={{
              color: '#9ca3af',
              fontSize: '0.8rem',
              marginTop: '-0.5rem',
              fontWeight: 500
            }}>
              {loadingText} {Math.round(progress)}%
            </p>

            {/* Loading Dots Animation */}
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              marginTop: '0.5rem'
            }}>
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [0, -8, 0],
                    opacity: [0.3, 1, 0.3]
                  }}
                  transition={{ 
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeInOut"
                  }}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#059669'
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}