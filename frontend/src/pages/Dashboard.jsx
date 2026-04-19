import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Navigation, Zap, ShieldAlert, CheckCircle2, MapPin, Coffee, Users, MessageSquare, BarChart3, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard({ user }) {
  const [queues, setQueues] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Poll States
  const [teamVote, setTeamVote] = useState(null);
  const [durationVote, setDurationVote] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch('http://localhost:5000/api/queues')
      .then(res => res.json())
      .then(data => setQueues(data))
      .catch(() => {
        setQueues({
          gates: [
            { id: 'Gate A', waitTime: 12, status: 'crowded' },
            { id: 'Gate B', waitTime: 3, status: 'clear' },
            { id: 'Gate C', waitTime: 7, status: 'moderate' }
          ]
        });
      });
  }, []);

  const statsData = [
    { label: 'Gate Wait', value: `${queues?.gates.find(g => g.id === user.gate)?.waitTime || 5} min`, icon: <Navigation size={22} className="text-secondary" /> },
    { label: 'Your Seat', value: user.seat, icon: <CheckCircle2 size={22} className="text-success" /> },
    { label: 'Event Time', value: '19:00', icon: <Clock size={22} className="text-accent" /> },
    { label: 'Match Density', value: 'High', icon: <Users size={22} className="text-warning" /> },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="space-y-8 pb-12"
    >
      {/* Dynamic Welcome & Time */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-text uppercase tracking-tight">Match Day Overview</h1>
          <p className="text-textMuted mt-1 flex items-center gap-2">
            <MapPin size={16} className="text-primary" /> Sector {user.zone} • {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-success px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-background animate-pulse">Live Stadium Feed</div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {statsData.map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-5 rounded-3xl flex flex-col items-center text-center gap-3 group hover:border-accent/30 transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="p-3 bg-glass-border rounded-2xl group-hover:bg-accent/10 transition-colors">
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] text-textMuted font-bold uppercase tracking-[0.2em]">{stat.label}</p>
              <p className="text-xl font-black mt-0.5 text-text">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
        <Link to="/seating" className="flex items-center gap-2 px-6 py-3 bg-glass-border hover:bg-glass-bg border border-glass-border rounded-2xl whitespace-nowrap transition group">
          <Navigation size={18} className="text-primary group-hover:text-accent transition" />
          <span className="font-bold text-sm">View Seat</span>
        </Link>
        <Link to="/map" className="flex items-center gap-2 px-6 py-3 bg-glass-border hover:bg-glass-bg border border-glass-border rounded-2xl whitespace-nowrap transition group">
          <Users size={18} className="text-secondary group-hover:text-accent transition" />
          <span className="font-bold text-sm">Check Crowd</span>
        </Link>
        <Link to="/food" className="flex items-center gap-2 px-6 py-3 bg-glass-border hover:bg-glass-bg border border-glass-border rounded-2xl whitespace-nowrap transition group">
          <Coffee size={18} className="text-accent group-hover:text-primary transition" />
          <span className="font-bold text-sm">Order Food</span>
        </Link>
        <Link to="/feedback" className="flex items-center gap-2 px-6 py-3 bg-glass-border hover:bg-glass-bg border border-glass-border rounded-2xl whitespace-nowrap transition group">
          <MessageSquare size={18} className="text-warning group-hover:text-accent transition" />
          <span className="font-bold text-sm">Feedback</span>
        </Link>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="glass-panel rounded-[2.5rem] p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[80px] rounded-full"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-black text-text">SMART ENTRY</h3>
                  <p className="text-sm text-textMuted">Gate wait times at {user.gate}</p>
                </div>
                <button className="p-2 bg-glass-border rounded-xl hover:bg-glass-bg transition border border-glass-border">
                  <Navigation size={20} className="text-accent" />
                </button>
              </div>

              <div className="space-y-4">
                {queues?.gates.map((g, i) => (
                  <div key={i} className={`flex items-center justify-between p-5 rounded-2xl border ${g.id === user.gate ? 'bg-primary/10 border-primary/50' : 'bg-glass-border border-glass-border'}`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-3.5 h-3.5 rounded-full ${g.waitTime > 10 ? 'bg-danger shadow-[0_0_10px_#ef4444]' : g.waitTime > 5 ? 'bg-warning shadow-[0_0_10px_#f59e0b]' : 'bg-success shadow-[0_0_10px_#10b981]'}`}></div>
                      <div>
                        <span className="font-bold text-lg text-text">{g.id}</span>
                        {g.id === user.gate && <p className="text-[10px] font-bold text-primary uppercase">Your Assigned Gate</p>}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-2xl text-text">{g.waitTime} <span className="text-[10px] text-textMuted font-bold uppercase tracking-widest ml-1">mins</span></p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-accent/10 border border-accent/20 rounded-2xl flex items-start gap-3">
                <ShieldAlert size={20} className="text-accent shrink-0 mt-0.5"/>
                <p className="text-xs leading-relaxed font-medium">
                  <span className="text-accent font-bold">Pro-tip:</span> Your assigned <span className="text-text font-bold">{user.gate}</span> is currently {queues?.gates.find(g => g.id === user.gate)?.waitTime > 10 ? 'congested' : 'clear'}. Use the Express Lane for VIP priority.
                </p>
              </div>
            </div>
          </div>
          
          {/* Fan Interaction Dashboard */}
          <div className="glass-panel rounded-[2.5rem] p-8 border border-glass-border">
            <h3 className="text-xl font-black text-text mb-6 flex items-center gap-2 uppercase tracking-tight">
              <BarChart3 className="text-primary"/> Fan Interaction
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Poll 1 */}
              <div>
                <p className="text-sm font-bold text-textMuted mb-3">Which team do you support?</p>
                {!teamVote ? (
                  <div className="flex gap-3">
                    <button onClick={() => setTeamVote('A')} className="flex-1 py-3 rounded-xl border-2 border-primary/30 hover:border-primary text-primary font-bold hover:bg-primary/10 transition">Team A</button>
                    <button onClick={() => setTeamVote('B')} className="flex-1 py-3 rounded-xl border-2 border-danger/30 hover:border-danger text-danger font-bold hover:bg-danger/10 transition">Team B</button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="relative h-10 bg-glass-border rounded-xl overflow-hidden flex items-center px-3">
                      <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} className="absolute left-0 top-0 bottom-0 bg-primary/20"></motion.div>
                      <span className="relative z-10 text-xs font-bold text-primary">Team A (65%)</span>
                    </div>
                    <div className="relative h-10 bg-glass-border rounded-xl overflow-hidden flex items-center px-3">
                      <motion.div initial={{ width: 0 }} animate={{ width: '35%' }} className="absolute left-0 top-0 bottom-0 bg-danger/20"></motion.div>
                      <span className="relative z-10 text-xs font-bold text-danger">Team B (35%)</span>
                    </div>
                    <p className="text-[10px] text-textMuted text-right">Thanks for voting!</p>
                  </div>
                )}
              </div>
              
              {/* Poll 2 */}
              <div>
                <p className="text-sm font-bold text-textMuted mb-3">Match duration prediction</p>
                {!durationVote ? (
                  <div className="flex gap-2">
                    <button onClick={() => setDurationVote('2')} className="flex-1 py-3 rounded-xl bg-glass-border hover:bg-glass-bg border border-glass-border text-xs font-bold transition">2 hrs</button>
                    <button onClick={() => setDurationVote('3')} className="flex-1 py-3 rounded-xl bg-glass-border hover:bg-glass-bg border border-glass-border text-xs font-bold transition">3 hrs</button>
                    <button onClick={() => setDurationVote('4')} className="flex-1 py-3 rounded-xl bg-glass-border hover:bg-glass-bg border border-glass-border text-xs font-bold transition">4+ hrs</button>
                  </div>
                ) : (
                  <div className="flex items-end gap-2 h-20 pt-2 border-b border-glass-border px-2">
                    <div className="flex-1 flex flex-col justify-end items-center gap-1">
                      <span className="text-[10px] font-bold">15%</span>
                      <motion.div initial={{ height: 0 }} animate={{ height: '30%' }} className="w-full bg-surface rounded-t-sm"></motion.div>
                      <span className="text-[10px] text-textMuted">2h</span>
                    </div>
                    <div className="flex-1 flex flex-col justify-end items-center gap-1">
                      <span className="text-[10px] font-bold text-accent">60%</span>
                      <motion.div initial={{ height: 0 }} animate={{ height: '80%' }} className="w-full bg-accent rounded-t-sm"></motion.div>
                      <span className="text-[10px] text-accent">3h</span>
                    </div>
                    <div className="flex-1 flex flex-col justify-end items-center gap-1">
                      <span className="text-[10px] font-bold">25%</span>
                      <motion.div initial={{ height: 0 }} animate={{ height: '50%' }} className="w-full bg-surface rounded-t-sm"></motion.div>
                      <span className="text-[10px] text-textMuted">4h+</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass-panel rounded-[2.5rem] p-8 flex flex-col justify-between h-[300px] relative overflow-hidden group border border-glass-border">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Coffee size={30} />
              </div>
              <h3 className="text-3xl font-black text-text mb-3">CONCESSIONS</h3>
              <p className="text-sm text-textMuted leading-relaxed mb-8">Skip the half-time queue. Order drinks and snacks from your phone—ready for pickup in 5 minutes.</p>
              
              <Link to="/food" className="inline-flex items-center gap-2 group/btn">
                <button className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-2xl font-black shadow-[0_10px_30px_rgba(59,130,246,0.4)] transform group-hover/btn:-translate-y-1 transition-all duration-300">
                  ORDER NOW
                </button>
              </Link>
            </div>
            {/* Abstract UI shape */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-glass-border rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700"></div>
          </div>

          <Link to="/emergency" className="glass-panel rounded-[2.5rem] p-8 flex flex-col items-center text-center justify-center border border-danger/30 group hover:border-danger hover:bg-danger/5 transition-all">
             <div className="w-14 h-14 rounded-full bg-danger text-text flex items-center justify-center font-bold text-2xl mb-4 shadow-[0_0_20px_rgba(239,68,68,0.5)]">
               !
             </div>
             <h4 className="font-black text-text">EMERGENCY ASSISTANCE</h4>
             <p className="text-[11px] text-textMuted mt-2 uppercase tracking-widest font-bold">Priority medical or security support</p>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
