import React from 'react';
import { Link } from 'react-router-dom';
import PriceDisplay from './PriceDisplay';
import RatingDisplay from './RatingDisplay';

export default function PropertyPreviewCard({ property, isPublished = false }) {
  return (
    <div className="surface-card overflow-hidden">
      <img src={property.heroImage} alt={property.title} className="h-56 w-full object-cover" />
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">{property.title}</h3>
            <p className="text-sm text-[var(--text-muted)]">{property.location}</p>
          </div>
          <RatingDisplay rating={property.rating} reviewCount={property.reviewCount} compact />
        </div>
        <p className="text-sm text-[var(--text-muted)]">{property.description}</p>
        <div className="flex flex-wrap gap-2">
          {property.amenities.map((amenity) => (
            <span key={amenity} className="rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs capitalize">
              {amenity}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between gap-4">
          <PriceDisplay price={property.price} billingPeriod={property.billingPeriod} />
          {isPublished ? (
            <Link to={`/property/${property.id}`} className="btn-secondary px-4 py-2 text-sm">
              View listing
            </Link>
          ) : (
            <span className="text-sm text-[var(--text-muted)]">Draft preview</span>
          )}
        </div>
      </div>
    </div>
  );
}
