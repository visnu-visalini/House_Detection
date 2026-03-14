import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Trash2 } from 'lucide-react';
import DragDropUploader from '../components/upload/DragDropUploader';
import ImagePreviewGrid from '../components/upload/ImagePreviewGrid';
import { useApp } from '../context/AppContext';
import { useAnalysis } from '../hooks/useAnalysis';

export default function UploadPage() {
  const { state, dispatch } = useApp();
  const { analyze, progress, isAnalyzing } = useAnalysis();
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    await analyze();
    navigate('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Upload Property Images</h1>
          <p className="text-slate-400">Drag and drop your property photos to begin AI analysis</p>
        </div>

        <DragDropUploader />
        <ImagePreviewGrid />

        {state.uploadedImages.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 space-y-4">
            {isAnalyzing && (
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-2">
                  <span className="flex items-center gap-1.5">
                    <Cpu size={12} className="text-indigo-400 animate-spin" /> Analyzing with AI...
                  </span>
                  <span>{progress}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full"
                    style={{ boxShadow: '0 0 12px rgba(99,102,241,0.6)' }}
                  />
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <button onClick={handleAnalyze} disabled={isAnalyzing} className="btn-primary flex items-center gap-2 flex-1 justify-center">
                {isAnalyzing ? (
                  <><Cpu size={16} className="animate-spin" /> Analyzing...</>
                ) : (
                  <><Cpu size={16} /> Analyze with AI</>
                )}
              </button>
              <button onClick={() => dispatch({ type: 'RESET' })} className="btn-ghost flex items-center gap-2">
                <Trash2 size={14} /> Clear
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
