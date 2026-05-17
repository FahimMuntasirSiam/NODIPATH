import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Compass, Calendar, Users, Star, SlidersHorizontal, MapPin, Sparkles, RefreshCw } from 'lucide-react';

interface TourPackage {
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
}

export default function ToursCatalog() {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [difficulty, setDifficulty] = useState(searchParams.get('difficulty') || '');
  const [duration, setDuration] = useState(searchParams.get('duration') || '');
  const [season, setSeason] = useState(searchParams.get('season') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '150000');
  
  // Data States
  const [tours, setTours] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(true);

  // Sync state with URL params if they change (e.g. from map redirect)
  useEffect(() => {
    const destParam = searchParams.get('destination');
    if (destParam) {
      // Map redirects destination parameter. Set category based on destination region mapping
      if (destParam.includes('Sundarbans')) setCategory('Wildlife');
      else if (destParam.includes('Barisal')) setCategory('River Cruise');
      else if (destParam.includes('Cox\'s Bazar')) setCategory('Beach');
      else if (destParam.includes('Sylhet')) setCategory('Adventure');
      else if (destParam.includes('Rangamati')) setCategory('Cultural');
      else if (destParam.includes('Dhaka')) setCategory('Cultural');
    }
  }, [searchParams]);

  // Fetch filtered tours
  useEffect(() => {
    const fetchTours = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (category) queryParams.append('category', category);
        if (difficulty) queryParams.append('difficulty', difficulty);
        if (duration) queryParams.append('duration', duration);
        if (season) queryParams.append('season', season);
        if (maxPrice) queryParams.append('maxPrice', maxPrice);

        const response = await axios.get(`/api/tours?${queryParams.toString()}`);
        setTours(response.data);
      } catch (error) {
        console.error('Error fetching tours catalog:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, [category, difficulty, duration, season, maxPrice]);

  const handleResetFilters = () => {
    setCategory('');
    setDifficulty('');
    setDuration('');
    setSeason('');
    setMaxPrice('150000');
    setSearchParams({});
  };

  const categories = ['Wildlife', 'River Cruise', 'Adventure', 'Cultural', 'Beach'];
  const difficulties = ['easy', 'moderate', 'hard'];
  const seasons = ['Winter', 'Summer', 'Monsoon'];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      {/* Catalog Title */}
      <div className="space-y-2 border-b border-[#006A4E]/10 pb-6">
        <h1 className="font-editorial text-4xl font-extrabold text-[#1A2E22] flex items-center gap-3">
          <Compass className="w-9 h-9 text-[#D4A017] animate-spin-slow" />
          {i18n.language === 'en' ? 'Expedition Catalog' : 'অভিযান ক্যাটালগ'}
        </h1>
        <p className="text-sm text-[#5C6E65]">
          {t('home.popularToursSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 bg-white border border-[#006A4E]/15 rounded-2xl p-6 shadow-sm self-start space-y-6">
          <div className="flex items-center justify-between border-b border-[#F0EDE8] pb-3">
            <h3 className="font-bold text-sm text-[#1A2E22] uppercase tracking-wider flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-[#D4A017]" />
              {t('tours.filterTitle')}
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs text-[#006A4E] hover:text-[#004D38] font-bold flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider block">
              {t('tours.category')}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-xs focus:outline-none focus:border-[#006A4E]"
            >
              <option value="">{t('tours.all')}</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider block">
              {t('tours.difficulty')}
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-xs focus:outline-none focus:border-[#006A4E] capitalize"
            >
              <option value="">{t('tours.all')}</option>
              {difficulties.map((diff) => (
                <option key={diff} value={diff}>{t(`tours.${diff}`)}</option>
              ))}
            </select>
          </div>

          {/* Duration Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider block">
              {t('tours.duration')}
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-xs focus:outline-none focus:border-[#006A4E]"
            >
              <option value="">{t('tours.all')}</option>
              <option value="short">Short (1 – 3 days)</option>
              <option value="medium">Medium (4 – 7 days)</option>
              <option value="long">Long (8+ days)</option>
            </select>
          </div>

          {/* Season Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider block">
              Season
            </label>
            <select
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#D8E4DF] bg-white text-xs focus:outline-none focus:border-[#006A4E]"
            >
              <option value="">{t('tours.all')}</option>
              {seasons.map((sea) => (
                <option key={sea} value={sea}>{sea}</option>
              ))}
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-[#1A2E22] uppercase tracking-wider">
                Max Price (BDT)
              </label>
              <span className="font-mono font-bold text-[#006A4E]">
                ৳{parseInt(maxPrice).toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="10000"
              max="150000"
              step="5000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full h-1.5 bg-[#D8E4DF] rounded-lg appearance-none cursor-pointer accent-[#006A4E]"
            />
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            /* Loading Spinner */
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <RefreshCw className="w-10 h-10 text-[#006A4E] animate-spin" />
              <p className="text-xs text-[#5C6E65] font-semibold">Loading pristine itineraries...</p>
            </div>
          ) : tours.length > 0 ? (
            /* Card catalog Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tours.map((tour) => (
                <div
                  key={tour._id}
                  className="bg-white border border-[#006A4E]/10 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#006A4E]/25 transition-all duration-200"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={tour.coverImage || 'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80'}
                      alt={tour.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Category overlay Tag */}
                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/95 text-[10px] font-bold tracking-widest text-[#006A4E] uppercase shadow-sm border border-[#006A4E]/10">
                      {tour.category}
                    </span>

                    {/* Difficulty overlay Tag */}
                    <span className={`absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white border shadow-sm ${
                      tour.difficulty === 'easy' ? 'bg-[#2E7D52] border-[#2E7D52]/20' : tour.difficulty === 'moderate' ? 'bg-[#E65100] border-[#E65100]/20' : 'bg-[#C62828] border-[#C62828]/20'
                    }`}>
                      {t(`tours.${tour.difficulty}`)}
                    </span>
                  </div>

                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1 text-[11px] text-[#9AABA3] font-semibold uppercase tracking-wider">
                        <MapPin className="w-3 h-3 text-[#D4A017]" />
                        <span>{tour.destination}</span>
                        <span className="mx-1">•</span>
                        <Calendar className="w-3 h-3 text-[#006A4E]" />
                        <span>{tour.duration} {t('tours.days')}</span>
                      </div>

                      <h2 className="font-editorial text-xl font-bold text-[#1A2E22] line-clamp-1">
                        {tour.name}
                      </h2>

                      <p className="text-xs text-[#5C6E65] leading-relaxed line-clamp-2">
                        {tour.highlightText}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#F0EDE8] pt-4 mt-2">
                      <div className="flex flex-col">
                        <span className="text-[9px] uppercase tracking-wider font-bold text-[#9AABA3]">
                          {t('tourDetail.priceFrom')}
                        </span>
                        <span className="font-editorial text-lg font-black text-[#006A4E]">
                          ৳{tour.priceFrom.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-0.5 text-xs text-[#D4A017] font-bold">
                          <Star className="w-3.5 h-3.5 fill-[#D4A017]" />
                          <span>{tour.averageRating || '4.9'}</span>
                        </div>

                        <Link
                          to={`/tours/${tour.slug}`}
                          className="px-4 py-2 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
                        >
                          {t('tours.viewDetails')}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* No Results fallback state */
            <div className="py-20 text-center border-2 border-dashed border-[#006A4E]/15 rounded-2xl flex flex-col items-center gap-4 px-6">
              <Sparkles className="w-12 h-12 text-[#9AABA3] animate-pulse" />
              <p className="text-sm text-[#5C6E65] max-w-sm leading-relaxed">
                {t('tours.noTours')}
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 rounded-full bg-[#006A4E] hover:bg-[#004D38] text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
