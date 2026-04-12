import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Navigation, Zap, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const statsData = [
  { label: 'Match Starts In', value: '00:45:00', icon: <Clock size={24} className="text-accent" /> },
  { label: 'Gate B Wait', value: '5 mins', icon: <Navigation size={24} className="text-secondary" /> },
  { label: 'Seat Status', value: 'Reserved', icon: <CheckCircle2 size={24} className="text-success" /> },
  { label: 'Weather', value: 'Clear, 24°C', icon: <Zap size={24} className="text-warning" /> },
];

export default function Dashboard() {
  const [queues, setQueues] = useState(null);

  useEffect(() => {
    fetch('https://smartstadia-225162681933.us-central1.run.app/api/queues')
      .then(res => res.json())
      .then(data => setQueues(data))
      .catch(() => {
        // Fallback data
        setQueues({
          gates: [
            { id: 'Gate A', waitTime: 15, status: 'crowded' },
            { id: 'Gate B', waitTime: 4, status: 'clear' }
          ]
        });
      });
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statsData.map((stat, i) => (
          <div key={i} className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center gap-2 hover:bg-white/5 transition">
            {stat.icon}
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{stat.label}</p>
              <p className="text-lg font-bold mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-3xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Smart Queue Suggestions</h3>
            <span className="text-xs font-semibold px-2 py-1 bg-primary/20 text-primary rounded-full">Live</span>
          </div>
          <div className="space-y-4">
            {queues?.gates.map((g, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-surface/50 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${g.waitTime > 10 ? 'bg-danger' : g.waitTime > 5 ? 'bg-warning' : 'bg-success'} shadow-[0_0_8px_currentColor]`}></div>
                  <span className="font-medium">{g.id}</span>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{g.waitTime} <span className="text-xs text-gray-400 font-normal">mins</span></p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-400 mt-4 flex items-center gap-2">
            <ShieldAlert size={16} className="text-accent"/> Suggestion: Route to Gate B to reduce wait time by 11 mins.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-50"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">Beat the Crowd</h3>
            <p className="text-sm text-gray-300">Order your food directly from your seat and pick it up via express lanes with zero waiting time.</p>
          </div>
          <Link to="/food" className="relative z-10 mt-6 md:mt-0 px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-xl font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all text-center">
            Order Food Now
          </Link>
          <img src="https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=400&h=300" alt="Stadium" className="absolute -bottom-10 -right-10 w-48 h-48 opacity-20 object-cover rounded-full group-hover:scale-110 transition duration-700" />
        </div>
      </div>
    </motion.div>
  );
}
