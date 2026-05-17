import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Compass, Camera, X, RefreshCw, ZoomIn } from 'lucide-react';

interface GalleryPhoto {
  _id: string;
  url: string;
  title: string;
  destination: string;
  photographer: string;
  order: number;
}

export default function Gallery() {
  const { t, i18n } = useTranslation();
  
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  // Fetch gallery metadata
  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (activeFilter) {
          // Send destination search parameter
          queryParams.append('destination', activeFilter);
        }
        const response = await axios.get(`/api/gallery?${queryParams.toString()}`);
        setPhotos(response.data);
      } catch (error) {
        console.error('Error fetching gallery imagery:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, [activeFilter]);

  const filters = [
    { label: 'All Photos', value: '' },
    { label: 'Dhaka', value: 'Dhaka' },
    { label: 'Cox\'s Bazar', value: 'Cox\'s Bazar' },
    { label: 'Sundarbans', value: 'Sundarbans' },
    { label: 'Sylhet', value: 'Sylhet' },
    { label: 'Rangamati', value: 'Rangamati' },
    { label: 'Barisal', value: 'Barisal' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      {/* Title */}
      <div className="space-y-2 border-b border-[#006A4E]/10 pb-6">
        <h1 className="font-editorial text-4xl font-extrabold text-[#1A2E22] flex items-center gap-3">
          <Camera className="w-9 h-9 text-[#D4A017] animate-pulse" />
          {i18n.language === 'en' ? 'Delta Photography' : 'ডেল্টা আলোকচিত্র'}
        </h1>
        <p className="text-sm text-[#5C6E65]">
          A visual archive of Bangladesh’s pristine ecosystems, riverways, and ancestral trails.
        </p>
      </div>

      {/* Filter Tags Row */}
      <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap shadow-sm ${
              activeFilter === f.value
                ? 'bg-[#006A4E] text-white border border-[#D4A017]/30 scale-105'
                : 'bg-white text-[#5C6E65] border border-[#006A4E]/10 hover:border-[#006A4E]/30 hover:text-[#1A2E22]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <RefreshCw className="w-10 h-10 text-[#006A4E] animate-spin" />
          <p className="text-xs text-[#5C6E65] font-semibold">Developing photos archive...</p>
        </div>
      ) : photos.length > 0 ? (
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {photos.map((photo) => (
            <div
              key={photo._id}
              onClick={() => setActivePhoto(photo)}
              className="break-inside-avoid relative rounded-2xl overflow-hidden border border-[#006A4E]/10 shadow-sm group cursor-pointer hover:shadow-lg hover:border-[#006A4E]/30 transition-all duration-300"
            >
              {/* Photo Image */}
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full object-cover rounded-2xl group-hover:scale-[1.02] transition-transform duration-300"
              />

              {/* Hover overlay panel */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1A14]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                <div className="space-y-1">
                  <span className="px-2 py-0.5 rounded bg-[#D4A017] text-[9px] font-bold text-[#1A2E22] uppercase tracking-wider w-fit">
                    {photo.destination}
                  </span>
                  <h3 className="font-editorial text-lg font-bold leading-tight">
                    {photo.title}
                  </h3>
                  <span className="text-[10px] text-[#9AABA3] block italic">
                    By {photo.photographer || 'Delta Explorer'}
                  </span>
                </div>
                <ZoomIn className="absolute top-4 right-4 w-5 h-5 text-white/70" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border-2 border-dashed border-[#006A4E]/15 rounded-2xl flex flex-col items-center gap-3">
          <Compass className="w-10 h-10 text-[#9AABA3] animate-spin-slow" />
          <p className="text-xs text-[#5C6E65] font-semibold">No photography assets found for this filter selection.</p>
        </div>
      )}

      {/* Lightbox High-Res Modal Overlay */}
      {activePhoto && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 bg-[#0C1A14]/90 backdrop-blur-sm cursor-pointer"
          ></div>
          
          <div className="relative max-w-4xl w-full bg-[#0C1A14] rounded-2xl overflow-hidden border border-[#006A4E]/30 z-10 shadow-2xl flex flex-col max-h-[90vh]">
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex-grow overflow-hidden flex items-center justify-center bg-black">
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                className="max-h-[70vh] object-contain max-w-full"
              />
            </div>

            <div className="p-5 text-white border-t border-[#006A4E]/20 bg-[#0C1A14] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="px-2 py-0.5 rounded bg-[#D4A017] text-[9px] font-bold text-[#1A2E22] uppercase tracking-widest">
                  {activePhoto.destination}
                </span>
                <h3 className="font-editorial text-xl font-bold mt-1 text-white">
                  {activePhoto.title}
                </h3>
              </div>
              <span className="text-xs text-[#9AABA3] italic">
                Photography by {activePhoto.photographer || 'NodíPath Naturalist'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
