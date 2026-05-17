import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Calendar, Users, Star, Compass, Check, X as XIcon, MessageSquare, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: string[];
  accommodation: string;
}

interface Review {
  name: string;
  country: string;
  rating: number;
  text: string;
  date: string;
}

interface TourDetailData {
  _id: string;
  name: string;
  slug: string;
  destination: string;
  category: string;
  duration: number;
  difficulty: 'easy' | 'moderate' | 'hard';
  priceFrom: number;
  bestSeasons: string[];
  coverImage: string;
  averageRating: number;
  reviewCount: number;
  highlightText: string;
  fullDescription: string;
  included: string[];
  excluded: string[];
  itinerary: ItineraryDay[];
  reviews: Review[];
}

interface TourDetailProps {
  onOpenInquiry: (tourSlug?: string, destination?: string) => void;
}

export default function TourDetail({ onOpenInquiry }: TourDetailProps) {
  const { t, i18n } = useTranslation();
  const { slug } = useParams<{ slug: string }>();

  // Fetch and state managers
  const [tour, setTour] = useState<TourDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'itinerary' | 'included' | 'reviews'>('overview');
  
  // Accordion active day itinerary state
  const [activeDay, setActiveDay] = useState<number>(1);

  // Review Form state
  const [reviewForm, setReviewForm] = useState({ name: '', country: '', rating: 5, text: '' });
  const [reviewSubmitLoading, setReviewSubmitLoading] = useState(false);

  useEffect(() => {
    const fetchTourDetails = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`/api/tours/${slug}`);
        setTour(response.data);
      } catch (error) {
        console.error('Error fetching tour package details:', error);
        toast.error('Tour package details could not be found.');
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchTourDetails();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <Compass className="w-12 h-12 text-[#006A4E] animate-spin" />
        <p className="text-xs text-[#5C6E65] font-semibold">Preparing expedition dossier...</p>
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="max-w-md mx-auto py-24 text-center space-y-4">
        <HelpCircle className="w-12 h-12 text-[#9AABA3] mx-auto" />
        <h2 className="font-editorial text-2xl font-bold text-[#1A2E22]">Tour Package Not Found</h2>
        <Link to="/tours" className="px-6 py-2.5 rounded-full bg-[#006A4E] text-white text-sm font-bold block">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.text) {
      toast.error('Name and review description are required.');
      return;
    }

    setReviewSubmitLoading(true);
    try {
      const response = await axios.post(`/api/tours/${tour.slug}/reviews`, reviewForm);
      setTour(prev => prev ? { ...prev, reviews: response.data.reviews, averageRating: response.data.averageRating } : null);
      toast.success(response.data.message || 'Review submitted successfully!');
      setReviewForm({ name: '', country: '', rating: 5, text: '' });
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to submit review.';
      toast.error(msg);
    } finally {
      setReviewSubmitLoading(false);
    }
  };

  const tabs = [
    { id: 'overview', label: t('tourDetail.overview') },
    { id: 'itinerary', label: t('tourDetail.itinerary') },
    { id: 'included', label: t('tourDetail.included') },
    { id: 'reviews', label: `${t('tourDetail.reviews')} (${tour.reviews?.length || 0})` }
  ];

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent(
      `Hello NodíPath! I am interested in booking the "${tour.name}" package.\nPlease assist me with availability, travel dates, and payment options.`
    );
    window.open(`https://wa.me/8801783842785?text=${text}`, '_blank');
  };

  return (
    <div className="pb-20 space-y-12">
      {/* 1. Tall Cover Image Banner */}
      <section className="relative h-[45vh] bg-[#0C1A14] overflow-hidden">
        <img
          src={tour.coverImage || 'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80'}
          alt={tour.name}
          className="w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F3EE] via-black/10 to-transparent"></div>
        
        {/* Title overlay */}
        <div className="absolute bottom-6 left-6 right-6 max-w-7xl mx-auto z-10 space-y-2 text-[#1A2E22]">
          <span className="px-3 py-1 rounded-full bg-[#006A4E] text-[10px] font-bold text-white uppercase tracking-widest self-start">
            {tour.category}
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-black tracking-tight leading-tight filter drop-shadow-sm text-white">
            {tour.name}
          </h1>
        </div>
      </section>

      {/* 2. Core Grid Content */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Side: Information & Tabs */}
        <div className="lg:col-span-2 space-y-8">
          {/* Stats Bar */}
          <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-5 shadow-sm grid grid-cols-3 gap-4 text-center">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#9AABA3] tracking-wider block">Duration</span>
              <span className="font-editorial text-lg sm:text-xl font-bold text-[#006A4E]">{tour.duration} Days</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#9AABA3] tracking-wider block">Difficulty</span>
              <span className="font-editorial text-lg sm:text-xl font-bold text-[#006A4E] capitalize">{t(`tours.${tour.difficulty}`)}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#9AABA3] tracking-wider block">Reviews</span>
              <span className="font-editorial text-lg sm:text-xl font-bold text-[#D4A017] flex items-center justify-center gap-0.5">
                <Star className="w-4 h-4 fill-[#D4A017] shrink-0" />
                {tour.averageRating || '4.9'}
              </span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-[#D8E4DF] gap-4 sm:gap-8 overflow-x-auto pb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 text-sm font-semibold tracking-wide border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#006A4E] text-[#006A4E] scale-105'
                    : 'border-transparent text-[#5C6E65] hover:text-[#1A2E22]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Contents Panel */}
          <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 shadow-sm min-h-[300px]">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-editorial text-xl font-bold text-[#1A2E22] mb-3">Expedition Overview</h3>
                  <p className="text-sm text-[#5C6E65] leading-relaxed whitespace-pre-line">
                    {tour.fullDescription}
                  </p>
                </div>

                <div className="border-t border-[#F0EDE8] pt-6 space-y-3">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-[#1A2E22]">Expedition Highlights</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#5C6E65]">
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#006A4E]" />
                      <span>Professional delta guides</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#006A4E]" />
                      <span>Tracked safe river cruises</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#006A4E]" />
                      <span>Airport pick-up/drop-off</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#006A4E]" />
                      <span>First-class premium accommodation</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'itinerary' && (
              <div className="space-y-4">
                {tour.itinerary?.map((day) => {
                  const isOpen = activeDay === day.day;
                  return (
                    <div
                      key={day.day}
                      className="border border-[#D8E4DF] rounded-xl overflow-hidden shadow-sm bg-[#F7F3EE]/30"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveDay(isOpen ? 0 : day.day)}
                        className="w-full px-5 py-4 text-left font-bold text-sm sm:text-base text-[#1A2E22] hover:bg-[#E6F4F0]/50 transition-colors flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-[#006A4E] text-white text-xs font-black">
                            {t('tourDetail.day')} {day.day}
                          </span>
                          <span className="line-clamp-1">{day.title}</span>
                        </span>
                        <span className="text-xl font-mono text-[#006A4E]">{isOpen ? '−' : '+'}</span>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-2 border-t border-[#D8E4DF]/50 bg-white text-sm text-[#5C6E65] space-y-4 animate-fade-in leading-relaxed">
                          <p>{day.description}</p>
                          
                          <div className="grid grid-cols-2 gap-4 text-xs font-semibold uppercase tracking-wider pt-2 border-t border-[#F0EDE8]">
                            <div>
                              <span className="text-[10px] text-[#9AABA3] block">{t('tourDetail.meals')}</span>
                              <span className="text-[#1A2E22] font-bold">
                                {Array.isArray(day.meals)
                                  ? day.meals.join(', ')
                                  : typeof day.meals === 'string'
                                  ? day.meals
                                  : 'Breakfast, Lunch, Dinner'}
                              </span>
                            </div>
                            <div>
                              <span className="text-[10px] text-[#9AABA3] block">{t('tourDetail.accommodation')}</span>
                              <span className="text-[#006A4E] font-bold">
                                {day.accommodation || 'Premium Wilderness Lodge'}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'included' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
                {/* Inclusions */}
                <div className="space-y-4">
                  <h3 className="font-editorial text-lg font-bold text-[#006A4E] border-b border-[#006A4E]/10 pb-2">
                    {t('tourDetail.whatsIncluded')}
                  </h3>
                  <ul className="space-y-2.5">
                    {tour.included?.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#5C6E65]">
                        <Check className="w-4 h-4 text-[#006A4E] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exclusions */}
                <div className="space-y-4">
                  <h3 className="font-editorial text-lg font-bold text-[#F42A41] border-b border-[#F42A41]/10 pb-2">
                    {t('tourDetail.whatsNotIncluded')}
                  </h3>
                  <ul className="space-y-2.5">
                    {tour.excluded?.map((exc, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#5C6E65]">
                        <XIcon className="w-4 h-4 text-[#F42A41] shrink-0 mt-0.5" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-8">
                {/* Review Feed */}
                <div className="space-y-5">
                  <h3 className="font-editorial text-lg font-bold text-[#1A2E22]">Expedition Diaries</h3>
                  
                  {tour.reviews && tour.reviews.length > 0 ? (
                    <div className="space-y-4">
                      {tour.reviews.map((rev, index) => (
                        <div key={index} className="border-b border-[#F0EDE8] pb-4 space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <div>
                              <span className="font-bold text-[#1A2E22]">{rev.name}</span>
                              <span className="text-[#9AABA3] ml-2">({rev.country || 'Explorer'})</span>
                            </div>
                            <div className="flex gap-0.5 text-[#D4A017]">
                              {Array.from({ length: rev.rating }).map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-[#D4A017] text-[#D4A017]" />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-[#5C6E65] italic leading-relaxed">
                            "{rev.text}"
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#9AABA3] italic">No reviews submitted yet for this package. Be the first explorer to write one!</p>
                  )}
                </div>

                {/* Submit review Form */}
                <form onSubmit={handleReviewSubmit} className="space-y-4 pt-6 border-t border-[#F0EDE8]">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-[#1A2E22] flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-[#D4A017]" />
                    Write a Review
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-[#5C6E65] uppercase tracking-wider">Full Name</label>
                      <input
                        type="text"
                        required
                        value={reviewForm.name}
                        onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                        placeholder="Sarah Jenkins"
                        className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E]"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-[#5C6E65] uppercase tracking-wider">Country Flag/Code</label>
                      <input
                        type="text"
                        value={reviewForm.country}
                        onChange={(e) => setReviewForm({ ...reviewForm, country: e.target.value })}
                        placeholder="e.g. Australia 🇦🇺"
                        className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-[#5C6E65] uppercase tracking-wider">Rating Score</label>
                      <select
                        value={reviewForm.rating}
                        onChange={(e) => setReviewForm({ ...reviewForm, rating: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E]"
                      >
                        <option value="5">5 Stars — Excellent Expedition</option>
                        <option value="4">4 Stars — Very Good</option>
                        <option value="3">3 Stars — Good</option>
                        <option value="2">2 Stars — Average</option>
                        <option value="1">1 Star — Poor</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-[#5C6E65] uppercase tracking-wider">Review Description</label>
                    <textarea
                      rows={3}
                      required
                      value={reviewForm.text}
                      onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })}
                      placeholder="Share your delta journey experiences, food, transport standards..."
                      className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={reviewSubmitLoading}
                    className="px-5 py-2.5 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
                  >
                    {reviewSubmitLoading ? 'Posting...' : 'Post Review'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Sticky Booking Action Card Widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white border border-[#006A4E]/15 rounded-2xl p-6 shadow-sm space-y-6">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#9AABA3] tracking-widest block">
                Expedition pricing
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="font-editorial text-3xl font-black text-[#006A4E]">
                  ৳{tour.priceFrom?.toLocaleString()}
                </span>
                <span className="text-xs text-[#5C6E65]">/{t('tours.person')}</span>
              </div>
              <span className="text-[10px] text-[#9AABA3] uppercase tracking-wider block mt-1">
                Base price in BDT
              </span>
            </div>

            <div className="h-px bg-[#F0EDE8]"></div>

            <div className="space-y-3">
              <button
                onClick={() => onOpenInquiry(tour.slug, tour.destination)}
                className="w-full py-3.5 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white font-extrabold text-sm border border-[#D4A017]/30 shadow-md hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{t('tourDetail.sendInquiry')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleWhatsAppChat}
                className="w-full py-3.5 rounded-xl border border-[#006A4E]/30 hover:border-[#006A4E] text-[#1A2E22] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer bg-white"
              >
                <Compass className="w-4 h-4 text-[#D4A017]" />
                {t('tourDetail.whatsappUs')}
              </button>
            </div>

            <div className="p-3.5 bg-[#E6F4F0] border border-[#006A4E]/20 rounded-xl space-y-2 text-xs text-[#006A4E]">
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] shrink-0 mt-1.5"></span>
                <p><strong>Group discount:</strong> {t('tourDetail.groupDiscount')}</p>
              </div>
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] shrink-0 mt-1.5"></span>
                <p><strong>Automatic Confirmation:</strong> Liaison reps reply via WhatsApp in 4 hours.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
