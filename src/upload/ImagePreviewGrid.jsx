import React from 'react';

export default function ImagePreviewGrid({ files }) {
  if (!files.length) {
    return null;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {files.map((file) => (
        <div key={file.id} className="surface-card overflow-hidden">
          <img src={file.preview} alt={file.name} className="h-44 w-full object-cover" />
          <div className="p-4">
            <p className="truncate text-sm font-semibold">{file.name}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              {file.status || 'uploaded'}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
