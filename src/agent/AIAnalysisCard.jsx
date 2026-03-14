import React from 'react';
import { Sparkles } from 'lucide-react';

export default function AIAnalysisCard({ item }) {
  return (
    <div className="surface-card overflow-hidden">
      <img src={item.image} alt={item.name} className="h-44 w-full object-cover" />
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">{item.name}</p>
            <p className="text-xs text-[var(--text-muted)]">{item.roomType}</p>
          </div>
          <span className="rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-semibold text-accent">
            {item.confidence}% confident
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="surface-soft p-3">
            <p className="text-[var(--text-muted)]">Category</p>
            <p className="mt-1 font-semibold">{item.propertyCategory}</p>
          </div>
          <div className="surface-soft p-3">
            <p className="text-[var(--text-muted)]">Dimensions</p>
            <p className="mt-1 font-semibold">{item.dimensions}</p>
          </div>
          <div className="surface-soft p-3">
            <p className="text-[var(--text-muted)]">Cleanliness</p>
            <p className="mt-1 font-semibold">{item.cleanliness}</p>
          </div>
          <div className="surface-soft p-3">
            <p className="text-[var(--text-muted)]">Ventilation</p>
            <p className="mt-1 font-semibold">{item.ventilation}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {item.features.map((feature) => (
            <span
              key={feature}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-medium capitalize"
            >
              <Sparkles size={12} className="text-accent" />
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
