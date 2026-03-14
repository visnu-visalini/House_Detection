import React from 'react';

export default function PublishListingButton({ onPublish, isPublishing, disabled }) {
  return (
    <button
      type="button"
      onClick={onPublish}
      disabled={disabled || isPublishing}
      className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isPublishing ? 'Publishing listing...' : 'Publish listing'}
    </button>
  );
}
