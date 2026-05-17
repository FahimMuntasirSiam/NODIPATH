import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Navbar from './Navbar';
import Footer from './Footer';
import CustomCursor from './CustomCursor';

interface LayoutProps {
  onOpenInquiry: (tourSlug?: string) => void;
}

export default function Layout({ onOpenInquiry }: LayoutProps) {
  const { pathname } = useLocation();

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EE]">
      {/* Dynamic Custom Tracking Cursor */}
      <CustomCursor />

      {/* Global Toast Notification Handler */}
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: '#0C1A14',
            color: '#FFFFFF',
            border: '1px solid #006A4E',
            fontFamily: 'DM Sans, sans-serif'
          },
          success: {
            iconTheme: {
              primary: '#006A4E',
              secondary: '#FFFFFF'
            }
          },
          error: {
            iconTheme: {
              primary: '#F42A41',
              secondary: '#FFFFFF'
            }
          }
        }} 
      />

      {/* Sticky Premium Navbar */}
      <Navbar onOpenInquiry={onOpenInquiry} />

      {/* Child Routing Port */}
      <main className="flex-grow pt-[73px] md:pt-[84px]">
        <Outlet />
      </main>

      {/* Forest Premium Footer */}
      <Footer />
    </div>
  );
}
