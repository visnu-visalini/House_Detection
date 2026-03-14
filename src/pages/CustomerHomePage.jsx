import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import PropertyGrid from '../search/PropertyGrid';
import SearchBar from '../search/SearchBar';
import { useApp } from '../context/AppContext';

const keywords = ['bathroom', 'balcony', 'housekeeping', 'individual villa', 'luxury', 'pool', 'garden'];

export default function CustomerHomePage() {
  const navigate = useNavigate();
  const { state, actions } = useApp();

  function handleSearch(query) {
    actions.updateSearchQuery(query);
    navigate(`/search?query=${encodeURIComponent(query)}`);
  }

  return (
    <>
      <section className="page-section pt-6">
        <div className="surface-card grid gap-8 overflow-hidden p-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div>
              <p className="eyebrow">Customer search</p>
              <h1 className="mt-2 text-5xl font-semibold tracking-tight">
                Discover homes through amenities, lifestyle fit, and AI signals.
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-[var(--text-muted)]">
                Search by balcony, luxury, pool, garden, housekeeping, or room-specific features
                and explore a card-driven listing experience.
              </p>
            </div>

            <SearchBar
              value={state.search.query}
              onChange={actions.updateSearchQuery}
              onSubmit={handleSearch}
            />

            <div className="flex flex-wrap gap-2">
              {keywords.map((keyword) => (
                <button
                  key={keyword}
                  type="button"
                  onClick={() => handleSearch(keyword)}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2 text-sm capitalize text-[var(--text-muted)] transition hover:border-accent/40 hover:text-[var(--text)]"
                >
                  {keyword}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="surface-soft p-4">
                <MapPin size={18} className="text-accent" />
                <p className="mt-3 font-semibold">Location-aware</p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">Prime neighborhoods and commuting cues.</p>
              </div>
              <div className="surface-soft p-4">
                <Sparkles size={18} className="text-accent" />
                <p className="mt-3 font-semibold">AI amenities</p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">Balcony, ventilation, cleanliness, and features.</p>
              </div>
              <div className="surface-soft p-4">
                <ShieldCheck size={18} className="text-accent" />
                <p className="mt-3 font-semibold">Trusted cards</p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">Ratings, pricing, and polished listing details.</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {state.featuredProperties.slice(0, 2).map((property) => (
              <div key={property.id} className="surface-soft overflow-hidden">
                <img src={property.heroImage} alt={property.title} className="h-48 w-full object-cover" />
                <div className="space-y-2 p-4">
                  <p className="font-semibold">{property.title}</p>
                  <p className="text-sm text-[var(--text-muted)]">{property.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mb-8">
          <p className="eyebrow">Featured stays</p>
          <h2 className="mt-2 text-3xl font-semibold">Browse premium listings</h2>
        </div>
        <PropertyGrid properties={state.featuredProperties} />
      </section>
    </>
  );
}
