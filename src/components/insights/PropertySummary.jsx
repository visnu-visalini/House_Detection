import React from 'react';
import { motion } from 'framer-motion';
import { BedDouble, UtensilsCrossed, Bath, Sofa, Wind, Building2 } from 'lucide-react';

const ROOM_ICONS = {
  'Bedroom':     { icon: BedDouble,       color: 'text-violet-400', bg: 'bg-violet-500/20' },
  'Kitchen':     { icon: UtensilsCrossed, color: 'text-orange-400', bg: 'bg-orange-500/20' },
  'Bathroom':    { icon: Bath,            color: 'text-cyan-400',   bg: 'bg-cyan-500/20' },
  'Living Room': { icon: Sofa,            color: 'text-emerald-400',bg: 'bg-emerald-500/20' },
  'Balcony':     { icon: Wind,            color: 'text-sky-400',    bg: 'bg-sky-500/20' },
  'Exterior':    { icon: Building2,       color: 'text-amber-400',  bg: 'bg-amber-500/20' },
};

export default function PropertySummary({ insights }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {Object.entries(insights.roomCounts).map(([room, count], i) => {
        const meta = ROOM_ICONS[room] || { icon: Building2, color: 'text-slate-400', bg: 'bg-slate-500/20' };
        const Icon = meta.icon;
        return (
          <motion.div key={room}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-4 flex flex-col items-center gap-2 text-center">
            <div className={`w-10 h-10 rounded-xl ${meta.bg} flex items-center justify-center`}>
              <Icon size={18} className={meta.color} />
            </div>
            <span className="text-2xl font-bold text-white">{count}</span>
            <span className="text-xs text-slate-500">{room}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
