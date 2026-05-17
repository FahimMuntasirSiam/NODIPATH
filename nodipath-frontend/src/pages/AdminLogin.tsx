import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Compass, KeyRound, Mail, Lock, ShieldCheck, RefreshCw } from 'lucide-react';

export default function AdminLogin() {
  const navigate = useNavigate();
  
  // Auth Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect directly to dashboard
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      navigate('/admin/dashboard');
    }
  }, [navigate]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Administrative credentials are required.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/api/admin/login', { email, password });
      if (response.data.success) {
        localStorage.setItem('adminToken', response.data.token);
        localStorage.setItem('adminEmail', response.data.email);
        
        toast.success('Access granted! Entering NodíPath Admin Panel.');
        navigate('/admin/dashboard');
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Access denied. Invalid administrator credentials.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4 bg-[#F7F3EE]/30">
      <div className="w-full max-w-md bg-white border border-[#006A4E]/15 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
        {/* Branding header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="p-3.5 rounded-full bg-[#0C1A14] border border-[#006A4E]/30 w-fit">
            <Compass className="w-8 h-8 text-[#D4A017] animate-spin-slow" />
          </div>
          <div>
            <h1 className="font-editorial text-2xl font-black text-[#1A2E22] tracking-wide">
              Vault Access Gateway
            </h1>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#9AABA3] block mt-0.5">
              NodíPath Operations • Secure Auth
            </span>
          </div>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-[#1A2E22] uppercase tracking-wider flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-[#006A4E]" />
              Administrative Email
            </label>
            <input
              type="email"
              required
              placeholder="e.g. huillah32@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-[#1A2E22] uppercase tracking-wider flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-[#006A4E]" />
              Secret Passkey
            </label>
            <input
              type="password"
              required
              placeholder="Enter operations password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#D8E4DF] text-xs focus:outline-none focus:border-[#006A4E]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#006A4E] hover:bg-[#004D38] text-white font-extrabold text-xs shadow-md border border-[#D4A017]/30 hover:scale-[1.02] disabled:opacity-50 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <KeyRound className="w-4 h-4" />
            )}
            {loading ? 'Verifying passkey...' : 'Enter Operations Vault'}
          </button>
        </form>

        <div className="p-3 bg-[#E6F4F0] border border-[#006A4E]/20 rounded-xl flex items-start gap-2 text-[10px] text-[#006A4E] leading-relaxed">
          <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#006A4E]" />
          <p>
            🔑 <strong>Administrative note:</strong> Operational credentials have been successfully seeded. Defaults: <strong>huillah32@gmail.com</strong> / <strong>22334455</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
