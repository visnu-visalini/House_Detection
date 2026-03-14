import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, SearchCheck, Sparkles, UploadCloud } from 'lucide-react';
import { Link } from 'react-router-dom';
import PropertyCard from '../property/PropertyCard';
import { useApp } from '../context/AppContext';

const highlights = [
  {
    icon: SearchCheck,
    title: 'Airbnb-style discovery',
    text: 'Search properties by keywords like balcony, pool, villa, luxury, and housekeeping.',
  },
  {
    icon: Sparkles,
    title: 'AI property intelligence',
    text: 'Room type, cleanliness, ventilation, dimensions, and features are generated automatically.',
  },
  {
    icon: UploadCloud,
    title: 'Agent-ready publishing',
    text: 'Upload images, review AI analysis, preview the listing, and publish in one flow.',
  },
];

export default function LandingPage() {
  const { state } = useApp();

  return (
    <>
      <section className="pt-6 page-section">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-7"
          >
            <div className="space-y-3">
              <p className="eyebrow">Modern real-estate SaaS</p>
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
                Find, analyze, and publish premium homes with one AI-powered workflow.
              </h1>
              <p className="max-w-2xl text-lg text-[var(--text-muted)]">
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/customer" className="btn-primary">
                Explore properties
                <ArrowRight size={16} />
              </Link>
              <Link to="/agent" className="btn-secondary">
                Agent dashboard
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.title} className="p-5 surface-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--bg-soft)] text-accent">
                    <item.icon size={18} />
                  </div>
                  <h2 className="mt-4 text-base font-semibold">{item.title}</h2>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="p-5 overflow-hidden surface-card"
          >
            <div className="flex items-center justify-between rounded-[24px] bg-[var(--bg-soft)] px-5 py-4">
              <div>
                <p className="text-sm text-[var(--text-muted)]">Featured launch</p>
                <p className="text-xl font-semibold">{state.featuredProperties[0].title}</p>
              </div>
              <span className="stat-chip">Live demo</span>
            </div>
            <div className="mt-4 overflow-hidden rounded-[24px]">
              <img
                src={state.featuredProperties[0].heroImage}
                alt={state.featuredProperties[0].title}
                className="h-[420px] w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-4 surface-soft">
                <p className="text-sm text-[var(--text-muted)]">Customer mode</p>
                <p className="mt-1 font-semibold">Search, filter, and inspect listings</p>
              </div>
              <div className="p-4 surface-soft">
                <p className="text-sm text-[var(--text-muted)]">Agent mode</p>
                <p className="mt-1 font-semibold">Upload images and auto-publish</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="page-section">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">Featured listings</p>
            <h2 className="mt-2 text-3xl font-semibold">Customer-facing Airbnb card system</h2>
          </div>
          <Link to="/search" className="btn-secondary">
            View all
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {state.featuredProperties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="surface-card grid gap-6 p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="eyebrow">Ready for demo day</p>
            <h2 className="mt-2 text-3xl font-semibold">
              Role-based flows, persistent theme, and API-backed interactions are wired in.
            </h2>
          </div>
          <Link to="/login" className="btn-primary">
            Open login
            <Building2 size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
