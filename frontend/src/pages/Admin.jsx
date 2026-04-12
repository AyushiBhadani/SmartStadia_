import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function Admin() {
  const [stats, setStats] = useState({ totalSeats: 100, occupiedSeats: 25, occupancyRate: "25.0", totalOrders: 10, revenue: "150.50" });

  useEffect(() => {
    fetch('https://smartstadia-225162681933.us-central1.run.app/api/admin/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(() => console.log('Using default mock stats'));
  }, []);

  const doughnutData = {
    labels: ['Occupied', 'Available'],
    datasets: [{
      data: [stats.occupiedSeats, stats.totalSeats - stats.occupiedSeats],
      backgroundColor: ['#22d3ee', '#1e293b'],
      borderColor: ['#22d3ee', '#1e3a8a'],
      borderWidth: 1,
    }]
  };

  const barData = {
    labels: ['18:00', '18:15', '18:30', '18:45', '19:00'],
    datasets: [{
      label: 'Food Orders',
      data: [2, 5, parseInt(stats.totalOrders), 3, 1],
      backgroundColor: '#3b82f6',
      borderRadius: 4,
    }]
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>
        <p className="text-gray-400 text-sm">System Overview & Controls</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-2xl flex flex-col items-center">
          <p className="text-xs text-gray-400">Total Revenue</p>
          <p className="text-xl font-bold text-success">${stats.revenue}</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl flex flex-col items-center">
          <p className="text-xs text-gray-400">Occupancy Rate</p>
          <p className="text-xl font-bold text-accent">{stats.occupancyRate}%</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl flex flex-col items-center">
          <p className="text-xs text-gray-400">Active Orders</p>
          <p className="text-xl font-bold text-primary">{stats.totalOrders}</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl flex flex-col items-center">
          <p className="text-xs text-gray-400">System Status</p>
          <p className="text-xl font-bold text-success">Healthy</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-3xl">
          <h3 className="font-bold text-lg mb-4">Seat Occupancy</h3>
          <div className="w-48 h-48 mx-auto">
            <Doughnut data={doughnutData} options={{ plugins: { legend: { position: 'bottom', labels: { color: 'white' } } }, cutout: '70%' }} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-3xl">
          <h3 className="font-bold text-lg mb-4">Orders Over Time</h3>
          <div className="h-48 w-full mt-4">
            <Bar data={barData} options={{ maintainAspectRatio: false, scales: { y: { beginAtZero: true, grid: { color: '#ffffff10' }, ticks: { color: '#9ca3af' } }, x: { grid: { display: false }, ticks: { color: '#9ca3af' } } }, plugins: { legend: { display: false } } }} />
          </div>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-3xl">
        <h3 className="font-bold text-lg mb-4">Quick Controls</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-primary/20 hover:bg-primary/30 border border-primary/50 text-white rounded-xl font-bold transition">Send Announcement</button>
          <button className="p-4 bg-danger/20 hover:bg-danger/30 border border-danger/50 text-white rounded-xl font-bold transition">Trigger Emergency Alert</button>
          <button className="p-4 bg-surface hover:bg-white/10 text-white rounded-xl border border-white/10 font-bold transition">Manage Food Inventory</button>
        </div>
      </div>
    </motion.div>
  );
}
