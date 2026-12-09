'use client';

import { useEffect, useState, ReactNode } from 'react';
import LoadingScreen from './LoadingScreen';
import { motion, AnimatePresence } from 'framer-motion';

export default function ClientWrapper({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <>
        <LoadingScreen />
        <div style={{ opacity: 0 }}>{children}</div>
      </>
    );
  }

  return (
    <>
      <LoadingScreen />
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}