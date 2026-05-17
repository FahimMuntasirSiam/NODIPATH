import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { Calendar, Clock, BookOpen, ArrowLeft, RefreshCw, Bookmark } from 'lucide-react';

interface BlogPostDetail {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  readTime: number;
  publishedAt: string;
}

export default function BlogDetail() {
  const { t, i18n } = useTranslation();
  const { slug } = useParams<{ slug: string }>();

  // Page States
  const [post, setPost] = useState<BlogPostDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor reader scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchPostDetails = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`/api/blogs/${slug}`);
        setPost(response.data);
      } catch (error) {
        console.error('Error fetching blog article detail:', error);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchPostDetails();
  }, [slug]);

  // Robust lightweight markdown rendering engine
  const parseMarkdown = (markdownStr: string) => {
    if (!markdownStr) return null;
    
    return markdownStr.split('\n\n').map((block, i) => {
      const trimmed = block.trim();
      
      if (trimmed.startsWith('## ')) {
        return (
          <h2 key={i} className="font-editorial text-2xl font-bold text-[#1A2E22] mt-8 mb-4 border-b border-[#006A4E]/10 pb-2">
            {trimmed.slice(3)}
          </h2>
        );
      }
      if (trimmed.startsWith('### ')) {
        return (
          <h3 key={i} className="font-editorial text-xl font-bold text-[#1A2E22] mt-6 mb-3">
            {trimmed.slice(4)}
          </h3>
        );
      }
      if (trimmed.startsWith('# ')) {
        return (
          <h1 key={i} className="font-editorial text-3xl font-black text-[#1A2E22] mt-10 mb-5">
            {trimmed.slice(2)}
          </h1>
        );
      }
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        return (
          <ul key={i} className="list-disc pl-5 my-4 text-sm sm:text-base text-[#5C6E65] space-y-2">
            {trimmed.split('\n').map((item, j) => (
              <li key={j}>{item.trim().slice(2)}</li>
            ))}
          </ul>
        );
      }
      
      // Standard Paragraph
      return (
        <p key={i} className="text-sm sm:text-base text-[#5C6E65] leading-relaxed my-4">
          {trimmed}
        </p>
      );
    });
  };

  // Compile Table of Contents from headings
  const extractHeadings = (markdownStr: string) => {
    if (!markdownStr) return [];
    return markdownStr
      .split('\n')
      .filter(line => line.startsWith('## '))
      .map(line => line.replace('## ', '').trim());
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <RefreshCw className="w-12 h-12 text-[#006A4E] animate-spin" />
        <p className="text-xs text-[#5C6E65] font-semibold">Deciphering article pages...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-md mx-auto py-24 text-center space-y-4">
        <BookOpen className="w-12 h-12 text-[#9AABA3] mx-auto" />
        <h2 className="font-editorial text-2xl font-bold text-[#1A2E22]">Article Not Found</h2>
        <Link to="/blog" className="px-6 py-2.5 rounded-full bg-[#006A4E] text-white text-sm font-bold block">
          Back to Chronicles
        </Link>
      </div>
    );
  }

  const headings = extractHeadings(post.content);

  return (
    <div className="pb-20 space-y-8">
      {/* Scroll Progress Viewport Indicator Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-1 bg-[#006A4E] z-[60] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* Cinematic Hero */}
      <section className="relative h-[40vh] bg-[#0C1A14] overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F3EE] via-black/10 to-transparent"></div>
        
        {/* Back Link */}
        <Link
          to="/blog"
          className="absolute top-6 left-6 px-4 py-2 rounded-full bg-black/60 hover:bg-[#006A4E] text-white text-xs font-bold flex items-center gap-1.5 backdrop-blur-sm transition-all z-20 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Chronicles
        </Link>

        {/* Hero Title Overlay */}
        <div className="absolute bottom-6 left-6 right-6 max-w-7xl mx-auto z-10 space-y-2 text-white">
          <div className="flex items-center gap-4 text-xs font-semibold text-[#9AABA3]">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(post.publishedAt).toLocaleDateString()}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime} min read
            </span>
          </div>

          <h1 className="font-editorial text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight filter drop-shadow-sm">
            {post.title}
          </h1>
          <span className="text-xs tracking-wider uppercase text-[#D4A017] block font-bold mt-1">
            Written by {post.author}
          </span>
        </div>
      </section>

      {/* Reader Layout Grid */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Main Article Body */}
        <div className="lg:col-span-3 bg-white border border-[#006A4E]/10 rounded-2xl p-6 md:p-10 shadow-sm">
          <article className="prose prose-[#006A4E] max-w-none text-[#5C6E65] space-y-4">
            {/* Lead Excerpt Summary */}
            <p className="text-sm sm:text-base font-medium text-[#1A2E22] italic leading-relaxed border-l-4 border-[#D4A017] pl-4 py-1.5 my-6 bg-[#F7F3EE]/50 rounded-r-xl">
              "{post.excerpt}"
            </p>

            {/* Custom parsed Markdown body blocks */}
            {parseMarkdown(post.content)}
          </article>
        </div>

        {/* Sidebar Table of Contents */}
        <div className="hidden lg:col-span-1 lg:block">
          <div className="sticky top-28 bg-[#F7F3EE] border border-[#006A4E]/15 rounded-2xl p-5 shadow-sm space-y-5">
            <h4 className="font-bold text-xs uppercase tracking-widest text-[#1A2E22] flex items-center gap-1.5 border-b border-[#006A4E]/10 pb-2">
              <Bookmark className="w-4 h-4 text-[#D4A017]" />
              {t('blog.toc')}
            </h4>

            {headings.length > 0 ? (
              <ul className="space-y-3 text-xs font-semibold text-[#5C6E65]">
                {headings.map((heading, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 hover:text-[#006A4E] transition-colors cursor-pointer">
                    <span className="text-[#D4A017] mt-0.5">•</span>
                    <span>{heading}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[11px] text-[#9AABA3] italic">No subsections to outline.</p>
            )}

            <div className="h-px bg-[#006A4E]/10 my-4"></div>

            <div className="p-3 bg-white border border-[#006A4E]/10 rounded-xl text-center space-y-1">
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#9AABA3] block">Liaison Support</span>
              <a href="https://wa.me/8801783842785" target="_blank" className="font-bold text-xs text-[#006A4E] hover:text-[#004D38] block transition-colors">
                Chat via WhatsApp Hotline
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
