import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Compass, MapPin, Phone, Mail, Clock, ShieldAlert, CheckCircle, Send, Users } from 'lucide-react';

export default function Contact() {
  const { t, i18n } = useTranslation();
  
  // Corporate Form Fields State
  const [corpForm, setCorpForm] = useState({
    companyName: '',
    name: '',
    email: '',
    phone: '',
    groupSize: '15',
    requirements: ''
  });
  const [loading, setLoading] = useState(false);

  const handleCorpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!corpForm.companyName || !corpForm.name || !corpForm.email || !corpForm.phone) {
      toast.error('Please enter all coordinates to request a custom charter quote.');
      return;
    }

    setLoading(true);
    try {
      // Map Corporate Charter request to standard inquiry submission
      const payload = {
        name: corpForm.name,
        email: corpForm.email,
        phone: corpForm.phone,
        destinationInterest: 'Corporate Custom Charter',
        tripDates: {
          from: new Date().toISOString().slice(0, 10),
          to: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10) // 5 days from now default
        },
        groupSize: parseInt(corpForm.groupSize) || 15,
        specialRequests: `Company: ${corpForm.companyName}\nCharter Requirements: ${corpForm.requirements}`
      };

      const response = await axios.post('/api/inquiries', payload);
      if (response.data.success) {
        toast.success(`Custom charter dossier submitted! Reference: ${response.data.referenceId}`);
        setCorpForm({ companyName: '', name: '', email: '', phone: '', groupSize: '15', requirements: '' });
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to submit corporate charter request.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Title */}
      <div className="space-y-2 border-b border-[#006A4E]/10 pb-6">
        <h1 className="font-editorial text-4xl font-extrabold text-[#1A2E22] flex items-center gap-3">
          <Compass className="w-9 h-9 text-[#D4A017] animate-spin-slow" />
          {t('contact.title')}
        </h1>
        <p className="text-sm text-[#5C6E65]">
          {t('contact.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Physical Coordinates & Support Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 shadow-sm space-y-6">
            <h3 className="font-editorial text-xl font-bold text-[#1A2E22] border-b border-[#F0EDE8] pb-3">
              {t('footer.colContact')}
            </h3>

            <div className="space-y-4 text-sm text-[#5C6E65]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#006A4E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#1A2E22]">{t('contact.office')}</h4>
                  <p className="mt-1 leading-relaxed">
                    Gulshan Lake Avenue, Road 44,<br />
                    Gulshan-2, Dhaka 1212,<br />
                    Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#006A4E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#1A2E22]">WhatsApp Hotline</h4>
                  <a href="https://wa.me/8801783842785" target="_blank" className="text-[#006A4E] font-bold block mt-1 hover:text-[#004D38]">
                    +880 1783-842785
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#006A4E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#1A2E22]">Support Email</h4>
                  <a href="mailto:info@nodipath.com" className="text-[#006A4E] font-bold block mt-1 hover:text-[#004D38]">
                    explore@nodipath.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#006A4E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#1A2E22]">{t('contact.hours')}</h4>
                  <p className="mt-1">
                    Sunday – Thursday: 09:00 – 18:00<br />
                    Friday – Saturday: 10:00 – 16:00
                  </p>
                </div>
              </div>
            </div>

            <div className="p-3 bg-[#E6F4F0] border border-[#006A4E]/20 rounded-xl text-center text-xs text-[#006A4E] font-semibold">
              ✨ {t('contact.promise')}
            </div>
          </div>
        </div>

        {/* Corporate Custom Charter Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-[#006A4E]/15 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
            <div className="space-y-2">
              <span className="px-2.5 py-1 rounded-full bg-[#E6F4F0] text-[10px] font-bold text-[#006A4E] uppercase tracking-widest">
                Tailored Expeditions
              </span>
              <h2 className="font-editorial text-2xl md:text-3xl font-extrabold text-[#1A2E22]">
                {t('contact.corporateTitle')}
              </h2>
              <p className="text-xs sm:text-sm text-[#5C6E65] leading-relaxed">
                {t('contact.corporateDesc')}
              </p>
            </div>

            <form onSubmit={handleCorpSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22] uppercase tracking-wider">Company / Entity Name</label>
                  <input
                    type="text"
                    required
                    value={corpForm.companyName}
                    onChange={(e) => setCorpForm({ ...corpForm, companyName: e.target.value })}
                    placeholder="e.g. Delta Softworks"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22] uppercase tracking-wider">Representative Name</label>
                  <input
                    type="text"
                    required
                    value={corpForm.name}
                    onChange={(e) => setCorpForm({ ...corpForm, name: e.target.value })}
                    placeholder="Sarah Jenkins"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22] uppercase tracking-wider">Liaison Email Address</label>
                  <input
                    type="email"
                    required
                    value={corpForm.email}
                    onChange={(e) => setCorpForm({ ...corpForm, email: e.target.value })}
                    placeholder="sarah@company.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22] uppercase tracking-wider">Phone / WhatsApp Number</label>
                  <input
                    type="tel"
                    required
                    value={corpForm.phone}
                    onChange={(e) => setCorpForm({ ...corpForm, phone: e.target.value })}
                    placeholder="e.g. +880 1812345678"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-[#1A2E22] uppercase tracking-wider flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#006A4E]" />
                  Expected Number of Travelers
                </label>
                <input
                  type="number"
                  min="6"
                  max="1000"
                  required
                  value={corpForm.groupSize}
                  onChange={(e) => setCorpForm({ ...corpForm, groupSize: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-[#1A2E22] uppercase tracking-wider">Custom Charter Requirements</label>
                <textarea
                  rows={4}
                  required
                  value={corpForm.requirements}
                  onChange={(e) => setCorpForm({ ...corpForm, requirements: e.target.value })}
                  placeholder="Outline your target dates, flight pickup requirements, luxury river vessel charters, or translation assistance priorities..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white font-extrabold text-xs shadow-md hover:scale-[1.02] disabled:opacity-50 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {loading ? 'Requesting Quote...' : t('contact.corporateCTA')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
