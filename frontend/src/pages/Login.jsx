import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Ticket, ArrowRight, Info, User, ShieldCheck, Lock } from 'lucide-react';

const DEMO_TICKETS = [
  { id: 'STADIA-101', seat: 'A1', zone: 'Zone A' },
  { id: 'STADIA-102', seat: 'A2', zone: 'Zone A' },
  { id: 'STADIA-103', seat: 'B1', zone: 'Zone B' },
];

export default function Login({ onLogin }) {
  const [ticketId, setTicketId] = useState('');
  const [userName, setUserName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminPasscode, setAdminPasscode] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isAdminMode) {
      if (adminPasscode === 'admin123') {
        onLogin({ role: 'admin', userName: 'Stadium Authority', id: 'ADMIN-01' });
      } else {
        setError('Invalid admin passcode.');
      }
      return;
    }

    if (!ticketId.trim() || !userName.trim()) {
      setError('Please enter both Ticket ID and User Name.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`http://localhost:5000/api/tickets/${ticketId.trim()}`);
      if (response.ok) {
        const ticket = await response.json();
        onLogin({ ...ticket, userName, role: 'user' });
      } else {
        setError('Invalid Ticket ID. Please check and try again.');
      }
    } catch (err) {
      setError('Communication error. Is the backend running?');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Stadium Match Vibes Background */}
      <div 
        className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop')", 
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          filter: 'blur(3px)' 
        }}
      ></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-8">
          <motion.div 
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center font-bold text-background text-2xl shadow-[0_0_30px_rgba(0,240,255,0.8)]"
          >
            S
          </motion.div>
          <h1 className="text-4xl font-black neon-text tracking-widest display-font">SmartStadia</h1>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          className="glass-panel p-8 rounded-[2.5rem] relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full mix-blend-screen pointer-events-none" style={{ animation: 'pulse-glow 4s infinite' }}></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 blur-[80px] rounded-full mix-blend-screen pointer-events-none" style={{ animation: 'pulse-glow 6s infinite reverse' }}></div>

          <div className="relative z-10">
            <h2 className="text-2xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-accent uppercase tracking-wider">Welcome to the Match</h2>
            <p className="text-textMuted mb-8 text-sm font-medium">Please enter your credentials to initialize connection.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {!isAdminMode ? (
                <>
                  <div>
                    <label htmlFor="user-name" className="block text-sm font-medium text-textMuted mb-2 ml-1">
                      User Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-textMuted" size={20} />
                      <input
                        id="user-name"
                        type="text"
                        placeholder="e.g. John Doe"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full bg-glass-border border border-glass-border rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-lg font-mono tracking-wider"
                        autoComplete="off"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="ticket-id" className="block text-sm font-medium text-textMuted mb-2 ml-1">
                      Ticket ID
                    </label>
                    <div className="relative">
                      <Ticket className="absolute left-4 top-1/2 -translate-y-1/2 text-textMuted" size={20} />
                      <input
                        id="ticket-id"
                        type="text"
                        placeholder="e.g. STADIA-101"
                        value={ticketId}
                        onChange={(e) => setTicketId(e.target.value.toUpperCase())}
                        className="w-full bg-glass-border border border-glass-border rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-lg font-mono tracking-wider"
                        autoComplete="off"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                  <div className="p-4 bg-danger/10 border border-danger/20 rounded-xl mb-6 flex gap-3 text-sm text-danger font-medium">
                    <ShieldCheck size={20} className="shrink-0" /> Authorized Personnel Only
                  </div>
                  <label htmlFor="admin-passcode" className="block text-sm font-medium text-textMuted mb-2 ml-1">
                    Secret Passcode
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-textMuted" size={20} />
                    <input
                      id="admin-passcode"
                      type="password"
                      placeholder="Enter passcode"
                      value={adminPasscode}
                      onChange={(e) => setAdminPasscode(e.target.value)}
                      className="w-full bg-glass-border border border-glass-border rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-danger/50 focus:border-danger transition-all text-lg font-mono tracking-wider"
                      autoComplete="off"
                    />
                  </div>
                </motion.div>
              )}
              {error && <p className="mt-2 text-danger text-sm ml-1 flex items-center gap-1.5"><Info size={14} /> {error}</p>}

              <button
                type="submit"
                disabled={isLoading || (!isAdminMode && (!ticketId.trim() || !userName.trim())) || (isAdminMode && !adminPasscode.trim())}
                className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition shadow-lg ${
                  isAdminMode 
                    ? 'bg-danger text-white hover:bg-danger/90 hover:shadow-danger/20' 
                    : 'bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 hover:shadow-primary/20'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isLoading ? 'Verifying...' : isAdminMode ? 'Access Command Center' : 'Access Ticket'}
                {!isLoading && <ArrowRight size={20} />}
              </button>
            </form>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10 pt-8 border-t border-glass-border"
            >
              <p className="text-xs font-black text-textMuted mb-4 uppercase tracking-widest flex items-center gap-2">
                <span className="w-full h-[1px] bg-glass-border"></span> Fast Access <span className="w-full h-[1px] bg-glass-border"></span>
              </p>
              <div className="grid grid-cols-1 gap-3">
                {DEMO_TICKETS.map((t) => (
                  <motion.button
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTicketId(t.id);
                      if(!userName) setUserName('Demo User');
                      setIsAdminMode(false);
                    }}
                    className="flex items-center justify-between p-4 rounded-xl bg-glass-border hover:bg-glass-bg transition group text-sm border border-transparent hover:border-primary/50 hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                  >
                    <span className="font-mono font-bold text-text">{t.id}</span>
                    <span className="text-textMuted group-hover:text-primary font-bold transition">Seat {t.seat}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
        
        <div className="mt-6 flex justify-center">
          <button 
            onClick={() => { setIsAdminMode(!isAdminMode); setError(''); }}
            className="text-textMuted hover:text-text flex items-center gap-2 text-sm font-bold transition px-4 py-2 rounded-xl hover:bg-surface/50"
          >
            {isAdminMode ? <User size={16} /> : <ShieldCheck size={16} />}
            {isAdminMode ? "Return to Attendee Login" : "Authority Portal"}
          </button>
        </div>
        
        <p className="text-center mt-8 text-textMuted text-sm">
          &copy; 2026 SmartStadia Entertainment Inc.
        </p>
      </motion.div>
    </div>
  );
}
