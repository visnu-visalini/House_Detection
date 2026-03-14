import React, { useDeferredValue } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterPanel from '../search/FilterPanel';
import PropertyGrid from '../search/PropertyGrid';
import SearchBar from '../search/SearchBar';
import { useApp } from '../context/AppContext';
import { formatDate } from '../utils/formatters';

export default function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, actions, searchOptions } = useApp();
  const deferredQuery = useDeferredValue(state.search.query);

  React.useEffect(() => {
    const queryParam = searchParams.get('query');
    if (queryParam && queryParam !== state.search.query) {
      actions.updateSearchQuery(queryParam);
    }
  }, [actions, searchParams, state.search.query]);

  React.useEffect(() => {
    actions.runSearch({
      query: deferredQuery,
      filters: state.search.filters,
    });
  }, [actions, deferredQuery, state.properties, state.search.filters]);

  function handleSubmit(query) {
    actions.updateSearchQuery(query);
    setSearchParams(query ? { query } : {});
  }

  return (
    <section className="page-section">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <FilterPanel
          filters={state.search.filters}
          options={searchOptions}
          onChange={actions.updateSearchFilters}
        />
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <p className="eyebrow">Search results</p>
              <h1 className="mt-2 text-3xl font-semibold">
                {state.search.isLoading ? 'Searching...' : `${state.search.results.length} stays found`}
              </h1>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Query: <span className="font-semibold text-[var(--text)]">{state.search.query || 'All listings'}</span>
                {state.search.lastUpdated ? ` · updated ${formatDate(state.search.lastUpdated)}` : ''}
              </p>
            </div>
            <SearchBar
              compact
              value={state.search.query}
              onChange={actions.updateSearchQuery}
              onSubmit={handleSubmit}
            />
          </div>

          <PropertyGrid properties={state.search.results} />
        </div>
      </div>
    </section>
  );
}
