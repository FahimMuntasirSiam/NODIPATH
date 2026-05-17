import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Compass, Users, Inbox, BookOpen, Star, RefreshCw, LogOut, CheckCircle, Flame, Plus, Trash2, Edit3, Save, X } from 'lucide-react';

interface Stats {
  tours: number;
  blogs: number;
  inquiries: number;
  activeSubscribers: number;
  newInquiries: number;
}

interface Inquiry {
  _id: string;
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  destinationInterest: string;
  groupSize: number;
  tripDates: { from: string; to: string };
  specialRequests: string;
  status: 'new' | 'contacted' | 'confirmed' | 'cancelled';
  createdAt: string;
}

interface TourPackage {
  _id: string;
  name: string;
  slug: string;
  destination: string;
  category: string;
  duration: number;
  difficulty: 'easy' | 'moderate' | 'hard';
  priceFrom: number;
  coverImage: string;
  highlightText: string;
}

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  coverImage: string;
}

interface Subscriber {
  _id: string;
  email: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem('adminToken');
  const adminEmail = localStorage.getItem('adminEmail') || 'Operations Admin';

  // State managers
  const [activeTab, setActiveTab] = useState<'stats' | 'inquiries' | 'tours' | 'blogs' | 'subscribers'>('stats');
  const [stats, setStats] = useState<Stats | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [tours, setTours] = useState<TourPackage[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal / Editing Form states
  const [showTourModal, setShowTourModal] = useState(false);
  const [editingTourId, setEditingTourId] = useState<string | null>(null);
  const [tourForm, setTourForm] = useState({
    name: '',
    destination: '',
    category: 'Wildlife',
    duration: 3,
    difficulty: 'moderate' as any,
    priceFrom: 25000,
    coverImage: '',
    highlightText: '',
    fullDescription: '',
    bestSeasons: ['Winter'],
    included: ['Shared transfers', 'Traditional meals', 'Professional naturalist guides'],
    excluded: ['International airfare', 'Tips & Gratuities', 'Optional local charters']
  });

  const [showBlogModal, setShowBlogModal] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogForm, setBlogForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    coverImage: '',
    author: 'Delta Naturalist'
  });

  // Verify auth session
  useEffect(() => {
    if (!token) {
      toast.error('Session expired or access denied. Please authenticate.');
      navigate('/admin/login');
    }
  }, [token, navigate]);

  const authConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  // Aggregated data fetch
  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Stats
      const statsRes = await axios.get('/api/admin/stats', authConfig);
      setStats(statsRes.data);

      // 2. Inquiries
      const inquiriesRes = await axios.get('/api/admin/inquiries', authConfig);
      setInquiries(inquiriesRes.data);

      // 3. Tours
      const toursRes = await axios.get('/api/admin/tours', authConfig);
      setTours(toursRes.data);

      // 4. Blogs
      const blogsRes = await axios.get('/api/admin/blogs', authConfig);
      setBlogs(blogsRes.data);

      // 5. Subscribers
      const subRes = await axios.get('/api/admin/subscribers', authConfig);
      setSubscribers(subRes.data);
    } catch (err: any) {
      console.error('Dashboard data aggregation failure:', err);
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchDashboardData();
  }, [token]);

  // Operational Status update
  const handleStatusChange = async (id: string, status: string) => {
    try {
      await axios.put(`/api/admin/inquiries/${id}`, { status }, authConfig);
      toast.success('Operational booking status updated!');
      
      // Update state instantly
      setInquiries(prev => prev.map(inq => inq._id === id ? { ...inq, status: status as any } : inq));
    } catch (error) {
      toast.error('Could not update booking status.');
    }
  };

  // Tour Package CRUD handlers
  const handleTourSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingTourId) {
        await axios.put(`/api/admin/tours/${editingTourId}`, tourForm, authConfig);
        toast.success('Tour package successfully modified!');
      } else {
        await axios.post('/api/admin/tours', tourForm, authConfig);
        toast.success('Tour package successfully created!');
      }
      setShowTourModal(false);
      setEditingTourId(null);
      fetchDashboardData();
    } catch (err: any) {
      toast.error('Failed to register tour package.');
    }
  };

  const handleEditTourClick = (tour: any) => {
    setEditingTourId(tour._id);
    setTourForm({
      name: tour.name,
      destination: tour.destination,
      category: tour.category || 'Wildlife',
      duration: tour.duration || 3,
      difficulty: tour.difficulty || 'moderate',
      priceFrom: tour.priceFrom || 25000,
      coverImage: tour.coverImage || '',
      highlightText: tour.highlightText || '',
      fullDescription: tour.fullDescription || '',
      bestSeasons: tour.bestSeasons || ['Winter'],
      included: tour.included || [],
      excluded: tour.excluded || []
    });
    setShowTourModal(true);
  };

  const handleDeleteTourClick = async (id: string) => {
    if (!window.confirm('Are you absolutely sure you want to delete this tour package?')) return;
    try {
      await axios.delete(`/api/admin/tours/${id}`, authConfig);
      toast.success('Tour package successfully removed.');
      fetchDashboardData();
    } catch (error) {
      toast.error('Could not remove tour package.');
    }
  };

  // Blog CRUD handlers
  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBlogId) {
        await axios.put(`/api/admin/blogs/${editingBlogId}`, blogForm, authConfig);
        toast.success('Blog article successfully modified!');
      } else {
        await axios.post('/api/admin/blogs', blogForm, authConfig);
        toast.success('Blog article successfully created!');
      }
      setShowBlogModal(false);
      setEditingBlogId(null);
      fetchDashboardData();
    } catch (err: any) {
      toast.error('Failed to register blog article.');
    }
  };

  const handleEditBlogClick = (blog: any) => {
    setEditingBlogId(blog._id);
    setBlogForm({
      title: blog.title,
      excerpt: blog.excerpt || '',
      content: blog.content || '',
      coverImage: blog.coverImage || '',
      author: blog.author || 'Delta Naturalist'
    });
    setShowBlogModal(true);
  };

  const handleDeleteBlogClick = async (id: string) => {
    if (!window.confirm('Are you absolutely sure you want to delete this blog article?')) return;
    try {
      await axios.delete(`/api/admin/blogs/${id}`, authConfig);
      toast.success('Blog article successfully removed.');
      fetchDashboardData();
    } catch (error) {
      toast.error('Could not remove blog article.');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    toast.success('Operational logout successful.');
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <RefreshCw className="w-12 h-12 text-[#006A4E] animate-spin" />
        <p className="text-xs text-[#5C6E65] font-semibold">Decrypting administrative operations vault...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      {/* Header operations bar */}
      <div className="bg-[#0C1A14] text-white rounded-2xl p-6 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-[#006A4E]/30 dark-noise-overlay relative overflow-hidden">
        <div className="absolute inset-0 bg-noise-pattern opacity-[0.02] pointer-events-none"></div>
        <div className="flex items-center gap-3 relative z-10">
          <Compass className="w-8 h-8 text-[#D4A017] animate-spin-slow" />
          <div>
            <h1 className="font-editorial text-2xl font-bold tracking-wide">Operations Control</h1>
            <span className="text-xs text-[#9AABA3] block mt-0.5">Logged in as: {adminEmail}</span>
          </div>
        </div>

        <div className="flex gap-3 relative z-10">
          <button
            onClick={fetchDashboardData}
            className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-white/15 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reload Data
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl bg-[#F42A41]/80 hover:bg-[#F42A41] text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>

      {/* Tabs navigation row */}
      <div className="flex border-b border-[#D8E4DF] gap-3 sm:gap-6 overflow-x-auto pb-px">
        {[
          { id: 'stats', label: 'Analytics Panel' },
          { id: 'inquiries', label: `Inquiries (${inquiries.length})` },
          { id: 'tours', label: `Tours (${tours.length})` },
          { id: 'blogs', label: `Blogs (${blogs.length})` },
          { id: 'subscribers', label: `Subscribers (${subscribers.length})` }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 tracking-wide whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'border-[#006A4E] text-[#006A4E] scale-105 font-extrabold'
                : 'border-transparent text-[#5C6E65] hover:text-[#1A2E22]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Primary tab windows content */}
      <div className="min-h-[400px]">
        
        {/* TAB 1: ANALYTICS PANEL */}
        {activeTab === 'stats' && stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
            <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 shadow-sm flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-[#006A4E]/10 text-[#006A4E]">
                <Inbox className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#9AABA3] uppercase tracking-wider block">Total Inquiries</span>
                <span className="font-editorial text-3xl font-black text-[#1A2E22]">{stats.inquiries}</span>
              </div>
            </div>

            <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 shadow-sm flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-[#D4A017]/10 text-[#D4A017]">
                <Flame className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#9AABA3] uppercase tracking-wider block">New / Pending Inquiries</span>
                <span className="font-editorial text-3xl font-black text-[#D4A017]">{stats.newInquiries}</span>
              </div>
            </div>

            <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 shadow-sm flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-[#2E7D52]/10 text-[#2E7D52]">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#9AABA3] uppercase tracking-wider block">Seeded Tour Packages</span>
                <span className="font-editorial text-3xl font-black text-[#2E7D52]">{stats.tours}</span>
              </div>
            </div>

            <div className="bg-white border border-[#006A4E]/10 rounded-2xl p-6 shadow-sm flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-purple-600/10 text-purple-600">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#9AABA3] uppercase tracking-wider block">Newsletter Subscribers</span>
                <span className="font-editorial text-3xl font-black text-purple-600">{stats.activeSubscribers}</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INQUIRIES MANAGER */}
        {activeTab === 'inquiries' && (
          <div className="bg-white border border-[#006A4E]/10 rounded-2xl shadow-sm overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#0C1A14] text-white border-b border-[#006A4E]/20 text-[10px] font-bold uppercase tracking-wider">
                    <th className="p-4">Reference ID</th>
                    <th className="p-4">Customer Details</th>
                    <th className="p-4">Expedition Info</th>
                    <th className="p-4">Dossier Special Notes</th>
                    <th className="p-4">Operational Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE8] text-[#5C6E65]">
                  {inquiries.map((inq) => (
                    <tr key={inq._id} className="hover:bg-[#F7F3EE]/30 transition-colors">
                      <td className="p-4 font-mono font-bold text-[#006A4E] whitespace-nowrap">
                        {inq.referenceId}
                      </td>
                      <td className="p-4 space-y-1">
                        <div className="font-bold text-[#1A2E22]">{inq.name}</div>
                        <div>📧 {inq.email}</div>
                        <div>📞 {inq.phone}</div>
                      </td>
                      <td className="p-4 space-y-1">
                        <div className="font-bold text-[#1A2E22]">{inq.destinationInterest}</div>
                        <div>👥 {inq.groupSize} Explorer(s)</div>
                        <div className="text-[11px] text-[#9AABA3]">
                          Dates: {new Date(inq.tripDates?.from).toLocaleDateString()} to {new Date(inq.tripDates?.to).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="p-4 max-w-xs leading-relaxed italic text-[11px]">
                        {inq.specialRequests || 'None'}
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <select
                          value={inq.status}
                          onChange={(e) => handleStatusChange(inq._id, e.target.value)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-bold focus:outline-none cursor-pointer ${
                            inq.status === 'new'
                              ? 'bg-[#E65100]/10 border-[#E65100]/25 text-[#E65100]'
                              : inq.status === 'contacted'
                              ? 'bg-purple-600/10 border-purple-600/25 text-purple-600'
                              : inq.status === 'confirmed'
                              ? 'bg-[#2E7D52]/10 border-[#2E7D52]/25 text-[#2E7D52]'
                              : 'bg-[#C62828]/10 border-[#C62828]/25 text-[#C62828]'
                          }`}
                        >
                          <option value="new">New Inquiry</option>
                          <option value="contacted">Liaison Contacted</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: TOURS INVENTORY (FULL CRUD) */}
        {activeTab === 'tours' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-bold text-[#1A2E22]">Active Packages Registry</h3>
              <button
                onClick={() => {
                  setEditingTourId(null);
                  setTourForm({
                    name: '',
                    destination: '',
                    category: 'Wildlife',
                    duration: 3,
                    difficulty: 'moderate',
                    priceFrom: 25000,
                    coverImage: '',
                    highlightText: '',
                    fullDescription: '',
                    bestSeasons: ['Winter'],
                    included: ['Shared transfers', 'Traditional meals', 'Professional naturalist guides'],
                    excluded: ['International airfare', 'Tips & Gratuities', 'Optional local charters']
                  });
                  setShowTourModal(true);
                }}
                className="px-4 py-2 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add New Tour
              </button>
            </div>

            <div className="bg-white border border-[#006A4E]/10 rounded-2xl shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#0C1A14] text-white border-b border-[#006A4E]/20 text-[10px] font-bold uppercase tracking-wider">
                    <th className="p-4">Tour details</th>
                    <th className="p-4">Destination Region</th>
                    <th className="p-4">Base price</th>
                    <th className="p-4">Duration & difficulty</th>
                    <th className="p-4 text-center">Operational Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE8] text-[#5C6E65]">
                  {tours.map((tour) => (
                    <tr key={tour._id} className="hover:bg-[#F7F3EE]/30 transition-colors">
                      <td className="p-4 flex items-center gap-3">
                        <img
                          src={tour.coverImage || 'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80'}
                          alt={tour.name}
                          className="w-12 h-12 object-cover rounded-lg border border-[#006A4E]/10 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-[#1A2E22]">{tour.name}</div>
                          <span className="text-[10px] text-white bg-[#006A4E] px-1.5 py-0.5 rounded uppercase font-black tracking-widest">{tour.category}</span>
                        </div>
                      </td>
                      <td className="p-4 font-bold text-[#1A2E22]">{tour.destination}</td>
                      <td className="p-4 font-mono font-bold text-[#006A4E]">৳{tour.priceFrom?.toLocaleString()}</td>
                      <td className="p-4 capitalize">
                        {tour.duration} Days • {tour.difficulty}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() => handleEditTourClick(tour)}
                            className="p-2 rounded-lg border border-[#006A4E]/20 text-[#006A4E] hover:bg-[#E6F4F0] transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTourClick(tour._id)}
                            className="p-2 rounded-lg border border-[#F42A41]/20 text-[#F42A41] hover:bg-[#F42A41]/5 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: BLOGS INVENTORY (FULL CRUD) */}
        {activeTab === 'blogs' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-bold text-[#1A2E22]">Active Articles Registry</h3>
              <button
                onClick={() => {
                  setEditingBlogId(null);
                  setBlogForm({
                    title: '',
                    excerpt: '',
                    content: '',
                    coverImage: '',
                    author: 'Delta Naturalist'
                  });
                  setShowBlogModal(true);
                }}
                className="px-4 py-2 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add New Blog
              </button>
            </div>

            <div className="bg-white border border-[#006A4E]/10 rounded-2xl shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#0C1A14] text-white border-b border-[#006A4E]/20 text-[10px] font-bold uppercase tracking-wider">
                    <th className="p-4">Article Title</th>
                    <th className="p-4">Author</th>
                    <th className="p-4">Excerpt Summary</th>
                    <th className="p-4 text-center">Operational Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE8] text-[#5C6E65]">
                  {blogs.map((blog) => (
                    <tr key={blog._id} className="hover:bg-[#F7F3EE]/30 transition-colors">
                      <td className="p-4 flex items-center gap-3">
                        <img
                          src={blog.coverImage || 'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80'}
                          alt={blog.title}
                          className="w-12 h-12 object-cover rounded-lg border border-[#006A4E]/10 shrink-0"
                        />
                        <div className="font-bold text-[#1A2E22]">{blog.title}</div>
                      </td>
                      <td className="p-4 font-bold text-[#1A2E22]">{blog.author}</td>
                      <td className="p-4 max-w-xs truncate leading-relaxed text-[11px] italic">{blog.excerpt}</td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() => handleEditBlogClick(blog)}
                            className="p-2 rounded-lg border border-[#006A4E]/20 text-[#006A4E] hover:bg-[#E6F4F0] transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlogClick(blog._id)}
                            className="p-2 rounded-lg border border-[#F42A41]/20 text-[#F42A41] hover:bg-[#F42A41]/5 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: SUBSCRIBERS REGISTRY */}
        {activeTab === 'subscribers' && (
          <div className="bg-white border border-[#006A4E]/10 rounded-2xl shadow-sm overflow-hidden animate-fade-in max-w-lg mx-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0C1A14] text-white border-b border-[#006A4E]/20 text-[10px] font-bold uppercase tracking-wider">
                  <th className="p-4">Email Coordinates</th>
                  <th className="p-4">Subscription Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EDE8] text-[#5C6E65]">
                {subscribers.map((sub) => (
                  <tr key={sub._id} className="hover:bg-[#F7F3EE]/30 transition-colors">
                    <td className="p-4 font-mono font-bold text-[#1A2E22]">{sub.email}</td>
                    <td className="p-4 text-[11px] text-[#9AABA3]">
                      {new Date(sub.createdAt).toLocaleDateString()} at {new Date(sub.createdAt).toLocaleTimeString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* TOUR FORM MODAL VIEW */}
      {showTourModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div onClick={() => setShowTourModal(false)} className="fixed inset-0 bg-[#0C1A14]/85 backdrop-blur-sm cursor-pointer"></div>
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#006A4E]/20 overflow-hidden z-10 flex flex-col max-h-[90vh]">
            <div className="bg-[#0C1A14] text-white px-6 py-5 flex items-center justify-between border-b border-[#006A4E]/30">
              <h2 className="font-editorial text-xl font-bold tracking-wide">
                {editingTourId ? 'Edit Expedition Package' : 'Publish New Expedition Package'}
              </h2>
              <button onClick={() => setShowTourModal(false)} className="p-1 rounded-full hover:bg-white/10 text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            
            <form onSubmit={handleTourSubmit} className="flex-grow p-6 overflow-y-auto space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22]">Tour Name</label>
                  <input type="text" required value={tourForm.name} onChange={(e) => setTourForm({ ...tourForm, name: e.target.value })} placeholder="e.g. Sunderbans Tiger Safari" className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22]">Destination Region</label>
                  <input type="text" required value={tourForm.destination} onChange={(e) => setTourForm({ ...tourForm, destination: e.target.value })} placeholder="e.g. The Sundarbans" className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22]">Category</label>
                  <select value={tourForm.category} onChange={(e) => setTourForm({ ...tourForm, category: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none">
                    <option value="Wildlife">Wildlife</option>
                    <option value="River Cruise">River Cruise</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Beach">Beach</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22]">Duration (Days)</label>
                  <input type="number" required value={tourForm.duration} onChange={(e) => setTourForm({ ...tourForm, duration: parseInt(e.target.value) })} className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22]">Base Price (BDT)</label>
                  <input type="number" required value={tourForm.priceFrom} onChange={(e) => setTourForm({ ...tourForm, priceFrom: parseInt(e.target.value) })} className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22]">Difficulty</label>
                  <select value={tourForm.difficulty} onChange={(e) => setTourForm({ ...tourForm, difficulty: e.target.value as any })} className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none">
                    <option value="easy">Easy</option>
                    <option value="moderate">Moderate</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22]">Cover Image URL</label>
                  <input type="text" required value={tourForm.coverImage} onChange={(e) => setTourForm({ ...tourForm, coverImage: e.target.value })} placeholder="Image link" className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none" />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-[#1A2E22]">Excerpt / Highlights Text</label>
                <input type="text" required value={tourForm.highlightText} onChange={(e) => setTourForm({ ...tourForm, highlightText: e.target.value })} placeholder="Short catalog summary..." className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none" />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-[#1A2E22]">Full Description</label>
                <textarea rows={4} required value={tourForm.fullDescription} onChange={(e) => setTourForm({ ...tourForm, fullDescription: e.target.value })} placeholder="Details of this package..." className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none resize-none" />
              </div>

              <div className="flex items-center justify-between border-t border-[#F0EDE8] pt-4">
                <button type="button" onClick={() => setShowTourModal(false)} className="px-4 py-2 rounded-xl border border-[#006A4E]/30 text-[#1A2E22] font-semibold text-xs bg-white">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-[#006A4E] text-white font-bold text-xs flex items-center gap-1"><Save className="w-3.5 h-3.5" />Save Package</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* BLOG FORM MODAL VIEW */}
      {showBlogModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div onClick={() => setShowBlogModal(false)} className="fixed inset-0 bg-[#0C1A14]/85 backdrop-blur-sm cursor-pointer"></div>
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#006A4E]/20 overflow-hidden z-10 flex flex-col max-h-[90vh]">
            <div className="bg-[#0C1A14] text-white px-6 py-5 flex items-center justify-between border-b border-[#006A4E]/30">
              <h2 className="font-editorial text-xl font-bold tracking-wide">
                {editingBlogId ? 'Edit Blog Article' : 'Publish New Blog Article'}
              </h2>
              <button onClick={() => setShowBlogModal(false)} className="p-1 rounded-full hover:bg-white/10 text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            
            <form onSubmit={handleBlogSubmit} className="flex-grow p-6 overflow-y-auto space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22]">Blog Title</label>
                  <input type="text" required value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} placeholder="e.g. Navigating the Backwaters of Barisal" className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-[#1A2E22]">Cover Image URL</label>
                  <input type="text" required value={blogForm.coverImage} onChange={(e) => setBlogForm({ ...blogForm, coverImage: e.target.value })} placeholder="Image link" className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none" />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-[#1A2E22]">Author / Writer</label>
                <input type="text" required value={blogForm.author} onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })} placeholder="Writer name" className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none" />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-[#1A2E22]">Summary Excerpt</label>
                <input type="text" required value={blogForm.excerpt} onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })} placeholder="Brief article description..." className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none" />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-[#1A2E22]">Markdown Content Body</label>
                <textarea rows={8} required value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} placeholder="Write in standard Markdown format (use ## and ### headings, - lists)..." className="w-full px-3 py-2 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none font-mono resize-none" />
              </div>

              <div className="flex items-center justify-between border-t border-[#F0EDE8] pt-4">
                <button type="button" onClick={() => setShowBlogModal(false)} className="px-4 py-2 rounded-xl border border-[#006A4E]/30 text-[#1A2E22] font-semibold text-xs bg-white">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-[#006A4E] text-white font-bold text-xs flex items-center gap-1"><Save className="w-3.5 h-3.5" />Save Article</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
