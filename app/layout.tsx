'use client';

import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { LenisProvider } from '@/components/LenisProvider';
import LoadingScreen from '@/components/LoadingScreen';
import { useEffect, useState } from 'react';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <html lang="en">
      <head>
        {/* Preconnect for faster external resource loading */}
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
        <link rel="dns-prefetch" href="https://cdnjs.cloudflare.com" />
        
        {/* Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
        />
      </head>
      <body className={inter.className}>
        {/* Loading Screen - Only shows on first load */}
        {mounted && <LoadingScreen />}
        
        <LenisProvider>
          <Navbar />
          {/* ADDED paddingTop SO CONTENT DOESN'T HIDE BEHIND FIXED NAVBAR */}
          <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
            {children}
          </main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}