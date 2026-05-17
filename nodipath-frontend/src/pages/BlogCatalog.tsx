import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { BookOpen, Calendar, Clock, ArrowRight, RefreshCw } from 'lucide-react';

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  author: string;
  readTime: number;
  publishedAt: string;
  featured: boolean;
}

export default function BlogCatalog() {
  const { t, i18n } = useTranslation();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const response = await axios.get('/api/blogs');
        setBlogs(response.data);
      } catch (error) {
        console.error('Error fetching blogs catalog:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Split featured post from catalog grid list
  const featuredPost = blogs.find(b => b.featured) || blogs[0];
  const gridPosts = featuredPost 
    ? blogs.filter(b => b._id !== featuredPost._id) 
    : blogs;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Title */}
      <div className="space-y-2 border-b border-[#006A4E]/10 pb-6">
        <h1 className="font-editorial text-4xl font-extrabold text-[#1A2E22] flex items-center gap-3">
          <BookOpen className="w-9 h-9 text-[#D4A017]" />
          {i18n.language === 'en' ? 'Delta Chronicles' : 'ডেল্টা ক্রনিকলস'}
        </h1>
        <p className="text-sm text-[#5C6E65]">
          Deep historical diaries, conservation news, and insider guides written by local naturalists.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <RefreshCw className="w-10 h-10 text-[#006A4E] animate-spin" />
          <p className="text-xs text-[#5C6E65] font-semibold">Deciphering chronicles archives...</p>
        </div>
      ) : blogs.length > 0 ? (
        <div className="space-y-12 animate-fade-in">
          {/* Prominent Featured Post Banner */}
          {featuredPost && (
            <div className="bg-[#0C1A14] text-white rounded-2xl overflow-hidden border border-[#006A4E]/20 shadow-md grid grid-cols-1 md:grid-cols-2 dark-noise-overlay relative">
              <div className="absolute inset-0 bg-noise-pattern opacity-[0.02] pointer-events-none"></div>

              {/* Cover Image */}
              <div className="relative aspect-[16/10] md:aspect-auto">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#D4A017] text-[9px] font-bold text-[#1A2E22] uppercase tracking-widest shadow-sm">
                  {t('blog.featured')}
                </span>
              </div>

              {/* Contents block */}
              <div className="p-8 flex flex-col justify-between gap-6 relative z-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-xs text-[#9AABA3] font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(featuredPost.publishedAt).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime} {t('blog.readTime')}
                    </span>
                  </div>

                  <h2 className="font-editorial text-2xl sm:text-4xl font-extrabold tracking-tight leading-snug">
                    {featuredPost.title}
                  </h2>

                  <p className="text-sm text-[#9AABA3] leading-relaxed line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-6">
                  <span className="text-xs italic text-[#9AABA3]">
                    {t('blog.by')} {featuredPost.author}
                  </span>
                  
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="px-5 py-2.5 rounded-full bg-[#006A4E] hover:bg-[#004D38] text-white font-bold text-xs flex items-center gap-1.5 border border-[#D4A017]/30 transition-all cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Grid posts catalog */}
          {gridPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {gridPosts.map((post) => (
                <div
                  key={post._id}
                  className="bg-white border border-[#006A4E]/10 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#006A4E]/25 transition-all duration-200"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-[10px] text-[#9AABA3] font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.publishedAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime} min
                        </span>
                      </div>

                      <h3 className="font-editorial text-lg font-bold text-[#1A2E22] line-clamp-2 leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-xs text-[#5C6E65] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#F0EDE8] pt-4 mt-2">
                      <span className="text-[10px] italic text-[#9AABA3]">
                        {post.author}
                      </span>

                      <Link
                        to={`/blog/${post.slug}`}
                        className="text-xs font-bold text-[#006A4E] hover:text-[#004D38] flex items-center gap-1 hover:translate-x-1 transition-all"
                      >
                        Read More
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="py-20 text-center border-2 border-dashed border-[#006A4E]/15 rounded-2xl flex flex-col items-center justify-center">
          <BookOpen className="w-10 h-10 text-[#9AABA3] animate-pulse" />
          <p className="text-xs text-[#5C6E65] font-semibold">No blog articles are currently published in the catalog.</p>
        </div>
      )}
    </div>
  );
}
