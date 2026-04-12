import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function HeatmapPage() {
  const [zones, setZones] = useState([]);

  useEffect(() => {
    fetch('https://smartstadia-225162681933.us-central1.run.app/api/heatmap')
      .then(res => res.json())
      .then(data => setZones(data))
      .catch(() => {
        setZones([
          { zone: 'North Entrance', density: 85, status: 'high' },
          { zone: 'South Entrance', density: 20, status: 'low' },
          { zone: 'Food Court A', density: 65, status: 'medium' },
          { zone: 'Food Court B', density: 30, status: 'low' },
          { zone: 'Merch Stand', density: 90, status: 'high' },
        ]);
      });
  }, []);

  const getColor = (status) => {
    if (status === 'high') return 'bg-danger/80 border-danger shadow-[0_0_15px_rgba(239,68,68,0.5)]';
    if (status === 'medium') return 'bg-warning/80 border-warning shadow-[0_0_15px_rgba(245,158,11,0.5)]';
    return 'bg-success/80 border-success shadow-[0_0_15px_rgba(16,185,129,0.5)]';
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Crowd Heatmap & Navigation</h2>
          <p className="text-gray-400 text-sm">Real-time congestion tracking</p>
        </div>
        <div className="flex gap-4 p-3 glass-panel rounded-xl text-sm">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-success"></div>Low</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-warning"></div>Medium</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-danger"></div>High</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass-panel p-8 rounded-3xl min-h-[400px] relative flex flex-col justify-center items-center">
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-6 opacity-30 pointer-events-none">
            {/* Grid background styling */}
            <div className="border border-white/20 border-dashed rounded-lg"></div>
            <div className="border border-white/20 border-dashed rounded-lg"></div>
            <div className="border border-white/20 border-dashed rounded-lg"></div>
            <div className="border border-white/20 border-dashed rounded-lg"></div>
            <div className="border border-white/20 border-dashed rounded-lg bg-white/5"></div>
            <div className="border border-white/20 border-dashed rounded-lg"></div>
            <div className="border border-white/20 border-dashed rounded-lg"></div>
            <div className="border border-white/20 border-dashed rounded-lg"></div>
            <div className="border border-white/20 border-dashed rounded-lg"></div>
          </div>

          <div className="relative z-10 w-full max-w-sm flex flex-col gap-4">
            {zones.map((zone, i) => (
              <motion.div 
                key={i} 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className={`p-4 rounded-2xl border backdrop-blur-md flex justify-between items-center ${getColor(zone.status)}`}
              >
                <span className="font-bold">{zone.zone}</span>
                <span className="text-sm font-medium bg-black/30 px-3 py-1 rounded-full">{zone.density}% capacity</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-3xl h-fit">
          <h3 className="text-xl font-bold mb-4">Recommended Routes</h3>
          <div className="space-y-4">
            <div className="p-4 bg-surface rounded-xl border border-white/10 hover:border-success/50 transition cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-success">Route 1: Fast Track</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded-full font-medium">Est. 2 mins</span>
              </div>
              <p className="text-sm text-gray-400">Via South Entrance ➔ Section A ➔ Seat 23</p>
            </div>
            
            <div className="p-4 bg-surface/50 rounded-xl border border-white/5 opacity-50 cursor-not-allowed">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-danger">Route 2: Congested</span>
              </div>
              <p className="text-sm text-gray-400">Via North Entrance (Avoid: High crowd density)</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
