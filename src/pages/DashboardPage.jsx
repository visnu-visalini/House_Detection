import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, LayoutGrid, List } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CategoryClusters from '../components/analysis/CategoryClusters';
import ImageAnalysisCard from '../components/analysis/ImageAnalysisCard';

export default function DashboardPage() {
  const { state } = useApp();
  const { analysisResults } = state;
  const [view, setView] = React.useState('cluster'); // 'cluster' | 'grid'

  if (!analysisResults.length) return (
    <div className="max-w-4xl mx-auto px-6 py-24 text-center">
      <div className="glass-card p-16">
        <Upload size={40} className="text-slate-700 mx-auto mb-4" />
        <h2 className="text-white font-bold text-xl mb-2">No analysis results yet</h2>
        <p className="text-slate-500 mb-6">Upload and analyze property images to see results here.</p>
        <Link to="/upload" className="btn-primary">Upload Images</Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Analysis Results</h1>
            <p className="text-slate-400">{analysisResults.length} images analyzed</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setView('cluster')}
              className={`p-2 rounded-lg transition-colors ${view === 'cluster' ? 'bg-indigo-600/30 text-indigo-300' : 'text-slate-500 hover:text-white'}`}>
              <List size={16} />
            </button>
            <button onClick={() => setView('grid')}
              className={`p-2 rounded-lg transition-colors ${view === 'grid' ? 'bg-indigo-600/30 text-indigo-300' : 'text-slate-500 hover:text-white'}`}>
              <LayoutGrid size={16} />
            </button>
            <Link to="/insights" className="btn-primary text-sm py-2 px-4 ml-2">View Insights</Link>
          </div>
        </div>

        {view === 'cluster'
          ? <CategoryClusters results={analysisResults} />
          : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {analysisResults.map((r, i) => <ImageAnalysisCard key={r.id} result={r} index={i} />)}
            </div>
          )
        }
      </motion.div>
    </div>
  );
}
