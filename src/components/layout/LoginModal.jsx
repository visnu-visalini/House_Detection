import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Briefcase, Eye, EyeOff, Cpu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const HINTS = {
  user:  { email: 'user@propvision.ai',  password: 'user123',  label: 'Home Buyer / Tenant',   icon: User,      color: 'indigo' },
  agent: { email: 'agent@propvision.ai', password: 'agent123', label: 'Real Estate Agent',      icon: Briefcase, color: 'emerald' },
};

export default function LoginModal() {
  const { showModal, modalRole, setModalRole, login, logout, closeModal, authError, currentUser } = useAuth();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);

  // Pre-fill hint credentials when role changes
  useEffect(() => {
    setEmail(HINTS[modalRole].email);
    setPassword(HINTS[modalRole].password);
  }, [modalRole]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600)); // simulate network
    login(email, password, modalRole);
    setLoading(false);
  };

  const accent = modalRole === 'agent' ? 'emerald' : 'indigo';
  const accentClasses = {
    indigo:  { ring: 'focus:border-indigo-500',  btn: 'bg-indigo-600 hover:bg-indigo-500',  badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40', tab: 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40' },
    emerald: { ring: 'focus:border-emerald-500', btn: 'bg-emerald-600 hover:bg-emerald-500', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40', tab: 'bg-emerald-600/20 text-emerald-300 border-emerald-500/40' },
  }[accent];

  return (
    <AnimatePresence>
      {showModal && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div className="glass-card w-full max-w-md p-8 pointer-events-auto relative">

              {/* Close */}
              <button onClick={closeModal} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <X size={14} />
              </button>

              {/* Logo */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                  <Cpu size={14} className="text-white" />
                </div>
                <span className="font-bold text-white">PropVision <span className="text-indigo-400">AI</span></span>
              </div>

              <h2 className="text-xl font-bold text-white mb-1">Welcome back</h2>
              <p className="text-slate-500 text-sm mb-6">Sign in to your account</p>

              {/* Role Toggle */}
              <div className="flex gap-2 mb-6 p-1 bg-white/5 rounded-xl border border-white/10">
                {(['user', 'agent']).map(role => {
                  const h = HINTS[role];
                  const Icon = h.icon;
                  const isActive = modalRole === role;
                  return (
                    <button key={role} onClick={() => setModalRole(role)}
                      className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 border
                        ${isActive
                          ? (role === 'agent' ? 'bg-emerald-600/20 text-emerald-300 border-emerald-500/40' : 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40')
                          : 'text-slate-500 border-transparent hover:text-slate-300'}`}>
                      <Icon size={14} />
                      {h.label}
                    </button>
                  );
                })}
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                    placeholder="Email address"
                    className={`w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none transition-colors ${accentClasses.ring}`} />
                </div>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                    placeholder="Password"
                    className={`w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-10 py-3 text-white text-sm placeholder-slate-600 focus:outline-none transition-colors ${accentClasses.ring}`} />
                  <button type="button" onClick={() => setShowPw(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
                    {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>

                {authError && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                    {authError}
                  </motion.p>
                )}

                <button type="submit" disabled={loading}
                  className={`w-full py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${accentClasses.btn}`}>
                  {loading ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</>
                  ) : `Sign in as ${HINTS[modalRole].label}`}
                </button>
              </form>

              {/* Demo hint */}
              <div className={`mt-4 p-3 rounded-xl border text-xs ${accentClasses.badge}`}>
                <p className="font-semibold mb-0.5">Demo credentials</p>
                <p className="opacity-70">Email: {HINTS[modalRole].email}</p>
                <p className="opacity-70">Password: {HINTS[modalRole].password}</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
