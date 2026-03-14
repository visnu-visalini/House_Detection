import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Home, Upload, BarChart2, Search, Lightbulb } from 'lucide-react';

const NAV = [
  { to: '/',         label: 'Home',      icon: Home },
  { to: '/upload',   label: 'Upload',    icon: Upload },
  { to: '/dashboard',label: 'Analysis',  icon: BarChart2 },
  { to: '/insights', label: 'Insights',  icon: Lightbulb },
  { to: '/search',   label: 'Search',    icon: Search },
];

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-6 border-b border-white/10 bg-dark-900/80 backdrop-blur-[12px]">
      <Link to="/" className="flex items-center gap-2 mr-10">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
          <Cpu size={16} className="text-white" />
        </div>
        <span className="font-bold text-white text-lg tracking-tight">PropVision<span className="text-indigo-400"> AI</span></span>
      </Link>
      <div className="flex items-center gap-1 flex-1">
        {NAV.map(({ to, label, icon: Icon }) => {
          const active = pathname === to;
          return (
            <Link key={to} to={to}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
                ${active ? 'bg-indigo-600/20 text-indigo-300' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
              <Icon size={14} />
              {label}
              {active && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-lg" />}
            </Link>
          );
        })}
      </div>
      <Link to="/upload" className="btn-primary text-sm py-2 px-4">Get Started</Link>
    </nav>
  );
}
