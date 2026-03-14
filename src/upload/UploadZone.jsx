import React from 'react';
import { UploadCloud } from 'lucide-react';

export default function UploadZone({ onSelect, isUploading }) {
  const inputRef = React.useRef(null);

  return (
    <div className="surface-card border-dashed p-8 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-soft)] text-accent">
        <UploadCloud size={26} />
      </div>
      <h2 className="mt-4 text-xl font-semibold">Upload property images</h2>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        Add bedroom, balcony, bathroom, and facade shots. AI will detect labels automatically.
      </p>
      <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className="btn-primary"
        >
          {isUploading ? 'Uploading...' : 'Choose images'}
        </button>
        <span className="text-sm text-[var(--text-muted)]">JPG, PNG up to 10 images</span>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(event) => onSelect?.(Array.from(event.target.files || []))}
      />
    </div>
  );
}
