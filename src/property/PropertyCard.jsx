import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import RatingDisplay from './RatingDisplay';
import PriceDisplay from './PriceDisplay';

export default function PropertyCard({ property, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="overflow-hidden"
    >
      <Link to={`/property/${property.id}`} className="block">
        <div className="surface-card overflow-hidden">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={property.heroImage}
              alt={property.title}
              className="h-full w-full object-cover transition duration-500 hover:scale-105"
            />
            <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900">
              {property.propertyType}
            </div>
          </div>

          <div className="space-y-4 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold">{property.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{property.location}</p>
              </div>
              <RatingDisplay rating={property.rating} reviewCount={property.reviewCount} compact />
            </div>

            <p className="line-clamp-2 text-sm text-[var(--text-muted)]">{property.description}</p>

            <div className="flex flex-wrap gap-2">
              {property.amenities.slice(0, 3).map((amenity) => (
                <span
                  key={amenity}
                  className="rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-medium capitalize text-[var(--text-muted)]"
                >
                  {amenity}
                </span>
              ))}
            </div>

            <PriceDisplay price={property.price} billingPeriod={property.billingPeriod} />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
