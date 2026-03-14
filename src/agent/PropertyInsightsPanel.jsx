import React from 'react';

export default function PropertyInsightsPanel({ analysis }) {
  return (
    <div className="surface-card space-y-5 p-6">
      <div>
        <p className="eyebrow">AI summary</p>
        <h2 className="mt-2 text-2xl font-semibold">{analysis.summary.propertyCategory}</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{analysis.generatedDescription}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="surface-soft p-4">
          <p className="text-sm text-[var(--text-muted)]">Room type</p>
          <p className="mt-1 font-semibold">{analysis.summary.roomType}</p>
        </div>
        <div className="surface-soft p-4">
          <p className="text-sm text-[var(--text-muted)]">Estimated dimensions</p>
          <p className="mt-1 font-semibold">{analysis.summary.dimensions}</p>
        </div>
        <div className="surface-soft p-4">
          <p className="text-sm text-[var(--text-muted)]">Cleanliness</p>
          <p className="mt-1 font-semibold">{analysis.summary.cleanliness}</p>
        </div>
        <div className="surface-soft p-4">
          <p className="text-sm text-[var(--text-muted)]">Ventilation</p>
          <p className="mt-1 font-semibold">{analysis.summary.ventilation}</p>
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold">Detected features</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {analysis.summary.features.map((feature) => (
            <span
              key={feature}
              className="rounded-full bg-[var(--bg-soft)] px-3 py-1 text-sm capitalize text-[var(--text-muted)]"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
