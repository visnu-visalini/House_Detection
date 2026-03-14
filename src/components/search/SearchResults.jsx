import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearch } from '../../hooks/useSearch';
import ImageAnalysisCard from '../analysis/ImageAnalysisCard';
import { SearchX } from 'lucide-react';

export default function SearchResults() {
  const { results, searchQuery } = useSearch();
  if (!results.length) return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <SearchX size={40} className="text-slate-700 mb-3" />
      <p className="text-slate-500">No results found{searchQuery ? ` for "${searchQuery}"` : ''}</p>
    </div>
  );
  return (
    <div>
      <p className="text-slate-500 text-sm mb-4">{results.length} result{results.length > 1 ? 's' : ''}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <AnimatePresence>
          {results.map((r, i) => <ImageAnalysisCard key={r.id} result={r} index={i} />)}
        </AnimatePresence>
      </div>
    </div>
  );
}
