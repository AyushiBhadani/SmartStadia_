import React from 'react';
import { motion } from 'framer-motion';
import { Play, Volume2, Maximize, MessageSquare, Radio } from 'lucide-react';

export default function LiveStream() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            In-App Live Stream <Radio className="text-danger animate-pulse" size={20} />
          </h2>
          <p className="text-gray-400 text-sm">Watch the match while you wait in queue</p>
        </div>
      </div>

      <div className="glass-panel p-4 md:p-6 rounded-[2rem]">
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-black group shadow-[0_0_30px_rgba(34,211,238,0.2)]">
          {/* Mock Video Stream */}
          <img 
            src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&q=80&w=1200&h=675" 
            alt="Live sport match" 
            className="w-full h-full object-cover opacity-80"
          />
          
          {/* overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"></div>
          
          <div className="absolute top-4 right-4 bg-danger text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-2 shadow-[0_0_10px_rgba(239,68,68,0.8)]">
            <div className="w-2 h-2 bg-white rounded-full animate-ping"></div> LIVE
          </div>
          
          {/* Video Controls (mock) */}
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <div className="flex flex-col gap-3">
              {/* Timeline */}
              <div className="w-full h-1.5 bg-white/30 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-2/3 relative rounded-full"></div>
              </div>
              
              <div className="flex justify-between items-center text-sm font-medium">
                <div className="flex gap-4 items-center">
                  <button className="hover:text-primary transition"><Play size={20} /></button>
                  <button className="hover:text-primary transition"><Volume2 size={20} /></button>
                  <span className="text-white/80">45:12 / 90:00</span>
                </div>
                <button className="hover:text-primary transition"><Maximize size={20} /></button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">Championship Finals</h3>
            <p className="text-gray-400 text-sm">Main Pitch • High Def</p>
          </div>
          <div className="w-full md:w-auto">
            <button className="w-full md:w-auto px-6 py-3 bg-surface hover:bg-white/10 rounded-xl flex items-center justify-center gap-2 font-bold transition">
              <MessageSquare size={18} /> Join Discussion
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
