import React from 'react';
import { Star } from 'lucide-react';

export default function RatingDisplay({ rating, reviewCount, compact = false }) {
  return (
    <div className={`flex items-center gap-1 text-sm ${compact ? '' : 'font-medium'}`}>
      <Star size={15} className="fill-current text-accent" />
      <span>{rating.toFixed(2)}</span>
      <span className="text-[var(--text-muted)]">({reviewCount})</span>
    </div>
  );
}
