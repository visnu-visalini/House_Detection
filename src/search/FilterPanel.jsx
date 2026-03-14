import React from 'react';

const priceOptions = [
  { value: 'all', label: 'Any budget' },
  { value: 'budget', label: 'Under 60k' },
  { value: 'premium', label: '60k to 1L' },
  { value: 'ultra', label: '1L+' },
];

const ratingOptions = [
  { value: 0, label: 'All ratings' },
  { value: 4.6, label: '4.6+' },
  { value: 4.8, label: '4.8+' },
];

export default function FilterPanel({ filters, options, onChange }) {
  return (
    <aside className="surface-card space-y-5 p-5">
      <div>
        <p className="text-sm font-semibold">Property type</p>
        <select
          value={filters.propertyType}
          onChange={(event) => onChange({ propertyType: event.target.value })}
          className="input-base mt-2"
        >
          {options.propertyTypes.map((type) => (
            <option key={type} value={type}>
              {type === 'all' ? 'All types' : type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-sm font-semibold">Budget</p>
        <select
          value={filters.priceRange}
          onChange={(event) => onChange({ priceRange: event.target.value })}
          className="input-base mt-2"
        >
          {priceOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-sm font-semibold">Minimum rating</p>
        <select
          value={filters.minRating}
          onChange={(event) => onChange({ minRating: Number(event.target.value) })}
          className="input-base mt-2"
        >
          {ratingOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-sm font-semibold">AI detected amenity</p>
        <select
          value={filters.amenity}
          onChange={(event) => onChange({ amenity: event.target.value })}
          className="input-base mt-2"
        >
          {options.amenities.map((amenity) => (
            <option key={amenity} value={amenity}>
              {amenity === 'all' ? 'All amenities' : amenity}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
