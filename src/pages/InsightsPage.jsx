import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PropertySummary from '../components/insights/PropertySummary';
import { RoomDistributionChart, StyleDistributionChart } from '../components/insights/AnalyticsCharts';
import AIRecommendationPanel from '../components/insights/AIRecommendationPanel';

export default function InsightsPage() {
  const { state } = useApp();
  const { propertyInsights } = state;

  if (!propertyInsights) return (
    <div className="max-w-4xl mx-auto px-6 py-24 text-center">
      <div className="glass-card p-16">
        <Upload size={40} className="text-slate-700 mx-auto mb-4" />
        <h2 className="text-white font-bold text-xl mb-2">No insights available</h2>
        <p className="text-slate-500 mb-6">Analyze property images first to generate insights.</p>
        <Link to="/upload" className="btn-primary">Upload Images</Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Property Intelligence</h1>
            <p className="text-slate-400">AI-generated insights from {propertyInsights.total} images</p>
          </div>
          <div className="flex gap-3">
            <div className="glass-card px-4 py-2 text-center">
              <p className="text-2xl font-bold text-white">{propertyInsights.avgConfidence}%</p>
              <p className="text-xs text-slate-500">Avg Confidence</p>
            </div>
            <div className="glass-card px-4 py-2 text-center">
              <p className="text-2xl font-bold text-white">{propertyInsights.avgClutter}</p>
              <p className="text-xs text-slate-500">Avg Clutter</p>
            </div>
          </div>
        </div>

        {/* Room summary */}
        <section className="mb-10">
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={16} className="text-indigo-400" /> Room Summary
          </h2>
          <PropertySummary insights={propertyInsights} />
        </section>

        {/* Charts */}
        <section className="mb-10">
          <h2 className="text-white font-semibold mb-4">Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RoomDistributionChart roomCounts={propertyInsights.roomCounts} />
            <StyleDistributionChart styleCounts={propertyInsights.styleCounts} />
          </div>
        </section>

        {/* Recommendations */}
        <AIRecommendationPanel insights={propertyInsights} />
      </motion.div>
    </div>
  );
}
