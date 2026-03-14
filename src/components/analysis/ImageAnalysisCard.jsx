import React from 'react';
import { motion } from 'framer-motion';
import ConfidenceMeter from './ConfidenceMeter';
import RoomTypeTag from './RoomTypeTag';
import StylePrediction from './StylePrediction';
import { clutterLabel } from '../../utils/helpers';

export default function ImageAnalysisCard({ result, index }) {
  const clutter = clutterLabel(result.clutterScore);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="glass-card overflow-hidden group">
      <div className="relative aspect-video overflow-hidden">
        <img src={result.preview} alt={result.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute bottom-2 left-2 flex gap-1 flex-wrap">
          <RoomTypeTag room={result.roomType} />
          <StylePrediction style={result.style} />
        </div>
      </div>
      <div className="p-4 space-y-3">
        <p className="text-white text-sm font-medium truncate">{result.name}</p>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Clutter</span>
          <span className={`font-semibold ${clutter.color}`}>{clutter.label} ({result.clutterScore}/10)</span>
        </div>
        <ConfidenceMeter value={result.confidence} />
      </div>
    </motion.div>
  );
}
