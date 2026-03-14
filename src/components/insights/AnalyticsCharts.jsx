import React from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const PALETTE = ['#6366f1','#22d3ee','#f59e0b','#10b981','#f43f5e','#a78bfa'];

const chartDefaults = {
  plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } },
};

export function RoomDistributionChart({ roomCounts }) {
  const labels = Object.keys(roomCounts);
  const data = {
    labels,
    datasets: [{ data: Object.values(roomCounts), backgroundColor: PALETTE, borderWidth: 0 }],
  };
  return (
    <div className="glass-card p-5">
      <h3 className="text-white font-semibold mb-4 text-sm">Room Distribution</h3>
      <Doughnut data={data} options={{ ...chartDefaults, cutout: '65%' }} />
    </div>
  );
}

export function StyleDistributionChart({ styleCounts }) {
  const labels = Object.keys(styleCounts);
  const data = {
    labels,
    datasets: [{
      label: 'Count',
      data: Object.values(styleCounts),
      backgroundColor: PALETTE,
      borderRadius: 6,
      borderWidth: 0,
    }],
  };
  const options = {
    ...chartDefaults,
    scales: {
      x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } },
    },
  };
  return (
    <div className="glass-card p-5">
      <h3 className="text-white font-semibold mb-4 text-sm">Design Style Distribution</h3>
      <Bar data={data} options={options} />
    </div>
  );
}
