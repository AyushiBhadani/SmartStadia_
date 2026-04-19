import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement } from 'chart.js';
import { Doughnut, Bar, Line } from 'react-chartjs-2';
import { ShieldAlert, MapPin, Megaphone, AlertOctagon, CheckCircle2, Radio, BellRing, Settings, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement);

export default function Admin() {
  const [stats, setStats] = useState({ totalSeats: 100, occupiedSeats: 45, occupancyRate: "45.0", totalOrders: 18, revenue: "250.50" });
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);
  const [incidents, setIncidents] = useState([
    { id: 'INC-001', type: 'fire', location: 'Gate B', status: 'active', time: '10 mins ago' },
    { id: 'INC-002', type: 'medical', location: 'Sector A', status: 'resolved', time: '1 hr ago' },
  ]);
  const [helpRequests, setHelpRequests] = useState([
    { id: 'HLP-8924', type: 'seat', location: 'Seat B1', status: 'pending' },
    { id: 'HLP-8925', type: 'lost', location: 'Concourse 1', status: 'pending' },
  ]);

  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [broadcastMessage, setBroadcastMessage] = useState('');
  
  const [showBlockZoneModal, setShowBlockZoneModal] = useState(false);
  const [selectedZone, setSelectedZone] = useState('Gate B');

  const handleBroadcast = () => {
    if(!broadcastMessage.trim()) return;
    toast.success('Broadcast sent to all active devices!', { icon: '📢' });
    setBroadcastMessage('');
    setShowBroadcastModal(false);
  };

  const handleBlockZone = () => {
    toast.success(`${selectedZone} has been blocked. Attendees are being redirected.`, { icon: '🚧' });
    setShowBlockZoneModal(false);
  };

  const toggleEmergency = () => {
    setIsEmergencyMode(!isEmergencyMode);
  };

  const lineData = {
    labels: ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30'],
    datasets: [
      {
        label: 'Crowd Density',
        data: [20, 35, 60, 85, 95, 90],
        borderColor: '#22d3ee',
        backgroundColor: 'rgba(34, 211, 238, 0.2)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-black uppercase flex items-center gap-3 text-text">
            <Radio size={28} className={isEmergencyMode ? "text-danger animate-ping" : "text-accent"} />
            Command Center
          </h2>
          <p className="text-textMuted mt-1">Live Stadium Coordination & Admin Actions</p>
        </div>
        <div className={`px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest flex items-center gap-2 ${isEmergencyMode ? 'bg-danger text-text' : 'bg-success/20 text-success'}`}>
          {isEmergencyMode ? <><AlertOctagon size={16} /> Emergency Active</> : <><CheckCircle2 size={16} /> All Systems Nominal</>}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-success">
          <p className="text-[10px] text-textMuted font-bold uppercase tracking-widest">Total Revenue</p>
          <p className="text-2xl font-black text-text mt-1">${stats.revenue}</p>
        </div>
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-accent">
          <p className="text-[10px] text-textMuted font-bold uppercase tracking-widest">Occupancy</p>
          <p className="text-2xl font-black text-text mt-1">{stats.occupancyRate}%</p>
        </div>
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-primary">
          <p className="text-[10px] text-textMuted font-bold uppercase tracking-widest">Active Orders</p>
          <p className="text-2xl font-black text-text mt-1">{stats.totalOrders}</p>
        </div>
        <div className="glass-panel p-5 rounded-2xl border-l-4 border-warning">
          <p className="text-[10px] text-textMuted font-bold uppercase tracking-widest">Help Requests</p>
          <p className="text-2xl font-black text-text mt-1">{helpRequests.length}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column: Charts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 rounded-3xl">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2"><MapPin size={20} className="text-accent" /> Live Incident Mapping</h3>
            {/* Simulated Digital Twin / Incident Map */}
            <div className="relative w-full h-64 bg-surface rounded-2xl border border-glass-border overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/40 via-surface to-background"></div>
              
              {/* Stadium outline */}
              <div className="relative w-48 h-32 border-2 border-accent/30 rounded-full flex items-center justify-center">
                <div className="w-32 h-16 border border-white/20 rounded-full"></div>
                {/* Incident Markers */}
                {isEmergencyMode && (
                  <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="absolute top-0 right-0 w-4 h-4 bg-danger rounded-full shadow-[0_0_15px_#ef4444] animate-pulse"
                    title="Fire Alert - Gate B"
                  />
                )}
                <div className="absolute bottom-4 left-4 w-3 h-3 bg-warning rounded-full shadow-[0_0_10px_#f59e0b] animate-ping" title="Help Request - Sector A" />
              </div>

              <div className="absolute bottom-4 left-4 flex gap-3 text-[10px] font-bold text-textMuted uppercase">
                <span className="flex items-center gap-1"><div className="w-2 h-2 bg-danger rounded-full"></div> Critical</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 bg-warning rounded-full"></div> Warning</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl">
            <h3 className="font-bold text-lg mb-4">Crowd Trend Analytics</h3>
            <div className="h-48 w-full mt-4">
              <Line data={lineData} options={{ maintainAspectRatio: false, scales: { y: { beginAtZero: true, grid: { color: '#ffffff10' } }, x: { grid: { display: false } } }, plugins: { legend: { display: false } } }} />
            </div>
          </div>
        </div>

        {/* Right Column: Controls & Lists */}
        <div className="space-y-6">
          <div className={`glass-panel p-6 rounded-3xl border-2 transition-all ${isEmergencyMode ? 'border-danger bg-danger/5' : 'border-glass-border'}`}>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Settings size={20} /> Admin Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={toggleEmergency}
                className={`w-full p-4 rounded-xl font-bold flex items-center justify-center gap-2 transition ${isEmergencyMode ? 'bg-danger text-text shadow-[0_0_20px_#ef4444]' : 'bg-glass-border border border-glass-border hover:bg-danger/20 hover:border-danger hover:text-danger'}`}
              >
                <ShieldAlert size={20} />
                {isEmergencyMode ? 'DEACTIVATE EMERGENCY MODE' : 'ACTIVATE EMERGENCY MODE'}
              </button>
              
              <button 
                onClick={() => setShowBroadcastModal(true)}
                className="w-full p-4 rounded-xl bg-accent hover:bg-accent/90 text-background font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-accent/20"
              >
                <Megaphone size={20} /> Broadcast Message
              </button>

              <button 
                onClick={() => setShowBlockZoneModal(true)}
                className="w-full p-4 rounded-xl bg-glass-border border border-glass-border hover:bg-glass-bg text-text font-bold flex items-center justify-center gap-2 transition"
              >
                Block Zones & Redirect
              </button>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><BellRing size={20} className="text-warning" /> Active Help Requests</h3>
            <div className="space-y-3">
              {helpRequests.map((req) => (
                <div key={req.id} className="p-3 rounded-xl bg-glass-border border border-glass-border flex justify-between items-center">
                  <div>
                    <p className="font-bold text-text text-sm">{req.id}</p>
                    <p className="text-[10px] text-textMuted uppercase">{req.type} • {req.location}</p>
                  </div>
                  <button className="px-3 py-1 bg-success/20 text-success rounded-lg text-xs font-bold hover:bg-success/30 transition">Resolve</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Broadcast Modal */}
      <AnimatePresence>
        {showBroadcastModal && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="glass-panel p-6 rounded-3xl w-full max-w-lg border border-glass-border relative shadow-2xl"
            >
              <button aria-label="Close Broadcast Modal" onClick={() => setShowBroadcastModal(false)} className="absolute top-4 right-4 text-textMuted hover:text-text transition"><X size={24} aria-hidden="true" /></button>
              <h3 className="text-2xl font-black flex items-center gap-2 mb-4"><Megaphone className="text-accent" aria-hidden="true" /> System Broadcast</h3>
              <p className="text-textMuted mb-4">Send a push notification and in-app alert to all connected attendee devices.</p>
              <textarea 
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                className="w-full bg-surface border border-glass-border rounded-xl p-4 min-h-[120px] text-text focus:outline-none focus:border-accent mb-4"
                placeholder="e.g. Please avoid Gate B due to heavy congestion."
              />
              <div className="flex justify-end gap-3">
                <button onClick={() => setShowBroadcastModal(false)} className="px-6 py-3 rounded-xl font-bold text-textMuted hover:bg-surface transition">Cancel</button>
                <button onClick={handleBroadcast} disabled={!broadcastMessage.trim()} className="px-6 py-3 rounded-xl bg-accent hover:bg-accent/90 text-background font-black transition disabled:opacity-50">Send Alert</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Block Zones Modal */}
      <AnimatePresence>
        {showBlockZoneModal && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="glass-panel p-6 rounded-3xl w-full max-w-lg border border-glass-border relative shadow-2xl"
            >
              <button aria-label="Close Block Zone Modal" onClick={() => setShowBlockZoneModal(false)} className="absolute top-4 right-4 text-textMuted hover:text-text transition"><X size={24} aria-hidden="true" /></button>
              <h3 className="text-2xl font-black flex items-center gap-2 mb-4"><AlertOctagon className="text-warning" aria-hidden="true" /> Block Zone & Redirect</h3>
              <p className="text-textMuted mb-6">Select a zone to immediately lock down. The routing engine will recalculate safe paths for all attendees.</p>
              
              <div className="space-y-3 mb-6">
                {['Gate A', 'Gate B', 'Sector 1', 'Main Concourse', 'Food Court South'].map(zone => (
                  <label key={zone} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition ${selectedZone === zone ? 'border-warning bg-warning/10' : 'border-glass-border bg-surface/50 hover:bg-surface'}`}>
                    <input type="radio" name="zone" value={zone} checked={selectedZone === zone} onChange={(e) => setSelectedZone(e.target.value)} className="hidden" />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedZone === zone ? 'border-warning' : 'border-textMuted'}`}>
                      {selectedZone === zone && <div className="w-2.5 h-2.5 rounded-full bg-warning"></div>}
                    </div>
                    <span className="font-bold">{zone}</span>
                  </label>
                ))}
              </div>

              <div className="flex justify-end gap-3">
                <button onClick={() => setShowBlockZoneModal(false)} className="px-6 py-3 rounded-xl font-bold text-textMuted hover:bg-surface transition">Cancel</button>
                <button onClick={handleBlockZone} className="px-6 py-3 rounded-xl bg-warning hover:bg-warning/90 text-background font-black transition shadow-[0_0_15px_rgba(245,158,11,0.3)]">Execute Blockade</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
