import React from 'react';

export default function Footer() {
  return (
    <footer className="page-section pb-12 pt-4">
      <div className="surface-card flex flex-col gap-4 px-6 py-6 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-[var(--text)]">StayCanvas</p>
          <p>Airbnb-style discovery with AI-assisted agent publishing.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span>Customer search</span>
          <span>Agent analysis</span>
          <span>Hackathon-ready demo</span>
        </div>
      </div>
    </footer>
  );
}
