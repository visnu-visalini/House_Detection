import React from 'react';
import { Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="px-6 py-8 mt-20 border-t border-white/10">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-6 h-6 bg-indigo-600 rounded">
            <Cpu size={12} className="text-white" />
          </div>
          <span className="text-sm text-slate-400">P</span>
        </div>
        <p className="text-xs text-slate-600"></p>
      </div>
    </footer>
  );
}
