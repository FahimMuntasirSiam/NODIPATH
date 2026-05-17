import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Compass, ArrowRight, Info } from 'lucide-react';

interface DestinationPin {
  slug: string;
  nameKey: string;
  x: number; // SVG X coordinate
  y: number; // SVG Y coordinate
  distance: string;
  bestSeason: string;
  highlights: string[];
}

export default function InteractiveMap() {
  const { t, i18n } = useTranslation();
  const [activePin, setActivePin] = useState<DestinationPin | null>(null);

  const pins: DestinationPin[] = [
    {
      slug: 'dhaka',
      nameKey: 'Dhaka Heritage',
      x: 250,
      y: 270,
      distance: '0 km',
      bestSeason: 'Oct – Mar',
      highlights: ['Mughal Lalbagh Fort', 'Ahsan Manzil Palace', 'Sadarghat Port']
    },
    {
      slug: 'sundarbans',
      nameKey: 'The Sundarbans',
      x: 170,
      y: 430,
      distance: '280 km',
      bestSeason: 'Nov – Feb',
      highlights: ['Royal Bengal Tiger', 'Jungle Canal Rowing', 'Wildlife Watchtowers']
    },
    {
      slug: 'coxs-bazar',
      nameKey: 'Cox\'s Bazar',
      x: 370,
      y: 480,
      distance: '390 km',
      bestSeason: 'Oct – Mar',
      highlights: ['120km Sandy Beach', 'Marine Drive Highway', 'Catamaran sunset']
    },
    {
      slug: 'sylhet',
      nameKey: 'Sylhet & Sreemangal',
      x: 360,
      y: 190,
      distance: '240 km',
      bestSeason: 'Jul – Sep & Winter',
      highlights: ['Emerald Tea Gardens', 'Ratargul Swamp Forest', 'Lalakhal River']
    },
    {
      slug: 'rangamati',
      nameKey: 'Rangamati Hill Tracts',
      x: 360,
      y: 370,
      distance: '340 km',
      bestSeason: 'Oct – Feb',
      highlights: ['Scenic Kaptai Lake', 'Indigenous Weaving', 'Highland Hikes']
    },
    {
      slug: 'barisal',
      nameKey: 'Barisal River Delta',
      x: 230,
      y: 400,
      distance: '180 km',
      bestSeason: 'Monsoon (Jul – Sep)',
      highlights: ['Floating Guava Market', 'Delta Palm Backwaters', 'Rocket Steamer']
    }
  ];

  const getLocalizedName = (slug: string) => {
    switch (slug) {
      case 'dhaka': return i18n.language === 'en' ? 'Dhaka Capital' : 'ঢাকা রাজধানী';
      case 'sundarbans': return i18n.language === 'en' ? 'The Sundarbans' : 'সুন্দরবন ম্যানগ্রোভ';
      case 'coxs-bazar': return i18n.language === 'en' ? "Cox's Bazar Beach" : 'কক্সবাজার সমুদ্রসৈকত';
      case 'sylhet': return i18n.language === 'en' ? 'Sylhet Tea Valley' : 'সিলেট চা উপত্যকা';
      case 'rangamati': return i18n.language === 'en' ? 'Rangamati Lakes' : 'রাঙ্গামাটি হ্রদ ও পাহাড়';
      case 'barisal': return i18n.language === 'en' ? 'Barisal Delta' : 'বরিশাল ভাসমান বাজার';
      default: return '';
    }
  };

  return (
    <div className="relative bg-white rounded-2xl border border-[#006A4E]/10 p-6 shadow-md flex flex-col lg:flex-row gap-8 items-center overflow-hidden">
      {/* Background SVG Watermark */}
      <div className="absolute inset-0 bg-[#E6F4F0]/30 pointer-events-none z-0"></div>

      {/* SVG Map Container */}
      <div className="w-full max-w-[400px] aspect-[5/6] relative z-10 select-none bg-[#0C1A14] rounded-xl border border-[#006A4E]/30 p-4 shadow-inner">
        <svg viewBox="0 0 500 600" className="w-full h-full">
          {/* Stylized Outline of Bangladesh */}
          <path
            d="M 230,50 C 260,60 300,50 310,70 C 320,90 350,90 360,110 C 370,130 400,140 410,170 C 420,200 370,220 370,250 C 370,280 390,290 390,320 C 390,350 410,360 410,400 C 410,440 370,440 370,470 C 370,500 390,520 380,550 C 370,580 350,560 330,530 C 310,500 290,530 260,530 C 230,530 220,500 190,500 C 160,500 150,470 140,440 C 130,410 160,400 170,380 C 180,360 170,320 170,290 C 170,260 190,240 190,210 C 190,180 160,160 170,130 C 180,100 200,90 230,50 Z"
            fill="none"
            stroke="#006A4E"
            strokeWidth="3"
            strokeDasharray="8 4"
            className="opacity-45"
          />
          <path
            d="M 230,50 C 260,60 300,50 310,70 C 320,90 350,90 360,110 C 370,130 400,140 410,170 C 420,200 370,220 370,250 C 370,280 390,290 390,320 C 390,350 410,360 410,400 C 410,440 370,440 370,470 C 370,500 390,520 380,550 C 370,580 350,560 330,530 C 310,500 290,530 260,530 C 230,530 220,500 190,500 C 160,500 150,470 140,440 C 130,410 160,400 170,380 C 180,360 170,320 170,290 C 170,260 190,240 190,210 C 190,180 160,160 170,130 C 180,100 200,90 230,50 Z"
            fill="#006A4E"
            fillOpacity="0.08"
          />

          {/* Connective Waterways lines */}
          <path d="M 250,270 L 230,400 M 360,190 L 250,270 M 170,430 L 230,400" stroke="rgba(212,160,23,0.2)" strokeWidth="2" strokeDasharray="3 3" />

          {/* Interactive destination pins mapping */}
          {pins.map((pin) => {
            const isActive = activePin?.slug === pin.slug;
            return (
              <g
                key={pin.slug}
                onClick={() => setActivePin(pin)}
                onMouseEnter={() => setActivePin(pin)}
                className="cursor-pointer"
              >
                {/* Ping Pulse ring */}
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={isActive ? 16 : 8}
                  fill={isActive ? '#D4A017' : '#006A4E'}
                  fillOpacity="0.25"
                  className={isActive ? 'animate-ping' : 'hover:scale-150 transition-transform duration-200'}
                />
                
                {/* Standard marker dot */}
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r="6"
                  fill={isActive ? '#D4A017' : '#006A4E'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className="shadow-md"
                />

                {/* Floating label */}
                <text
                  x={pin.x}
                  y={pin.y - 12}
                  textAnchor="middle"
                  className={`text-[10px] font-sans font-bold fill-white select-none filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wide pointer-events-none transition-all duration-200 ${
                    isActive ? 'scale-110 fill-[#D4A017] translate-y-[-2px]' : ''
                  }`}
                >
                  {pin.slug === 'dhaka' ? 'Dhaka' : pin.slug === 'sundarbans' ? 'Sundarbans' : pin.slug === 'coxs-bazar' ? 'Cox\'s Bazar' : pin.slug === 'sylhet' ? 'Sylhet' : pin.slug === 'rangamati' ? 'Rangamati' : 'Barisal'}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Detail Overlay Card Panel */}
      <div className="flex-grow w-full lg:max-w-[360px] relative z-10 flex flex-col gap-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#006A4E] uppercase tracking-widest border-b border-[#006A4E]/10 pb-2">
          <Compass className="w-4 h-4 text-[#D4A017]" />
          <span>{i18n.language === 'en' ? 'Interactive Guide' : 'ইন্টারেক্টিভ গাইড'}</span>
        </div>

        {activePin ? (
          /* Active destination card stats */
          <div className="space-y-4 animate-fade-in">
            <div>
              <h3 className="font-editorial text-2xl font-bold text-[#1A2E22] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#D4A017] shrink-0" />
                {getLocalizedName(activePin.slug)}
              </h3>
              <span className="text-xs text-[#9AABA3] uppercase tracking-wider">
                {activePin.slug === 'dhaka' ? 'Central Heritage' : activePin.slug === 'sundarbans' ? 'Mangrove Sanctuary' : activePin.slug === 'coxs-bazar' ? 'Sandy Coastline' : activePin.slug === 'sylhet' ? 'Tea & Waterfalls' : activePin.slug === 'rangamati' ? 'Highland Lakes' : 'River Waterways'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-[#F7F3EE] p-3.5 rounded-xl border border-[#006A4E]/10">
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold text-[#9AABA3] uppercase tracking-wider text-[9px]">Distance from Dhaka</span>
                <span className="font-bold text-[#1A2E22]">{activePin.distance}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold text-[#9AABA3] uppercase tracking-wider text-[9px]">Best Season</span>
                <span className="font-bold text-[#006A4E]">{activePin.bestSeason}</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold text-[#1A2E22] uppercase tracking-widest block">Expedition Highlights</span>
              <ul className="space-y-1.5">
                {activePin.highlights.map((high, index) => (
                  <li key={index} className="flex items-center gap-2 text-xs text-[#5C6E65]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] shrink-0"></span>
                    <span>{high}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`/tours?destination=${encodeURIComponent(activePin.nameKey)}`}
              className="mt-2 w-full py-3 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white text-xs font-bold text-center flex items-center justify-center gap-1.5 shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
            >
              <span>{i18n.language === 'en' ? 'View Tours in this Region' : 'এই অঞ্চলের ট্যুর দেখুন'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : (
          /* Empty/Initial state guidance */
          <div className="py-12 text-center border-2 border-dashed border-[#006A4E]/15 rounded-xl flex flex-col items-center gap-3 justify-center px-6">
            <Info className="w-8 h-8 text-[#9AABA3] animate-pulse" />
            <p className="text-xs text-[#5C6E65] leading-relaxed">
              {i18n.language === 'en' 
                ? 'Hover or click the glowing pins on the Bangladesh map to unlock deep statistics, regional highlights, and travel packages.'
                : 'বাংলাদেশ মানচিত্রের জ্বলন্ত পিনগুলিতে মাউস রাখুন বা ক্লিক করুন গভীর পরিসংখ্যান, আঞ্চলিক আকর্ষণ এবং ভ্রমণ প্যাকেজগুলি দেখতে।'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
