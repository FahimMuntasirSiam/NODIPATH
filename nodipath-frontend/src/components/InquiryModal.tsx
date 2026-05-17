import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { X, Calendar, Users, FileText, Phone, Mail, Award, CheckCircle, ArrowRight, ArrowLeft, Compass } from 'lucide-react';


interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedTourSlug?: string;
  preselectedDestination?: string;
}

export default function InquiryModal({ isOpen, onClose, preselectedTourSlug, preselectedDestination }: InquiryModalProps) {
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<{ referenceId: string } | null>(null);

  // Form Fields State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destinationInterest: '',
    tourSlug: '',
    startDate: '',
    endDate: '',
    groupSize: '2',
    specialRequests: ''
  });

  // Reset or pre-populate when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSuccessData(null);
      setFormData(prev => ({
        ...prev,
        destinationInterest: preselectedDestination || 'The Sundarbans',
        tourSlug: preselectedTourSlug || '',
        startDate: '',
        endDate: '',
        specialRequests: ''
      }));
    }
  }, [isOpen, preselectedDestination, preselectedTourSlug]);

  if (!isOpen) return null;

  const destinationsList = [
    'The Sundarbans',
    'Cox\'s Bazar',
    'Sylhet & Sreemangal',
    'Rangamati Hill Tracts',
    'Barisal River Delta',
    'Dhaka Heritage'
  ];

  const handleNext = () => {
    if (step === 1) {
      if (!formData.destinationInterest) {
        toast.error('Please select a destination.');
        return;
      }
      if (!formData.startDate || !formData.endDate) {
        toast.error('Please specify your trip start and end dates.');
        return;
      }
      if (new Date(formData.startDate) > new Date(formData.endDate)) {
        toast.error('End date must be after the start date.');
        return;
      }
    }
    if (step === 2) {
      const size = parseInt(formData.groupSize);
      if (isNaN(size) || size < 1) {
        toast.error('Group size must be at least 1 explorer.');
        return;
      }
    }
    if (step === 3) {
      if (!formData.name) {
        toast.error('Please enter your full name.');
        return;
      }
      if (!formData.email || !formData.email.includes('@')) {
        toast.error('Please supply a valid email address.');
        return;
      }
      if (!formData.phone) {
        toast.error('Please enter your active phone number.');
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        destinationInterest: formData.destinationInterest,
        tourSlug: formData.tourSlug || undefined,
        tripDates: {
          from: formData.startDate,
          to: formData.endDate
        },
        groupSize: parseInt(formData.groupSize),
        specialRequests: formData.specialRequests
      };

      const response = await axios.post('/api/inquiries', payload);
      if (response.data.success) {
        setSuccessData({ referenceId: response.data.referenceId });
        toast.success('Expedition inquiry registered successfully!');
      } else {
        toast.error('Submission failed. Please verify details.');
      }
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Server inquiry registration failed.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  // Trigger WhatsApp routing link with prefilled reference
  const handleWhatsAppRedirect = () => {
    if (!successData) return;
    const text = encodeURIComponent(
      `Hello NodíPath! I just submitted an expedition booking inquiry.\nMy Reference ID is: ${successData.referenceId}\nName: ${formData.name}\nI would like to verify and finalize my booking.`
    );
    window.open(`https://wa.me/8801783842785?text=${text}`, '_blank');
  };

  // Framer Motion Animation Configs
  const slideVariants = {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.2 } }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 bg-[#0C1A14]/85 backdrop-blur-sm cursor-pointer"
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#006A4E]/20 overflow-hidden z-10 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#0C1A14] text-white px-6 py-5 flex items-center justify-between border-b border-[#006A4E]/30">
          <div className="flex items-center gap-2.5">
            <Compass className="w-6 h-6 text-[#D4A017] animate-spin-slow" />
            <div>
              <h2 className="font-editorial text-xl font-bold tracking-wide">
                {t('inquiry.formTitle')}
              </h2>
              <p className="text-xs text-[#9AABA3]">
                {successData ? 'Expedition Confirmed' : `Step ${step} of 4 • ${step === 1 ? 'Route Setup' : step === 2 ? 'Details' : step === 3 ? 'Identity' : 'Overview'}`}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="flex-grow p-6 overflow-y-auto bg-[#F7F3EE]/50">
          {successData ? (
            /* SUCCESS VIEW */
            <div className="text-center py-8 px-4 flex flex-col items-center gap-5">
              <CheckCircle className="w-16 h-16 text-[#006A4E] animate-bounce" />
              <h3 className="font-editorial text-2xl font-bold text-[#1A2E22]">
                {t('inquiry.successTitle')}
              </h3>
              <p className="text-sm text-[#5C6E65] max-w-md leading-relaxed">
                {t('inquiry.successDesc')}
              </p>

              {/* Reference ID Banner */}
              <div className="px-6 py-4 rounded-xl bg-white border border-[#006A4E]/20 shadow-sm flex flex-col items-center gap-1 my-2">
                <span className="text-xs text-[#9AABA3] uppercase tracking-widest font-semibold">
                  {t('inquiry.refCode')}
                </span>
                <span className="font-mono text-2xl font-bold tracking-wider text-[#006A4E]">
                  {successData.referenceId}
                </span>
              </div>

              {/* Action Hotline CTAs */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md mt-4">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="w-full py-3.5 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white font-bold text-sm shadow-md hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Fast Track via WhatsApp
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-3.5 rounded-xl border border-[#006A4E]/30 hover:border-[#006A4E] text-[#1A2E22] font-semibold text-sm transition-colors cursor-pointer bg-white"
                >
                  {t('inquiry.close')}
                </button>
              </div>
            </div>
          ) : (
            /* WIZARD FORM STEPS */
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#006A4E] mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>{t('inquiry.step1')}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider">
                        {t('inquiry.destination')}
                      </label>
                      <select
                        value={formData.destinationInterest}
                        onChange={(e) => setFormData({ ...formData, destinationInterest: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#D8E4DF] bg-white text-sm focus:outline-none focus:border-[#006A4E] transition-all"
                      >
                        {destinationsList.map((dest) => (
                          <option key={dest} value={dest}>{dest}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider">
                          {t('inquiry.startDate')}
                        </label>
                        <input
                          type="date"
                          required
                          value={formData.startDate}
                          onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-sm focus:outline-none focus:border-[#006A4E]"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider">
                          {t('inquiry.endDate')}
                        </label>
                        <input
                          type="date"
                          required
                          value={formData.endDate}
                          onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-sm focus:outline-none focus:border-[#006A4E]"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#006A4E] mb-2">
                      <Users className="w-4 h-4" />
                      <span>{t('inquiry.step2')}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider">
                        {t('inquiry.groupSize')}
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="100"
                        required
                        value={formData.groupSize}
                        onChange={(e) => setFormData({ ...formData, groupSize: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-sm focus:outline-none focus:border-[#006A4E]"
                      />
                      <span className="text-[11px] text-[#5C6E65] italic">
                        {t('tourDetail.groupDiscount')}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1 pt-2">
                      <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider">
                        {t('inquiry.specialRequests')}
                      </label>
                      <textarea
                        rows={3}
                        value={formData.specialRequests}
                        onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                        placeholder="e.g. DSLR camera tripods, strict vegetarian food, birdwatching focus, luxury cabin requests..."
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-sm focus:outline-none focus:border-[#006A4E] resize-none"
                      />
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#006A4E] mb-2">
                      <FileText className="w-4 h-4" />
                      <span>{t('inquiry.step3')}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider">
                        {t('inquiry.fullName')}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Jenkins"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-sm focus:outline-none focus:border-[#006A4E]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider">
                          {t('inquiry.email')}
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="sarah@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-sm focus:outline-none focus:border-[#006A4E]"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider">
                          {t('inquiry.phone')}
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +4917633221"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-sm focus:outline-none focus:border-[#006A4E]"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step4"
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#006A4E] mb-2">
                      <Award className="w-4 h-4" />
                      <span>{t('inquiry.step4')}</span>
                    </div>

                    <div className="rounded-xl border border-[#006A4E]/20 bg-white p-4 space-y-3.5 shadow-sm text-sm">
                      <div className="flex justify-between border-b border-[#F0EDE8] pb-2">
                        <span className="font-semibold text-[#5C6E65]">Destination:</span>
                        <span className="font-bold text-[#1A2E22]">{formData.destinationInterest}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#F0EDE8] pb-2">
                        <span className="font-semibold text-[#5C6E65]">Expedition Dates:</span>
                        <span className="font-bold text-[#1A2E22]">{formData.startDate} to {formData.endDate}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#F0EDE8] pb-2">
                        <span className="font-semibold text-[#5C6E65]">Group size:</span>
                        <span className="font-bold text-[#1A2E22]">{formData.groupSize} Explorer(s)</span>
                      </div>
                      <div className="flex justify-between border-b border-[#F0EDE8] pb-2">
                        <span className="font-semibold text-[#5C6E65]">Liaison Representative:</span>
                        <span className="font-bold text-[#006A4E]">{formData.name}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold text-[#5C6E65]">Special Notes:</span>
                        <span className="text-[#1A2E22] italic bg-[#F7F3EE] p-2 rounded-lg text-xs leading-relaxed">
                          {formData.specialRequests || 'None provided'}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-[#E6F4F0] border border-[#006A4E]/20 rounded-lg text-xs text-[#006A4E] leading-relaxed">
                      💡 <strong>Booking Payment Information:</strong> Payment accounts and final prices (with group discounts applied) are dynamically supplied in BDT via email/WhatsApp after local validation.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-[#006A4E]/10">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-4 py-2.5 rounded-xl border border-[#006A4E]/20 hover:border-[#006A4E] text-[#1A2E22] font-semibold text-sm flex items-center gap-1.5 transition-colors cursor-pointer bg-white"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    {t('inquiry.back')}
                  </button>
                ) : (
                  <div></div>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2.5 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white font-bold text-sm flex items-center gap-1.5 shadow-md transition-colors cursor-pointer ml-auto"
                  >
                    {t('inquiry.next')}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3 rounded-xl bg-[#D4A017] hover:bg-[#B38610] text-[#1A2E22] font-extrabold text-sm flex items-center gap-1.5 shadow-md hover:scale-[1.02] disabled:opacity-50 transition-all cursor-pointer ml-auto"
                  >
                    {loading ? 'Submitting...' : t('inquiry.submit')}
                    <CheckCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
