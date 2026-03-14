import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useSearch } from '../../hooks/useSearch';

const ROOMS  = ['', 'Bedroom', 'Kitchen', 'Bathroom', 'Living Room', 'Balcony', 'Exterior'];
const STYLES = ['', 'Modern', 'Minimalist', 'Traditional', 'Industrial', 'Scandinavian', 'Bohemian'];

export default function FilterPanel() {
  const { activeFilters, setFilters } = useSearch();
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal size={14} className="text-indigo-400" />
        <span className="text-white text-sm font-semibold">Filters</span>
      </div>
      <div className="space-y-4">
        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">Room Type</label>
          <select value={activeFilters.roomType}
            onChange={e => setFilters({ roomType: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500">
            {ROOMS.map(r => <option key={r} value={r} className="bg-[#1a1a35]">{r || 'All Rooms'}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">Design Style</label>
          <select value={activeFilters.style}
            onChange={e => setFilters({ style: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500">
            {STYLES.map(s => <option key={s} value={s} className="bg-[#1a1a35]">{s || 'All Styles'}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">Min Confidence: {activeFilters.minConfidence}%</label>
          <input type="range" min="0" max="100" step="5"
            value={activeFilters.minConfidence}
            onChange={e => setFilters({ minConfidence: +e.target.value })}
            className="w-full accent-indigo-500" />
        </div>
        <button onClick={() => setFilters({ roomType: '', style: '', minConfidence: 0 })}
          className="w-full text-xs text-slate-500 hover:text-white transition-colors py-1">
          Reset filters
        </button>
      </div>
    </div>
  );
}
