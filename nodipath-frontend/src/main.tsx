import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Load localization setup
import './i18n';

// Load unified global styles
import './index.css';

// Layout wrapper
import Layout from './components/Layout';

// Direct Page mounts
import Home from './pages/Home';
import ToursCatalog from './pages/ToursCatalog';
import TourDetail from './pages/TourDetail';
import Gallery from './pages/Gallery';
import BlogCatalog from './pages/BlogCatalog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

// Custom Global Inquiry Modal
import InquiryModal from './components/InquiryModal';

function App() {
  // Global booking modal state managers
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState('');
  const [selectedDest, setSelectedDest] = useState('');

  const handleOpenInquiry = (tourSlug?: string, destination?: string) => {
    setSelectedTour(tourSlug || '');
    setSelectedDest(destination || '');
    setInquiryOpen(true);
  };

  const handleCloseInquiry = () => {
    setInquiryOpen(false);
    setSelectedTour('');
    setSelectedDest('');
  };

  return (
    <BrowserRouter>
      {/* 4-Step Expedition Wizard mounted at root overlay */}
      <InquiryModal
        isOpen={inquiryOpen}
        onClose={handleCloseInquiry}
        preselectedTourSlug={selectedTour}
        preselectedDestination={selectedDest}
      />

      <Routes>
        {/* Guest layout portal routes */}
        <Route path="/" element={<Layout onOpenInquiry={handleOpenInquiry} />}>
          <Route index element={<Home onOpenInquiry={handleOpenInquiry} />} />
          <Route path="tours" element={<ToursCatalog />} />
          <Route path="tours/:slug" element={<TourDetail onOpenInquiry={handleOpenInquiry} />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="blog" element={<BlogCatalog />} />
          <Route path="blog/:slug" element={<BlogDetail />} />
          <Route path="contact" element={<Contact />} />
          
          {/* Admin auth routes wrapped in the guest shell layout */}
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="admin/dashboard" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
