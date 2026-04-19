import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Compass, Target, Map as MapIcon, ShieldAlert, Coffee, DoorOpen, Droplet, UserCheck } from 'lucide-react';

import { toast } from 'react-hot-toast';

export default function HeatmapPage({ user }) {
  const [dots, setDots] = useState([]);
  const [mapMode, setMapMode] = useState('stadium'); // 'google' or 'stadium'
  const [mapError, setMapError] = useState(false);
  const [userLocation, setUserLocation] = useState(null);

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      toast.loading('Acquiring GPS signal...', { id: 'gps' });
      navigator.geolocation.getCurrentPosition(
        (position) => {
          toast.success('Live location found!', { id: 'gps' });
          setUserLocation({ x: 35, y: 65 }); // Simulated relative SVG coordinate
        },
        (error) => {
          toast.error('GPS denied. Showing estimated location.', { id: 'gps' });
          setUserLocation({ x: 45, y: 55 });
        }
      );
    } else {
      toast.error('Geolocation not supported.', { id: 'gps' });
    }
  };

  useEffect(() => {
    // Simulated crowd dots moving around for Digital Twin Fallback/Side-view
    const generateDots = () => {
      const newDots = [];
      for (let i = 0; i < 40; i++) {
        newDots.push({
          id: i,
          x: Math.random() * 80 + 10,
          y: Math.random() * 80 + 10,
          tx: Math.random() * 80 + 10,
          ty: Math.random() * 80 + 10,
          speed: Math.random() * 2 + 1,
          color: Math.random() > 0.8 ? '#ef4444' : Math.random() > 0.5 ? '#f59e0b' : '#10b981'
        });
      }
      setDots(newDots);
    };
    generateDots();

    const interval = setInterval(() => {
      setDots(currentDots => 
        currentDots.map(dot => ({
          ...dot,
          x: dot.tx,
          y: dot.ty,
          tx: Math.random() * 80 + 10,
          ty: Math.random() * 80 + 10,
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <div>
          <h2 className="text-3xl font-black text-text uppercase tracking-tight flex items-center gap-3">
            <Compass className="text-secondary" size={32} /> Navigation & Maps
          </h2>
          <p className="text-textMuted mt-1">Live Stadium Layout, External Routing, & Crowd Simulation</p>
        </div>
        <div className="flex bg-glass-border p-1 rounded-2xl border border-glass-border">
          <button 
            onClick={() => setMapMode('stadium')}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${mapMode === 'stadium' ? 'bg-primary text-white shadow-lg' : 'text-textMuted hover:text-text'}`}
          >
            <MapIcon size={16} /> Stadium Layout
          </button>
          <button 
            onClick={() => setMapMode('google')}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${mapMode === 'google' ? 'bg-primary text-white shadow-lg' : 'text-textMuted hover:text-text'}`}
          >
            <MapPin size={16} /> Real Map
          </button>
        </div>
        
        <button 
          onClick={handleLocateMe}
          className="px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm shadow-[0_10px_20px_rgba(59,130,246,0.3)] hover:scale-105 transition-all flex items-center gap-2 self-start md:self-auto"
        >
          <Target size={18} /> Locate Me
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left Area: Map View */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {mapMode === 'google' ? (
              <motion.div 
                key="google"
                initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                className="glass-panel p-2 rounded-[2.5rem] border border-glass-border relative overflow-hidden flex flex-col h-[500px]"
              >
                 <div className="relative flex-grow w-full h-full bg-surface rounded-[2.2rem] overflow-hidden">
                   {!mapError ? (
                     <iframe 
                       title="Stadium Map"
                       src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.0606825994123!2d-73.99646092329864!3d40.75889497138548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c64a180d%3A0x89b6ccf152d19760!2sMadison%20Square%20Garden!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus" 
                       width="100%" 
                       height="100%" 
                       style={{ border: 0, minHeight: '400px', filter: 'invert(90%) hue-rotate(180deg) contrast(100%)' }} 
                       allowFullScreen="" 
                       loading="lazy" 
                       referrerPolicy="no-referrer-when-downgrade"
                       onError={() => setMapError(true)}
                     ></iframe>
                   ) : (
                     <div className="absolute inset-0 flex items-center justify-center bg-surface/50 text-textMuted flex-col gap-2">
                       <MapPin size={32} className="text-danger" />
                       <p>Map API failed to load. Please use the Digital Twin below.</p>
                     </div>
                   )}
                 </div>
              </motion.div>
            ) : (
              <motion.div 
                key="stadium"
                initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                className="glass-panel p-2 rounded-[2.5rem] border border-glass-border relative overflow-hidden flex items-center justify-center h-[500px]"
              >
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/50 via-background to-background"></div>
                
                {/* Simulated Stadium Map SVG/Container */}
                <div className="relative w-full max-w-2xl aspect-video bg-glass-border border border-glass-border rounded-[3rem] p-4 flex flex-col justify-between items-center overflow-hidden">
                  
                  {/* Field */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 border-2 border-success/30 rounded-lg bg-success/5 flex items-center justify-center">
                    <div className="w-full h-[1px] bg-success/30 absolute"></div>
                    <div className="w-16 h-16 border-2 border-success/30 rounded-full"></div>
                  </div>

                  {/* Zones */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-glass-bg rounded-full text-xs font-bold uppercase tracking-widest text-text">North Stand</div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-glass-bg rounded-full text-xs font-bold uppercase tracking-widest text-text">South Stand</div>
                  
                  {/* Markers */}
                  {/* Gates */}
                  <div className="absolute top-2 left-6 flex items-center gap-1 text-[10px] font-bold text-text bg-surface p-1.5 rounded border border-glass-border"><DoorOpen size={14}/> Gate A</div>
                  <div className="absolute bottom-2 right-6 flex items-center gap-1 text-[10px] font-bold text-text bg-surface p-1.5 rounded border border-glass-border"><DoorOpen size={14}/> Gate B</div>
                  
                  {/* Medical */}
                  <div className="absolute top-1/3 left-6 flex items-center gap-1 text-[10px] font-bold text-danger bg-danger/10 p-1.5 rounded border border-danger/20"><ShieldAlert size={14}/> First Aid</div>
                  <div className="absolute bottom-1/3 right-6 flex items-center gap-1 text-[10px] font-bold text-danger bg-danger/10 p-1.5 rounded border border-danger/20"><ShieldAlert size={14}/> First Aid</div>
                  
                  {/* Food Counters */}
                  <div className="absolute top-6 right-6 flex items-center gap-1 text-[10px] font-bold text-warning bg-warning/10 p-1.5 rounded border border-warning/20"><Coffee size={14}/> Concessions</div>
                  
                  {/* Restrooms */}
                  <div className="absolute bottom-6 left-1/4 flex items-center gap-1 text-[10px] font-bold text-accent bg-accent/10 p-1.5 rounded border border-accent/20"><Droplet size={14}/> Restrooms</div>
                  <div className="absolute top-6 left-1/4 flex items-center gap-1 text-[10px] font-bold text-accent bg-accent/10 p-1.5 rounded border border-accent/20"><Droplet size={14}/> Restrooms</div>

                  {/* Child Pin */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute z-30 flex flex-col items-center"
                    style={{ left: '40%', top: '65%' }}
                  >
                    <div className="bg-secondary px-2 py-0.5 rounded text-[10px] font-bold text-white mb-1 shadow-lg flex items-center gap-1">
                      <UserCheck size={10}/> TOMMY (CHILD)
                    </div>
                    <MapPin className="text-secondary animate-pulse shadow-secondary" size={24} />
                  </motion.div>

                  {/* User Pin */}
                  {user?.seat && !userLocation && (
                     <motion.div 
                       initial={{ scale: 0 }}
                       animate={{ scale: 1 }}
                       className="absolute z-20 flex flex-col items-center"
                       style={{ left: '25%', top: '35%' }}
                     >
                       <div className="bg-primary px-2 py-0.5 rounded text-[10px] font-bold text-white mb-1">YOUR SEAT</div>
                       <MapPin className="text-primary animate-bounce shadow-primary" size={24} />
                     </motion.div>
                  )}

                  {/* Live Location Dot */}
                  {userLocation && (
                    <motion.div 
                      initial={{ scale: 0 }} 
                      animate={{ scale: 1 }} 
                      className="absolute z-50 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
                      style={{ top: `${userLocation.y}%`, left: `${userLocation.x}%` }}
                    >
                      <div className="bg-primary px-2 py-0.5 rounded text-[10px] font-bold text-white mb-1 shadow-lg">YOU</div>
                      <div className="relative flex items-center justify-center">
                        <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)] relative z-10"></div>
                        <div className="w-8 h-8 bg-primary rounded-full absolute animate-ping opacity-75"></div>
                      </div>
                    </motion.div>
                  )}

                  {/* Animated Crowd Dots */}
                  {dots.map(dot => (
                    <motion.div
                      key={dot.id}
                      animate={{ left: `${dot.tx}%`, top: `${dot.ty}%` }}
                      transition={{ duration: dot.speed, ease: "linear" }}
                      className="absolute w-2 h-2 rounded-full z-10 blur-[1px]"
                      style={{ backgroundColor: dot.color, left: `${dot.x}%`, top: `${dot.y}%` }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Area */}
        <div className="flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-3xl h-fit border border-glass-border">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-text"><Navigation className="text-secondary" /> Smart Routing</h3>
            <div className="space-y-4">
              <motion.div whileHover={{ scale: 1.02 }} className="p-4 bg-success/10 rounded-2xl border border-success/30 hover:border-success transition cursor-pointer relative overflow-hidden group">
                <div className="absolute inset-0 bg-success/5 transform -translate-x-full group-hover:translate-x-0 transition duration-500"></div>
                <div className="relative z-10 flex items-center justify-between mb-2">
                  <span className="font-bold text-success flex items-center gap-2"><Target size={16} /> Fast Track Route</span>
                  <span className="text-[10px] px-2 py-1 bg-success/20 text-success rounded-full font-black uppercase tracking-widest">Est. 2 mins</span>
                </div>
                <p className="text-sm text-textMuted relative z-10">Via Main Concourse ➔ Sector {user?.zone} ➔ Seat {user?.seat}</p>
              </motion.div>
              
              <div className="p-4 bg-surface/50 rounded-2xl border border-glass-border opacity-60 cursor-not-allowed">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-danger">Congested Route</span>
                </div>
                <p className="text-sm text-textMuted">Via Gate B (Avoid: High crowd density detected)</p>
              </div>

              <motion.div whileHover={{ scale: 1.02 }} className="p-4 bg-accent/10 rounded-2xl border border-accent/30 hover:border-accent transition cursor-pointer relative overflow-hidden group">
                <div className="absolute inset-0 bg-accent/5 transform -translate-x-full group-hover:translate-x-0 transition duration-500"></div>
                <div className="relative z-10 flex items-center justify-between mb-2">
                  <span className="font-bold text-accent flex items-center gap-2"><Droplet size={16} /> Nearest Restroom</span>
                  <span className="text-[10px] px-2 py-1 bg-accent/20 text-accent rounded-full font-black uppercase tracking-widest">Est. 1 min</span>
                </div>
                <p className="text-sm text-textMuted relative z-10">Via South Corridor ➔ Block D</p>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className="p-4 bg-secondary/10 rounded-2xl border border-secondary/30 hover:border-secondary transition cursor-pointer relative overflow-hidden group">
                <div className="absolute inset-0 bg-secondary/5 transform -translate-x-full group-hover:translate-x-0 transition duration-500"></div>
                <div className="relative z-10 flex items-center justify-between mb-2">
                  <span className="font-bold text-secondary flex items-center gap-2"><UserCheck size={16} /> Locate Child (Tommy)</span>
                  <span className="text-[10px] px-2 py-1 bg-secondary/20 text-secondary rounded-full font-black uppercase tracking-widest">Est. 3 mins</span>
                </div>
                <p className="text-sm text-textMuted relative z-10">Child is currently near Concessions (South Stand)</p>
              </motion.div>
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-3xl flex-grow border border-glass-border flex flex-col gap-4">
             <h4 className="font-bold text-text flex items-center gap-2"><MapPin size={18} className="text-primary"/> Map Legend</h4>
             <div className="flex flex-col gap-3">
               <div className="flex items-center gap-3 text-sm text-textMuted"><div className="w-3 h-3 rounded-full bg-success"></div> Low Crowd Density</div>
               <div className="flex items-center gap-3 text-sm text-textMuted"><div className="w-3 h-3 rounded-full bg-warning"></div> Moderate Traffic</div>
               <div className="flex items-center gap-3 text-sm text-textMuted"><div className="w-3 h-3 rounded-full bg-danger"></div> High Congestion Zone</div>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
