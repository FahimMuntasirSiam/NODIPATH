import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, Compass } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: (tourSlug?: string) => void;
}

export default function Navbar({ onOpenInquiry }: NavbarProps) {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Scroll listener to toggle background blur and shadows
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'bn' : 'en';
    i18n.changeLanguage(nextLang);
  };

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/tours', label: t('nav.tours') },
    { path: '/gallery', label: t('nav.gallery') },
    { path: '/blog', label: t('nav.blog') },
    { path: '/contact', label: t('nav.contact') }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#0C1A14]/90 backdrop-blur-md border-b border-[#006A4E]/20 shadow-lg py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <Compass className="w-8 h-8 text-[#D4A017] group-hover:rotate-45 transition-transform duration-300" />
          <div className="flex flex-col">
            <span className="font-editorial text-2xl font-bold tracking-wide text-white group-hover:text-[#D4A017] transition-colors duration-200">
              NodíPath
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#9AABA3]">
              {i18n.language === 'en' ? 'নদীপথ • Bangladesh' : 'নদীপথ • বাংলাদেশ'}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide nav-link-effect transition-colors duration-200 ${
                    isActive 
                      ? 'text-[#D4A017]' 
                      : 'text-white/80 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="h-4 w-px bg-white/20"></div>

          {/* Interactive controls */}
          <div className="flex items-center gap-4">
            {/* Language toggle button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 text-xs font-semibold text-white/90 hover:text-white hover:border-[#D4A017] transition-colors duration-200 bg-white/5 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{i18n.language === 'en' ? 'বাংলা' : 'EN'}</span>
            </button>

            {/* Booking Trigger CTA */}
            <button
              onClick={() => onOpenInquiry()}
              className="px-5 py-2 rounded-full bg-[#006A4E] hover:bg-[#004D38] text-white font-medium text-sm border border-[#D4A017]/30 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer"
            >
              {t('nav.bookNow')}
            </button>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Mobile Language switch */}
          <button
            onClick={toggleLanguage}
            className="flex items-center justify-center p-2 rounded-full border border-white/20 text-white bg-white/5 cursor-pointer"
          >
            <Globe className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-[#D4A017] transition-colors cursor-pointer"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-[73px] bg-[#0C1A14] z-40 md:hidden animate-fade-in flex flex-col justify-between p-8">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-2xl font-editorial font-semibold tracking-wide ${
                    isActive 
                      ? 'text-[#D4A017]' 
                      : 'text-white/90 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex flex-col gap-4 mt-8">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenInquiry();
              }}
              className="w-full py-3.5 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white font-bold text-center border border-[#D4A017]/30 transition-colors shadow-md"
            >
              {t('nav.bookNow')}
            </button>

            <Link
              to="/admin/login"
              onClick={() => setIsOpen(false)}
              className="text-center text-xs tracking-wider text-[#9AABA3] hover:text-white uppercase py-2"
            >
              {t('nav.admin')} Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
