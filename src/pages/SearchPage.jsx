import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SmartSearchBar from '../components/search/SmartSearchBar';
import FilterPanel from '../components/search/FilterPanel';
import SearchResults from '../components/search/SearchResults';

const SUGGESTIONS = ['modern bedroom', 'clean kitchen', 'minimalist bathroom', 'industrial living room'];

export default function SearchPage() {
  const { state, dispatch } = useApp();

  if (!state.analysisResults.length) return (
    <div className="max-w-4xl mx-auto px-6 py-24 text-center">
      <div className="glass-card p-16">
        <Upload size={40} className="text-slate-700 mx-auto mb-4" />
        <h2 className="text-white font-bold text-xl mb-2">No images to search</h2>
        <p className="text-slate-500 mb-6">Analyze property images first to enable smart search.</p>
        <Link to="/upload" className="btn-primary">Upload Images</Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Smart Search</h1>
          <p className="text-slate-400">Search your property images using natural language</p>
        </div>

        <SmartSearchBar />

        {/* Quick suggestions */}
        <div className="flex flex-wrap gap-2 mt-3 mb-8">
          {SUGGESTIONS.map(s => (
            <button key={s}
              onClick={() => dispatch({ type: 'SET_SEARCH_QUERY', payload: s })}
              className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-indigo-500/50 transition-colors">
              {s}
            </button>
          ))}
        </div>

        <div className="flex gap-6">
          <aside className="w-56 shrink-0">
            <FilterPanel />
          </aside>
          <div className="flex-1">
            <SearchResults />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
