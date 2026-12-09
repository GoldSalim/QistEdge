'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function ThreeDGlobe() {
  const globeRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only animate when in viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (globeRef.current) {
      observer.observe(globeRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !globeRef.current) return;

    let rotation = 0;
    let animationId: number;

    function animate() {
      rotation += 0.003;
      if (globeRef.current) {
        globeRef.current.style.transform = `rotateY(${rotation}rad) rotateX(${Math.sin(rotation * 0.3) * 0.1}rad)`;
      }
      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isVisible]);

  return (
    <div
      ref={globeRef}
      style={{
        position: 'absolute',
        right: '-5%',
        top: '50%',
        transform: 'translateY(-50%)',
        width: 'clamp(200px, 30vw, 350px)',
        height: 'clamp(200px, 30vw, 350px)',
        zIndex: 0,
        opacity: 0.15,
        pointerEvents: 'none',
        perspective: '800px',
      }}
    >
      {/* Only render when visible */}
      {isVisible && (
        <>
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.6, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: `${50 + i * 25}%`,
                height: `${50 + i * 25}%`,
                borderRadius: '50%',
                border: `1px solid rgba(5, 150, 105, ${0.4 - i * 0.04})`,
                transform: `translate(-50%, -50%) rotateX(${i * 15}deg) rotateY(${i * 20}deg)`,
                transformStyle: 'preserve-3d',
              }}
            />
          ))}
          
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            backgroundColor: '#059669',
            transform: 'translate(-50%, -50%)',
            boxShadow: '0 0 30px rgba(5, 150, 105, 0.4)',
          }} />
        </>
      )}
    </div>
  );
}