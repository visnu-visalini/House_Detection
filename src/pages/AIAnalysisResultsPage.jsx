import React from 'react';
import { useNavigate } from 'react-router-dom';
import AIAnalysisCard from '../agent/AIAnalysisCard';
import PropertyInsightsPanel from '../agent/PropertyInsightsPanel';
import PublishListingButton from '../agent/PublishListingButton';
import PropertyPreviewCard from '../property/PropertyPreviewCard';
import { useApp } from '../context/AppContext';
import { buildPublishedProperty } from '../services/mockData';

export default function AIAnalysisResultsPage() {
  const navigate = useNavigate();
  const { state, actions } = useApp();
  const analysis = state.agent.analysis;

  if (!analysis) {
    return (
      <section className="page-section">
        <div className="surface-card p-10 text-center">
          <h1 className="text-2xl font-semibold">No AI analysis available</h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Upload property images first, then run the AI analysis workflow.
          </p>
          <button type="button" onClick={() => navigate('/agent/upload')} className="btn-primary mt-6">
            Go to upload
          </button>
        </div>
      </section>
    );
  }

  const previewProperty = buildPublishedProperty({
    analysis,
    uploadedFiles: state.agent.uploadedFiles,
    agent: state.user,
  });

  async function handlePublish() {
    const property = await actions.publishPropertyDraft();
    navigate(`/property/${property.id}`);
  }

  return (
    <section className="page-section">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div>
            <p className="eyebrow">AI analysis results</p>
            <h1 className="mt-2 text-4xl font-semibold">Automatic property labeling and description</h1>
            <p className="mt-3 text-lg text-[var(--text-muted)]">
              Each image is classified without manual labels, and the listing preview is generated
              from the combined AI summary.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {analysis.items.map((item) => (
              <AIAnalysisCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <PropertyInsightsPanel analysis={analysis} />
          <PropertyPreviewCard property={previewProperty} />
          {state.agent.publishError ? (
            <p className="text-sm text-red-500">{state.agent.publishError}</p>
          ) : null}
          <PublishListingButton
            onPublish={handlePublish}
            isPublishing={state.agent.isPublishing}
            disabled={!analysis.items.length}
          />
        </div>
      </div>
    </section>
  );
}
