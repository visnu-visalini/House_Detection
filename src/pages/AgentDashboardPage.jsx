import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, ImagePlus, Sparkles } from 'lucide-react';
import PropertyPreviewCard from '../property/PropertyPreviewCard';
import { useApp } from '../context/AppContext';

export default function AgentDashboardPage() {
  const { state } = useApp();
  const publishedProperty = state.agent.lastPublishedId
    ? state.properties.find((item) => item.id === state.agent.lastPublishedId)
    : null;

  return (
    <>
      <section className="page-section pt-6">
        <div className="surface-card grid gap-6 p-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <div>
              <p className="eyebrow">Agent workspace</p>
              <h1 className="mt-2 text-4xl font-semibold">AI-first publishing dashboard</h1>
              <p className="mt-3 max-w-2xl text-lg text-[var(--text-muted)]">
                Upload property images, let the model infer listing metadata, inspect the AI
                description, and publish to the customer catalog.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/agent/upload" className="btn-primary">
                <ImagePlus size={16} />
                Upload property
              </Link>
              <Link to="/agent/analysis" className="btn-secondary">
                <Sparkles size={16} />
                View analysis
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="surface-soft p-4">
              <p className="text-sm text-[var(--text-muted)]">Catalog size</p>
              <p className="mt-2 text-3xl font-semibold">{state.properties.length}</p>
            </div>
            <div className="surface-soft p-4">
              <p className="text-sm text-[var(--text-muted)]">Upload queue</p>
              <p className="mt-2 text-3xl font-semibold">{state.agent.uploadedFiles.length}</p>
            </div>
            <div className="surface-soft p-4">
              <p className="text-sm text-[var(--text-muted)]">AI items</p>
              <p className="mt-2 text-3xl font-semibold">{state.agent.analysis?.items.length || 0}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="eyebrow">Recent published listing</p>
            <h2 className="mt-2 text-3xl font-semibold">Latest output</h2>
          </div>
          <BarChart3 size={20} className="text-accent" />
        </div>

        {publishedProperty ? (
          <PropertyPreviewCard property={publishedProperty} isPublished />
        ) : (
          <div className="surface-card p-10 text-center">
            <h3 className="text-xl font-semibold">No newly published listing yet</h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Use the upload flow to generate AI analysis and publish the next property.
            </p>
            <Link to="/agent/upload" className="btn-primary mt-6">
              Start upload flow
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
