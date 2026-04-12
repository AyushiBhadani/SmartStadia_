import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { motion } from 'framer-motion';
import { Download, Share2 } from 'lucide-react';

export default function Ticketing() {
  const ticketId = "TKT-1002"; // Simulated User 2 ticket

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center mt-8">
      <div className="glass-panel p-8 rounded-[2rem] max-w-sm w-full relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 blur-[50px] rounded-full"></div>
        
        <div className="relative z-10 flex flex-col items-center">
          <h2 className="text-2xl font-bold tracking-tight">VIP Pass</h2>
          <p className="text-gray-400 text-sm mb-6">Sunday, Oct 24 • 19:00 PM</p>
          
          <div className="bg-white p-4 rounded-xl shadow-lg mb-6">
            <QRCode 
              value={`https://smartstadia-225162681933.us-central1.run.app/api/tickets/scan?id=${ticketId}`} 
              size={200}
              fgColor="#0f172a"
              level="M"
            />
          </div>
          
          <p className="font-mono text-xl tracking-widest mb-2 font-bold neon-text">{ticketId}</p>
          <p className="text-sm text-success mb-6 bg-success/10 px-3 py-1 rounded-full font-medium">Valid / Ready for Scan</p>
          
          <div className="w-full space-y-4 pt-4 border-t border-white/10">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Sector</span>
              <span className="font-bold">West Stand</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Row • Seat</span>
              <span className="font-bold">A • 2</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Gate</span>
              <span className="font-bold">B (Express)</span>
            </div>
          </div>
          
          <div className="flex gap-4 mt-8 w-full">
            <button className="flex-1 py-3 px-4 rounded-xl bg-surface hover:bg-white/10 flex items-center justify-center gap-2 transition text-sm font-semibold">
              <Download size={18} /> Save
            </button>
            <button className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] flex items-center justify-center gap-2 transition text-sm font-semibold">
              <Share2 size={18} /> Share
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
