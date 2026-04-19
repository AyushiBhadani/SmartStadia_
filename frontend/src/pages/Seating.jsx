import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Seating() {
  const [seats, setSeats] = useState([]);

  useEffect(() => {
    fetch('https://smartstadia-225162681933.us-central1.run.app/api/seats')
      .then(res => res.json())
      .then(data => setSeats(data))
      .catch(() => {
        // Fallback dummy data
        setSeats([
          { id: 'A1', row: 'A', number: 1, status: 'occupied' }, // Yellow
          { id: 'A2', row: 'A', number: 2, status: 'reserved' }, // Red
          { id: 'A3', row: 'A', number: 3, status: 'available' }, // Green
          { id: 'A4', row: 'A', number: 4, status: 'available' }, // Green
          { id: 'A5', row: 'A', number: 5, status: 'available' }, // Green
          { id: 'B1', row: 'B', number: 1, status: 'occupied' }, // Yellow
          { id: 'B2', row: 'B', number: 2, status: 'occupied' }, // Yellow
          { id: 'B3', row: 'B', number: 3, status: 'reserved' }, // Red
          { id: 'B4', row: 'B', number: 4, status: 'available' }, // Green
          { id: 'B5', row: 'B', number: 5, status: 'available' }, // Green
        ]);
      });
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'available': return 'bg-success shadow-[0_0_10px_rgba(16,185,129,0.5)]';
      case 'reserved': return 'bg-danger shadow-[0_0_10px_rgba(239,68,68,0.5)]'; // User specifically asked for Red -> Reserved
      case 'occupied': return 'bg-warning shadow-[0_0_10px_rgba(245,158,11,0.5)]'; // Yellow -> Occupied
      default: return 'bg-gray-600';
    }
  };

  const rows = ['A', 'B'];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Live Seating Map</h2>
          <p className="text-textMuted text-sm">Real-time occupancy updates</p>
        </div>
        <div className="flex gap-4 p-3 glass-panel rounded-xl text-sm">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-success shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>Available</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-danger shadow-[0_0_5px_rgba(239,68,68,0.5)]"></div>Reserved</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-warning shadow-[0_0_5px_rgba(245,158,11,0.5)]"></div>Occupied</div>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-3xl flex flex-col justify-center items-center overflow-x-auto min-h-[400px]">
        {/* Pitch / Stage Indicator */}
        <div className="w-64 h-12 border-2 border-white/20 rounded-b-[100px] flex items-center justify-center font-bold tracking-widest text-text/30 mb-12">PITCH</div>
        
        <div className="space-y-6">
          {rows.map(rowLabel => (
            <div key={rowLabel} className="flex items-center gap-4">
              <span className="font-bold text-textMuted w-6 text-right">{rowLabel}</span>
              <div className="flex gap-3">
                {seats.filter(s => s.row === rowLabel).map(seat => (
                  <motion.div 
                    whileHover={{ scale: seat.status === 'available' ? 1.2 : 1 }}
                    key={seat.id} 
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-t-xl rounded-b-md flex items-center justify-center font-bold text-sm cursor-pointer transition ${getStatusColor(seat.status)} ${seat.status === 'available' ? 'hover:bg-success/80' : 'cursor-not-allowed text-text/50'}`}
                    title={`Seat ${seat.id} - ${seat.status}`}
                  >
                    {seat.id}
                  </motion.div>
                ))}
              </div>
              <span className="font-bold text-textMuted w-6 text-left">{rowLabel}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
