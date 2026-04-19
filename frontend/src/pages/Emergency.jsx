import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, HeartPulse, MapPin, Phone, AlertTriangle, CheckCircle2, ChevronRight, Activity, HelpCircle, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import Feedback from './Feedback';

export default function Emergency({ user, addNotification }) {
  const [activeTab, setActiveTab] = useState('medical'); // medical, help, alert
  const [medicalStep, setMedicalStep] = useState('initial'); // initial, moving, staying, reporting
  const [selectedCondition, setSelectedCondition] = useState('');
  const [helpStep, setHelpStep] = useState('initial'); // initial, lost, seat

  const medicalOptions = [
    { id: 'fainting', label: 'Fainting / Unconscious', guide: 'Check for breathing. Elevate legs 12 inches if possible. Do not give food/drink.' },
    { id: 'bleeding', label: 'Severe Bleeding', guide: 'Apply firm, direct pressure to the wound with a clean cloth. Keep the injured area elevated.' },
    { id: 'vomiting', label: 'Vomiting / Nausea', guide: 'Keep the person seated and leaning slightly forward. Offer small sips of clear water only.' },
    { id: 'breathing', label: 'Breathing Issues', guide: 'Keep the person calm. Have them sit upright. Ask if they have medication (like an inhaler) and help them use it.' },
  ];

  const playAlertSound = () => {
    try {
      const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/995/995-preview.mp3");
      audio.play().catch(e => console.log('Audio error:', e));
    } catch(e) {
      console.log('Audio error:', e);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-text uppercase tracking-tight flex items-center gap-3">
            <ShieldAlert className="text-danger" size={32} /> Support Center
          </h1>
          <p className="text-textMuted mt-1">Emergency assistance and general help.</p>
        </div>
      </div>

      <div className="flex gap-4 p-1 glass-panel rounded-2xl w-fit flex-wrap">
        <button 
          onClick={() => setActiveTab('medical')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition ${activeTab === 'medical' ? 'bg-danger text-text shadow-lg shadow-danger/20' : 'text-textMuted hover:text-text'}`}
        >
          Medical Emergency
        </button>
        <button 
          onClick={() => setActiveTab('missing')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition ${activeTab === 'missing' ? 'bg-warning text-background shadow-lg shadow-warning/20' : 'text-textMuted hover:text-text'}`}
        >
          Missing Person / SOS
        </button>
        <button 
          onClick={() => setActiveTab('help')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition ${activeTab === 'help' ? 'bg-accent text-background shadow-lg shadow-accent/20' : 'text-textMuted hover:text-text'}`}
        >
          Need Help?
        </button>
        <button 
          onClick={() => setActiveTab('feedback')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition ${activeTab === 'feedback' ? 'bg-primary text-text shadow-lg shadow-primary/20' : 'text-textMuted hover:text-text'}`}
        >
          Feedback
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'medical' && (
          <motion.div 
            key="medical"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="glass-panel p-8 rounded-[2.5rem] border border-danger/30 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-danger/10 blur-[80px] rounded-full"></div>

            {medicalStep === 'initial' && (
              <div className="relative z-10 text-center py-8">
                <HeartPulse size={64} className="text-danger mx-auto mb-6 animate-pulse" />
                <h2 className="text-3xl font-black text-text mb-4">MEDICAL EMERGENCY</h2>
                <p className="text-textMuted mb-10 max-w-lg mx-auto">Please stay calm. Do you need a medical team to come to you, or can you safely move to a medical point?</p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => setMedicalStep('staying')} className="px-8 py-5 rounded-2xl bg-danger hover:bg-danger/90 text-text font-bold flex items-center justify-center gap-3 transition">
                    <AlertTriangle size={20} /> Stay Calm & Wait
                  </button>
                  <button onClick={() => setMedicalStep('moving')} className="px-8 py-5 rounded-2xl bg-glass-bg hover:bg-white/20 border border-white/20 text-text font-bold flex items-center justify-center gap-3 transition">
                    <MapPin size={20} /> Go to Medical Point
                  </button>
                </div>
              </div>
            )}

            {medicalStep === 'moving' && (
              <div className="relative z-10">
                <button onClick={() => setMedicalStep('initial')} className="text-textMuted mb-6 text-sm hover:text-text flex items-center gap-1">
                  ← Back
                </button>
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-glass-bg flex items-center justify-center shrink-0">
                    <MapPin size={32} className="text-success" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-text mb-2">NEAREST MEDICAL CENTER</h3>
                    <p className="text-textMuted mb-4">First Aid Station B is closest to you.</p>
                    <div className="bg-glass-border border border-glass-border rounded-2xl p-6 mb-6">
                      <p className="font-bold text-accent mb-2">Shortest Safe Path from Seat {user?.seat}:</p>
                      <ul className="space-y-2 text-textMuted text-sm">
                        <li>1. Exit row to the left.</li>
                        <li>2. Go down the main stairs to Concourse Level 1.</li>
                        <li>3. Turn right and walk 50 meters past Gate B.</li>
                      </ul>
                    </div>
                    <p className="text-success font-bold flex items-center gap-2">
                      <CheckCircle2 size={18} /> Staff have been notified of your approach.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {medicalStep === 'staying' && (
              <div className="relative z-10">
                <button onClick={() => setMedicalStep('initial')} className="text-textMuted mb-6 text-sm hover:text-text flex items-center gap-1">
                  ← Back
                </button>
                <h3 className="text-2xl font-black text-text mb-6">DESCRIBE WHAT HAPPENED</h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {medicalOptions.map((opt) => (
                    <button 
                      key={opt.id}
                      onClick={() => {
                        setSelectedCondition(opt.id);
                        setMedicalStep('reporting');
                        playAlertSound();
                        if (addNotification) addNotification('Medical team dispatched to your location! 🚑');
                      }}
                      className="p-5 rounded-2xl bg-glass-border border border-glass-border hover:border-danger/50 hover:bg-danger/10 transition text-left group"
                    >
                      <h4 className="font-bold text-text group-hover:text-danger">{opt.label}</h4>
                    </button>
                  ))}
                  <button onClick={() => {
                    setMedicalStep('reporting');
                    playAlertSound();
                    if (addNotification) addNotification('Medical team dispatched to your location! 🚑');
                  }} className="p-5 rounded-2xl bg-glass-border border border-glass-border hover:border-white/30 transition text-left">
                    <h4 className="font-bold text-text">Other / Not Sure</h4>
                  </button>
                </div>
              </div>
            )}

            {medicalStep === 'reporting' && (
              <div className="relative z-10 text-center py-6">
                <div className="w-20 h-20 bg-danger/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Activity size={32} className="text-danger animate-pulse" />
                </div>
                <h3 className="text-2xl font-black text-text mb-2">MEDICAL HELP IS ON THE WAY</h3>
                <p className="text-textMuted mb-8">A response team has been dispatched to Sector {user?.zone}, Seat {user?.seat}. ETA: 2 mins.</p>
                
                {selectedCondition && (
                  <div className="text-left bg-danger/10 border border-danger/30 rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
                    <h4 className="font-bold text-danger mb-2 uppercase tracking-widest text-xs flex items-center gap-2">
                      <AlertTriangle size={14} /> Immediate First Aid Guidance
                    </h4>
                    <p className="text-text text-lg">
                      {medicalOptions.find(o => o.id === selectedCondition)?.guide}
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'help' && (
          <motion.div 
            key="help"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="glass-panel p-8 rounded-[2.5rem] relative overflow-hidden"
          >
            {helpStep === 'initial' && (
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                    <HelpCircle size={28} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-text">HOW CAN WE HELP?</h2>
                    <p className="text-textMuted">Select an option below to get immediate assistance.</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <button onClick={() => setHelpStep('lost')} className="p-6 rounded-2xl bg-glass-border border border-glass-border hover:border-accent/50 hover:bg-accent/5 transition group text-left">
                    <MapPin className="text-textMuted group-hover:text-accent mb-4" size={24} />
                    <h3 className="font-bold text-lg text-text mb-1">I'm Lost</h3>
                    <p className="text-xs text-textMuted">Find your way back to your seat or friends.</p>
                  </button>
                  <button onClick={() => setActiveTab('medical')} className="p-6 rounded-2xl bg-glass-border border border-glass-border hover:border-danger/50 hover:bg-danger/5 transition group text-left">
                    <HeartPulse className="text-textMuted group-hover:text-danger mb-4" size={24} />
                    <h3 className="font-bold text-lg text-text mb-1">Medical</h3>
                    <p className="text-xs text-textMuted">Request first aid or medical support.</p>
                  </button>
                  <button onClick={() => {
                    setHelpStep('seat');
                    playAlertSound();
                    if (addNotification) addNotification('Usher dispatched to your seat! 👤');
                  }} className="p-6 rounded-2xl bg-glass-border border border-glass-border hover:border-accent/50 hover:bg-accent/5 transition group text-left">
                    <User className="text-textMuted group-hover:text-accent mb-4" size={24} />
                    <h3 className="font-bold text-lg text-text mb-1">Seat Help</h3>
                    <p className="text-xs text-textMuted">Someone is in my seat or seat issues.</p>
                  </button>
                </div>
              </div>
            )}

            {helpStep === 'lost' && (
              <div className="relative z-10">
                <button onClick={() => setHelpStep('initial')} className="text-textMuted mb-6 text-sm hover:text-text flex items-center gap-1">← Back</button>
                <h3 className="text-2xl font-black text-text mb-4">GUIDANCE TO SEAT</h3>
                <p className="text-textMuted mb-6">Your assigned seat is Sector {user?.zone}, Seat {user?.seat}. Follow the highlighted route on the map.</p>
                <Link to="/map" className="inline-block px-6 py-3 rounded-xl bg-accent text-background font-bold">Open Navigation Map</Link>
              </div>
            )}

            {helpStep === 'seat' && (
              <div className="relative z-10">
                <button onClick={() => setHelpStep('initial')} className="text-textMuted mb-6 text-sm hover:text-text flex items-center gap-1">← Back</button>
                <h3 className="text-2xl font-black text-text mb-4">SEAT ASSISTANCE REQUESTED</h3>
                <p className="text-textMuted mb-6">An usher has been dispatched to Sector {user?.zone}, Seat {user?.seat} to assist you. They will arrive in approx. 3 minutes.</p>
                <div className="bg-glass-border p-4 rounded-xl flex items-center gap-3">
                  <CheckCircle2 className="text-success" />
                  <span className="font-medium">Request ID: #HLP-8924</span>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'missing' && (
          <motion.div 
            key="missing"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="glass-panel p-8 rounded-[2.5rem] border border-warning/30 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-warning/10 blur-[80px] rounded-full"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-warning/20 flex items-center justify-center text-warning">
                  <User size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-text uppercase tracking-tight">Report Missing Person</h2>
                  <p className="text-textMuted">This will trigger an immediate stadium-wide security alert.</p>
                </div>
              </div>

              <div className="bg-surface/50 border border-glass-border rounded-2xl p-6 mb-6">
                <h3 className="font-bold text-warning flex items-center gap-2 mb-4"><ShieldAlert size={16} /> Auto-Fill from Family Link</h3>
                <button onClick={() => {
                  toast.success("Alert broadcasted to all security channels!", { id: 'sos', duration: 4000 });
                  playAlertSound();
                }} className="w-full bg-warning hover:bg-warning/90 text-background py-4 rounded-xl font-black text-lg transition shadow-lg shadow-warning/20 flex items-center justify-center gap-3">
                  <AlertTriangle size={20} /> SEND SOS: TOMMY (RFID: W-7892)
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-bold text-textMuted uppercase tracking-wider mb-2">Or Provide Details</p>
                <input type="text" placeholder="Name or Description" className="w-full bg-glass-border border border-glass-border rounded-xl p-4 focus:outline-none focus:border-warning transition" />
                <input type="text" placeholder="Last Seen Location (e.g. Near Gate A)" className="w-full bg-glass-border border border-glass-border rounded-xl p-4 focus:outline-none focus:border-warning transition" />
                <button className="w-full bg-glass-bg border border-warning/30 hover:bg-warning/10 text-warning py-4 rounded-xl font-bold transition">
                  Submit Custom Report
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'feedback' && (
          <motion.div 
            key="feedback"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <Feedback />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
