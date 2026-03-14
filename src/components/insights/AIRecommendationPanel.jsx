import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

function buildRecommendations(insights) {
  const recs = [];
  const { roomCounts, avgClutter, avgConfidence } = insights;

  if (avgClutter > 6)
    recs.push({ icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10', text: 'High clutter detected across multiple rooms. Consider decluttering before listing.' });
  else if (avgClutter > 3)
    recs.push({ icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-500/10', text: 'Moderate clutter in some rooms. A quick tidy-up could improve appeal.' });
  else
    recs.push({ icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', text: 'Excellent cleanliness across all rooms — great for listing!' });

  if (!roomCounts['Exterior'])
    recs.push({ icon: TrendingUp, color: 'text-indigo-400', bg: 'bg-indigo-500/10', text: 'No exterior images detected. Adding exterior shots increases buyer interest by 40%.' });

  if (avgConfidence < 80)
    recs.push({ icon: Lightbulb, color: 'text-amber-400', bg: 'bg-amber-500/10', text: 'Some images have lower confidence scores. Better lighting can improve AI accuracy.' });

  return recs;
}

export default function AIRecommendationPanel({ insights }) {
  const recs = buildRecommendations(insights);
  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-5">
        <Lightbulb size={16} className="text-indigo-400" />
        <h3 className="text-white font-semibold">AI Recommendations</h3>
      </div>
      <div className="space-y-3">
        {recs.map((r, i) => {
          const Icon = r.icon;
          return (
            <motion.div key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`flex items-start gap-3 p-3 rounded-xl ${r.bg}`}>
              <Icon size={16} className={`${r.color} mt-0.5 shrink-0`} />
              <p className="text-slate-300 text-sm">{r.text}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
