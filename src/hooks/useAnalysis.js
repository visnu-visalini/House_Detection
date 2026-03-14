import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockAnalyze } from '../services/mockData';

export function useAnalysis() {
  const { state, dispatch } = useApp();
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  const analyze = async () => {
    if (!state.uploadedImages.length) return;
    dispatch({ type: 'SET_ANALYZING', payload: true });
    setError(null);
    setProgress(0);
    try {
      // Simulate progress
      const interval = setInterval(() => setProgress(p => Math.min(p + 12, 90)), 250);
      const results = await mockAnalyze(state.uploadedImages);
      clearInterval(interval);
      setProgress(100);
      dispatch({ type: 'SET_RESULTS', payload: results });
    } catch (e) {
      setError(e?.message || 'Analysis failed');
    } finally {
      dispatch({ type: 'SET_ANALYZING', payload: false });
    }
  };

  return { analyze, progress, error, isAnalyzing: state.isAnalyzing };
}
