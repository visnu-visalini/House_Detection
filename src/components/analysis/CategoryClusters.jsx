import React from 'react';
import { motion } from 'framer-motion';
import ImageAnalysisCard from './ImageAnalysisCard';
import { roomColor } from '../../utils/helpers';

export default function CategoryClusters({ results }) {
  const grouped = results.reduce((acc, r) => {
    (acc[r.roomType] = acc[r.roomType] || []).push(r);
    return acc;
  }, {});

  return (
    <div className="space-y-10">
      {Object.entries(grouped).map(([room, items]) => (
        <motion.section key={room} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center gap-3 mb-4">
            <span className={`badge border text-sm px-3 py-1 ${roomColor(room)}`}>{room}</span>
            <span className="text-slate-600 text-sm">{items.length} image{items.length > 1 ? 's' : ''}</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {items.map((r, i) => <ImageAnalysisCard key={r.id} result={r} index={i} />)}
          </div>
        </motion.section>
      ))}
    </div>
  );
}
