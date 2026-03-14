import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ImagePreviewGrid from '../upload/ImagePreviewGrid';
import UploadZone from '../upload/UploadZone';

export default function UploadPropertyPage() {
  const navigate = useNavigate();
  const { state, actions } = useApp();
  const [selectedFiles, setSelectedFiles] = React.useState([]);

  async function handleUpload(files) {
    setSelectedFiles(files);
    if (!files.length) return;
    await actions.uploadPropertyImages(files);
  }

  async function handleAnalyze() {
    await actions.analyzePropertyDraft();
    navigate('/agent/analysis');
  }

  return (
    <section className="page-section">
      <div className="space-y-6">
        <div>
          <p className="eyebrow">Upload flow</p>
          <h1 className="mt-2 text-4xl font-semibold">Drop property imagery into the AI workspace</h1>
          <p className="mt-3 text-lg text-[var(--text-muted)]">
            The upload button is connected to the service layer. When the backend is unavailable,
            the UI falls back to local demo assets so the flow still works.
          </p>
        </div>

        <UploadZone onSelect={handleUpload} isUploading={state.agent.isUploading} />

        {state.agent.uploadError ? (
          <p className="text-sm text-red-500">{state.agent.uploadError}</p>
        ) : null}

        {state.agent.isUploading ? (
          <div className="surface-card p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <LoaderCircle size={16} className="animate-spin text-accent" />
                Uploading images
              </span>
              <span>{state.agent.uploadProgress}%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-[var(--bg-soft)]">
              <div
                className="h-2 rounded-full bg-accent transition-all duration-300"
                style={{ width: `${state.agent.uploadProgress}%` }}
              />
            </div>
          </div>
        ) : null}

        <ImagePreviewGrid files={state.agent.uploadedFiles} />

        {state.agent.uploadedFiles.length ? (
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={handleAnalyze} className="btn-primary">
              Run AI analysis
            </button>
            <button type="button" onClick={actions.resetAgentFlow} className="btn-secondary">
              Clear draft
            </button>
          </div>
        ) : selectedFiles.length ? (
          <p className="text-sm text-[var(--text-muted)]">Select files to begin uploading.</p>
        ) : null}
      </div>
    </section>
  );
}
