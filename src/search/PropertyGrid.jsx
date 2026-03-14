import React from 'react';
import PropertyCard from '../property/PropertyCard';

export default function PropertyGrid({ properties }) {
  if (!properties.length) {
    return (
      <div className="surface-card p-10 text-center">
        <p className="text-lg font-semibold">No properties matched this search.</p>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Try another amenity, location, or price range.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {properties.map((property, index) => (
        <PropertyCard key={property.id} property={property} index={index} />
      ))}
    </div>
  );
}
