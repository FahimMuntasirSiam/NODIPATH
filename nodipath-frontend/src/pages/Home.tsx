import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Compass, Users, Heart, Camera, Shield, TreePine, MapPin, ChevronRight, MessageSquare, Star } from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';

interface HomeProps {
  onOpenInquiry: (tourSlug?: string) => void;
}

export default function Home({ onOpenInquiry }: HomeProps) {
  const { t, i18n } = useTranslation();

  // Statistics Count-up state simulation
  const [stats, setStats] = useState({ years: 0, travelers: 0, destinations: 0, rating: 0 });

  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const stepTime = duration / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      setStats({
        years: Math.min(Math.floor((15 / steps) * step), 15),
        travelers: Math.min(Math.floor((12000 / steps) * step), 12000),
        destinations: Math.min(Math.floor((35 / steps) * step), 35),
        rating: Math.min(parseFloat(((4.9 / steps) * step).toFixed(1)), 4.9)
      });

      if (step >= steps) {
        clearInterval(interval);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  const whyChooseUs = [
    { icon: <Users className="w-6 h-6 text-[#D4A017]" />, title: t('home.whyUs1'), desc: t('home.whyUs1Desc') },
    { icon: <Shield className="w-6 h-6 text-[#D4A017]" />, title: t('home.whyUs2'), desc: t('home.whyUs2Desc') },
    { icon: <TreePine className="w-6 h-6 text-[#D4A017]" />, title: t('home.whyUs3'), desc: t('home.whyUs3Desc') },
    { icon: <Compass className="w-6 h-6 text-[#D4A017]" />, title: t('home.whyUs4'), desc: t('home.whyUs4Desc') },
    { icon: <Camera className="w-6 h-6 text-[#D4A017]" />, title: t('home.whyUs5'), desc: t('home.whyUs5Desc') },
    { icon: <Heart className="w-6 h-6 text-[#D4A017]" />, title: t('home.whyUs6'), desc: t('home.whyUs6Desc') }
  ];

  const testimonials = [
    {
      name: 'James Harrison',
      country: 'UK 🇬🇧',
      text: 'Navigating the Sundarbans canals with NodíPath was a life-altering experience. The expert naturalist spotted tiger pugmarks within hours of sailing!',
      rating: 5,
      tour: 'Sundarbans Safari'
    },
    {
      name: 'Lena Neumann',
      country: 'Germany 🇩🇪',
      text: 'Sreemangal in the rains is a dream of absolute emerald greens. First-class service, luxury lodges, and brilliant safety standards.',
      rating: 5,
      tour: 'Monsoon Tea Trail'
    },
    {
      name: 'Sarah Jenkins',
      country: 'Australia 🇦🇺',
      text: 'Cox\'s Bazar catamaran sailing was premium! The marine drive is gorgeous and local surf lessons were led by champions. Excellent organization.',
      rating: 5,
      tour: 'Coastal Surf Retreat'
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-[#0C1A14] text-white">
        {/* Parallax Hero Image Cover */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=1920&auto=format&fit=crop"
            alt="Bangladesh Landscape"
            className="w-full h-full object-cover opacity-35 scale-105 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C1A14] via-[#0C1A14]/40 to-transparent"></div>
        </div>

        {/* Hero content container */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold tracking-widest text-[#D4A017] uppercase">
              {t('hero.badgeRivers')}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold tracking-widest text-white uppercase">
              {t('hero.badgeBeach')}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold tracking-widest text-white uppercase">
              {t('hero.badgeMangrove')}
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
            {i18n.language === 'en' 
              ? 'Pristine Waterways & Deep Heritage Paths' 
              : 'আদিম জলপথ এবং গভীর ঐতিহ্যের সন্ধান'}
          </h1>
          <p className="text-sm sm:text-lg text-[#9AABA3] max-w-2xl mx-auto font-medium">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/tours"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#006A4E] hover:bg-[#004D38] text-white font-bold text-sm border border-[#D4A017]/30 shadow-lg hover:scale-105 transition-all cursor-pointer"
            >
              {t('hero.exploreTours')}
            </Link>
            <button
              onClick={() => onOpenInquiry()}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-sm transition-all cursor-pointer"
            >
              {t('nav.bookNow')}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Count-up Stats Section */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 text-center shadow-sm">
          <span className="font-editorial text-4xl sm:text-5xl font-extrabold text-[#006A4E]">
            {stats.years}+
          </span>
          <p className="text-xs font-bold text-[#5C6E65] uppercase tracking-wider mt-2">
            {t('stats.experience')}
          </p>
        </div>
        <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 text-center shadow-sm">
          <span className="font-editorial text-4xl sm:text-5xl font-extrabold text-[#006A4E]">
            {stats.travelers.toLocaleString()}+
          </span>
          <p className="text-xs font-bold text-[#5C6E65] uppercase tracking-wider mt-2">
            {t('stats.travelers')}
          </p>
        </div>
        <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 text-center shadow-sm">
          <span className="font-editorial text-4xl sm:text-5xl font-extrabold text-[#006A4E]">
            {stats.destinations}+
          </span>
          <p className="text-xs font-bold text-[#5C6E65] uppercase tracking-wider mt-2">
            {t('stats.destinations')}
          </p>
        </div>
        <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 text-center shadow-sm flex flex-col items-center justify-center">
          <div className="flex items-center gap-1">
            <span className="font-editorial text-4xl sm:text-5xl font-extrabold text-[#D4A017]">
              {stats.rating}
            </span>
            <Star className="w-6 h-6 fill-[#D4A017] text-[#D4A017]" />
          </div>
          <p className="text-xs font-bold text-[#5C6E65] uppercase tracking-wider mt-2">
            {t('stats.rating')}
          </p>
        </div>
      </section>

      {/* 3. Interactive SVG Map Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="font-editorial text-3xl sm:text-4xl font-extrabold text-[#1A2E22]">
            {t('home.destinationTitle')}
          </h2>
          <p className="text-sm text-[#5C6E65]">
            {t('home.destinationSubtitle')}
          </p>
        </div>

        {/* SVG Interactive Map */}
        <InteractiveMap />
      </section>

      {/* 4. Why Choose NodíPath Section */}
      <section className="bg-[#0C1A14] text-white py-20 dark-noise-overlay relative">
        <div className="max-w-7xl mx-auto px-6 space-y-12 relative z-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="font-editorial text-3xl sm:text-4xl font-extrabold text-white">
              {t('home.whyUsTitle')}
            </h2>
            <p className="text-sm text-[#9AABA3]">
              {t('home.whyUsSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3 hover:border-[#D4A017]/50 hover:bg-white/10 transition-all duration-200"
              >
                <div className="p-3 rounded-xl bg-white/5 self-start w-fit border border-white/5">
                  {item.icon}
                </div>
                <h3 className="font-editorial text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9AABA3] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Travelers' Diaries Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="font-editorial text-3xl sm:text-4xl font-extrabold text-[#1A2E22]">
            {t('home.testimonialsTitle')}
          </h2>
          <p className="text-sm text-[#5C6E65]">
            {t('home.testimonialsSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 space-y-4 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex gap-1 text-[#D4A017]">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4A017] text-[#D4A017]" />
                  ))}
                </div>
                <p className="text-sm text-[#5C6E65] italic leading-relaxed">
                  "{item.text}"
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#F0EDE8] pt-4 mt-2">
                <div>
                  <h4 className="font-bold text-sm text-[#1A2E22]">{item.name}</h4>
                  <span className="text-[10px] text-[#9AABA3] uppercase tracking-wider">{item.country}</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#E6F4F0] border border-[#006A4E]/15 text-[10px] font-bold text-[#006A4E] uppercase tracking-wider">
                  {item.tour}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
