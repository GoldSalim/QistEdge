'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionRevealProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
}

export default function SectionReveal({ 
  children, 
  direction = 'up', 
  delay = 0 
}: SectionRevealProps) {
  
  // Set the starting position based on direction
  const initial = {
    opacity: 0,
    x: direction === 'left' ? -100 : direction === 'right' ? 100 : 0,
    y: direction === 'up' ? 50 : direction === 'down' ? -50 : 0,
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }} // Triggers slightly before it hits the screen
      transition={{
        duration: 0.8,
        delay: delay,
        ease: [0.21, 0.47, 0.32, 0.98], // A very smooth, premium cubic-bezier curve
      }}
    >
      {children}
    </motion.div>
  );
}