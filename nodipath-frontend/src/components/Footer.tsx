import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Compass, Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Please supply a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/api/newsletter', { email });
      toast.success(response.data.message || 'Successfully subscribed! Welcome.');
      setEmail('');
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Newsletter registration failed.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0C1A14] text-white border-t border-[#006A4E]/30 pt-16 pb-8 overflow-hidden dark-noise-overlay">
      {/* Noise filter background logic */}
      <div className="absolute inset-0 bg-noise-pattern opacity-[0.03] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand overview */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2 group self-start">
            <Compass className="w-8 h-8 text-[#D4A017] group-hover:rotate-45 transition-transform duration-300" />
            <span className="font-editorial text-2xl font-bold tracking-wide text-white">
              NodíPath
            </span>
          </Link>
          <p className="text-sm text-[#9AABA3] leading-relaxed">
            {t('footer.tagline')}
          </p>
          
          {/* Social icons */}
          <div className="flex items-center gap-4 mt-2">
            <a href="https://facebook.com" target="_blank" className="p-2 rounded-full bg-white/5 hover:bg-[#006A4E] hover:text-white transition-colors duration-200 cursor-pointer text-[#9AABA3]">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" className="p-2 rounded-full bg-white/5 hover:bg-[#006A4E] hover:text-white transition-colors duration-200 cursor-pointer text-[#9AABA3]">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" className="p-2 rounded-full bg-white/5 hover:bg-[#006A4E] hover:text-white transition-colors duration-200 cursor-pointer text-[#9AABA3]">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" className="p-2 rounded-full bg-white/5 hover:bg-[#006A4E] hover:text-white transition-colors duration-200 cursor-pointer text-[#9AABA3]">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <h3 className="font-editorial text-lg font-semibold tracking-wide text-[#D4A017]">
            {t('footer.colLinks')}
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-[#9AABA3]">
            <li>
              <Link to="/" className="hover:text-white transition-colors duration-200">{t('nav.home')}</Link>
            </li>
            <li>
              <Link to="/tours" className="hover:text-white transition-colors duration-200">{t('nav.tours')}</Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-white transition-colors duration-200">{t('nav.gallery')}</Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-white transition-colors duration-200">{t('nav.blog')}</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors duration-200">{t('nav.contact')}</Link>
            </li>
          </ul>
        </div>

        {/* Contact info details */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <h3 className="font-editorial text-lg font-semibold tracking-wide text-[#D4A017]">
            {t('footer.colContact')}
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-[#9AABA3]">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#006A4E] shrink-0 mt-1" />
              <span>
                Gulshan Lake Avenue, Road 44,<br />
                Gulshan-2, Dhaka 1212,<br />
                Bangladesh
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#006A4E] shrink-0" />
              <a href="https://wa.me/8801783842785" className="hover:text-white transition-colors">
                +880 1783-842785 (WhatsApp)
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#006A4E] shrink-0" />
              <a href="mailto:info@nodipath.com" className="hover:text-white transition-colors">
                explore@nodipath.com
              </a>
            </li>
          </ul>
        </div>

        {/* Interactive Newsletter Subscription */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <h3 className="font-editorial text-lg font-semibold tracking-wide text-[#D4A017]">
            Newsletter
          </h3>
          <p className="text-sm text-[#9AABA3] leading-relaxed">
            Subscribe to receive seasonal itineraries, tiger trail alerts, and photography guides.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#D4A017] transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-2 top-1.5 p-1.5 rounded-md bg-[#006A4E] hover:bg-[#004D38] text-white disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C6E65]">
        <p>© {currentYear} NodíPath Limited. {t('footer.rights')}</p>
        <div className="flex gap-6">
          <Link to="/admin/login" className="hover:text-[#D4A017] transition-colors uppercase tracking-wider font-semibold">
            Admin console
          </Link>
        </div>
      </div>
    </footer>
  );
}
