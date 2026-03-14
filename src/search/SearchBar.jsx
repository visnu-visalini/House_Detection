import React, { startTransition, useState } from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search by balcony, luxury, pool, villa, housekeeping...',
  compact = false,
}) {
  const [draft, setDraft] = useState(value || '');

  React.useEffect(() => {
    setDraft(value || '');
  }, [value]);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit?.(draft);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`surface-card flex items-center gap-3 ${compact ? 'px-3 py-3' : 'px-4 py-4 sm:px-5'}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-soft)] text-accent">
        <Search size={18} />
      </div>
      <input
        value={draft}
        onChange={(event) => {
          const nextValue = event.target.value;
          setDraft(nextValue);
          if (onChange) {
            startTransition(() => onChange(nextValue));
          }
        }}
        className="min-w-0 flex-1 border-0 bg-transparent text-base outline-none placeholder:text-[var(--text-muted)]"
        placeholder={placeholder}
      />
      <button type="submit" className="btn-primary px-5 py-2.5 text-sm">
        Search
      </button>
    </form>
  );
}
