import { useMemo } from 'react';
import { useApp } from '../context/AppContext';

export function useSearch() {
  const { state, dispatch } = useApp();
  const { analysisResults, searchQuery, activeFilters } = state;

  const results = useMemo(() => {
    let filtered = analysisResults;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(r =>
        r.roomType.toLowerCase().includes(q) ||
        r.style.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q)
      );
    }
    if (activeFilters.roomType) filtered = filtered.filter(r => r.roomType === activeFilters.roomType);
    if (activeFilters.style)    filtered = filtered.filter(r => r.style === activeFilters.style);
    if (activeFilters.minConfidence) filtered = filtered.filter(r => r.confidence >= activeFilters.minConfidence);
    return filtered;
  }, [analysisResults, searchQuery, activeFilters]);

  const setQuery = q => dispatch({ type: 'SET_SEARCH_QUERY', payload: q });
  const setFilters = f => dispatch({ type: 'SET_FILTERS', payload: f });

  return { results, searchQuery, activeFilters, setQuery, setFilters };
}
