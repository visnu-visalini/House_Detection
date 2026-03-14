import React from 'react';
import { Search, X } from 'lucide-react';
import { useSearch } from '../../hooks/useSearch';

export default function SmartSearchBar() {
  const { searchQuery, setQuery } = useSearch();
  return (
    <div className="relative">
      <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
      <input
        type="text"
        value={searchQuery}
        onChange={e => setQuery(e.target.value)}
        placeholder='Search: "modern bedroom", "clean kitchen"...'
        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-10 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
      />
      {searchQuery && (
        <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
          <X size={14} />
        </button>
      )}
    </div>
  );
}
