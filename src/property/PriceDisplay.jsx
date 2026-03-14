import React from 'react';

export default function PriceDisplay({ price, billingPeriod, large = false }) {
  return (
    <div className={large ? 'text-2xl font-semibold' : 'text-base font-semibold'}>
      Rs {price.toLocaleString('en-IN')}
      <span className="ml-1 text-sm font-medium text-[var(--text-muted)]">
        / {billingPeriod}
      </span>
    </div>
  );
}
