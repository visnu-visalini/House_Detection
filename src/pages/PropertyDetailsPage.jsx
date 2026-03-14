import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, Sparkles } from 'lucide-react';
import ImageGallery from '../property/ImageGallery';
import PriceDisplay from '../property/PriceDisplay';
import RatingDisplay from '../property/RatingDisplay';
import { useApp } from '../context/AppContext';

export default function PropertyDetailsPage() {
  const { propertyId } = useParams();
  const { state } = useApp();
  const property = state.properties.find((item) => item.id === propertyId);

  if (!property) {
    return (
      <section className="page-section">
        <div className="surface-card p-10 text-center">
          <h1 className="text-2xl font-semibold">Property not found</h1>
          <Link to="/search" className="btn-primary mt-6">
            Back to search
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <ImageGallery images={property.images} title={property.title} />

        <div className="space-y-6">
          <div className="surface-card space-y-5 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{property.propertyType}</p>
                <h1 className="mt-2 text-3xl font-semibold">{property.title}</h1>
                <p className="mt-3 flex items-center gap-2 text-[var(--text-muted)]">
                  <MapPin size={16} className="text-accent" />
                  {property.location}
                </p>
              </div>
              <RatingDisplay rating={property.rating} reviewCount={property.reviewCount} />
            </div>

            <PriceDisplay price={property.price} billingPeriod={property.billingPeriod} large />

            <p className="text-[var(--text-muted)]">{property.description}</p>
          </div>

          <div className="surface-card p-6">
            <p className="text-lg font-semibold">AI detected amenities</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {property.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-soft)] px-4 py-2 text-sm capitalize"
                >
                  <Sparkles size={14} className="text-accent" />
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          <div className="surface-card p-6">
            <p className="text-lg font-semibold">AI property intelligence</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="surface-soft p-4">
                <p className="text-sm text-[var(--text-muted)]">Room type</p>
                <p className="mt-1 font-semibold">{property.aiSummary.roomType}</p>
              </div>
              <div className="surface-soft p-4">
                <p className="text-sm text-[var(--text-muted)]">Dimensions</p>
                <p className="mt-1 font-semibold">{property.aiSummary.dimensions}</p>
              </div>
              <div className="surface-soft p-4">
                <p className="text-sm text-[var(--text-muted)]">Cleanliness</p>
                <p className="mt-1 font-semibold">{property.aiSummary.cleanliness}</p>
              </div>
              <div className="surface-soft p-4">
                <p className="text-sm text-[var(--text-muted)]">Ventilation</p>
                <p className="mt-1 font-semibold">{property.aiSummary.ventilation}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
