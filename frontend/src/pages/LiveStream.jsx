import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Volume2, Maximize, MessageSquare, Radio, Send, Info, Users, Trophy, Activity } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LiveStream({ user }) {
  const [messages, setMessages] = useState([
    { id: 1, user: 'Alex', text: '🔥 What a shot!', time: '19:42', isMe: false },
    { id: 2, user: 'Sarah192', text: 'Crowd is crazy today!', time: '19:43', isMe: false },
    { id: 3, user: 'FanBoy', text: 'Ref needs glasses 👓', time: '19:45', isMe: false },
  ]);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  const [matchStats, setMatchStats] = useState({
    team1: 'IND', team1Score: '184/4', team1Overs: '18.2',
    team2: 'AUS', team2Score: '142/8', team2Overs: '20.0',
    attendance: '42,105'
  });
  const [matchWon, setMatchWon] = useState(false);

  const handleWin = () => {
    setMatchWon(true);
    setMatchStats({ ...matchStats, team1Score: '188/4', team1Overs: '18.3' });
    
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#3b82f6', '#22d3ee', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#3b82f6', '#22d3ee', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const newMsg = {
      id: Date.now(),
      user: user?.name || 'You',
      text: inputText,
      time: timeString,
      isMe: true
    };

    setMessages([...messages, newMsg]);
    setInputText('');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-24">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-2xl font-black flex items-center gap-2 uppercase tracking-tight">
            In-App Live Stream <Radio className="text-danger animate-pulse" size={20} />
          </h2>
          <p className="text-textMuted text-sm">Watch the match while you wait in queue</p>
        </div>
      </div>

      {/* NEW: Match Dashboard */}
      <div className="glass-panel p-6 rounded-[2.5rem] border border-glass-border grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 shadow-xl">
        <div className="col-span-2 flex flex-col justify-center px-4">
          <div className="flex justify-between items-center mb-2 border-b border-glass-border pb-2">
            <span className="font-bold text-textMuted uppercase text-xs tracking-wider">{matchStats.team2} (Opponent)</span>
            <span className="font-bold text-textMuted">{matchStats.team2Score} <span className="text-xs">({matchStats.team2Overs})</span></span>
          </div>
          <div className="flex justify-between items-center mt-2">
            <span className="text-2xl font-black text-text flex items-center gap-2">
              <img src="https://flagcdn.com/w40/in.png" alt="India" className="w-8 rounded-sm shadow-sm"/> {matchStats.team1}
            </span>
            <span className="text-3xl font-black text-primary">{matchStats.team1Score} <span className="text-sm text-textMuted font-bold">({matchStats.team1Overs})</span></span>
          </div>
          {matchWon && <p className="text-success font-black mt-3 text-sm animate-pulse">🏆 IND won by 6 wickets!</p>}
        </div>
        
        <div className="bg-surface/50 p-4 rounded-2xl flex flex-col items-center justify-center border border-glass-border">
          <Users size={24} className="text-accent mb-2" />
          <span className="text-[10px] font-black text-textMuted uppercase tracking-widest text-center">Stadium<br/>Attendance</span>
          <span className="text-2xl font-black text-text mt-1">{matchStats.attendance}</span>
        </div>

        <div className="bg-surface/50 p-4 rounded-2xl flex flex-col items-center justify-center border border-glass-border">
          {!matchWon ? (
            <button onClick={handleWin} className="w-full py-3 bg-gradient-to-r from-primary to-accent rounded-xl text-white font-black text-sm shadow-[0_5px_15px_rgba(59,130,246,0.3)] hover:scale-105 transition-transform">
              Simulate Win
            </button>
          ) : (
            <div className="text-success flex flex-col items-center animate-bounce mt-2">
              <Trophy size={28} className="mb-2" />
              <span className="font-black text-xs uppercase tracking-widest">Champions!</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Video Player Section */}
        <div className="lg:col-span-2 glass-panel p-4 md:p-6 rounded-[2.5rem] flex flex-col border border-glass-border">
          <div className="mb-4">
            <h3 className="text-lg font-black text-text flex items-center gap-2">
              🎥 Live match stream (demo)
            </h3>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black group shadow-[0_0_30px_rgba(34,211,238,0.1)]">
            {/* Mock Video Stream */}
            <video controls autoPlay muted style={{ width: '100%', borderRadius: '12px' }} className="relative z-10 opacity-90">
              <source src="https://assets.mixkit.co/videos/preview/mixkit-stadium-crowd-cheering-4601-large.mp4" type="video/mp4" />
              ⚠️ Live stream unavailable — showing demo
            </video>
            
            {/* overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none z-20"></div>
            
            <div className="absolute top-4 right-4 bg-danger text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-2 shadow-[0_0_10px_rgba(239,68,68,0.8)] tracking-widest uppercase z-30">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div> LIVE 🔴
            </div>

            <div className="absolute top-4 left-4 bg-surface/80 backdrop-blur-md text-text text-[10px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-2 border border-glass-border z-30">
              <Info size={12} className="text-accent" /> ⚠️ Live stream unavailable — showing demo
            </div>
          </div>
          
          <div className="mt-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="flex-1">
              <h3 className="text-xl font-black uppercase tracking-tight text-text">Championship Finals</h3>
              <p className="text-textMuted text-sm font-medium mt-1">Main Pitch • High Def</p>
            </div>
            <div className="flex items-center gap-2 bg-surface px-4 py-2 rounded-xl border border-glass-border">
              <Users size={16} className="text-primary" />
              <span className="text-sm font-bold">24.5k watching</span>
            </div>
          </div>
        </div>

        {/* Live Discussion Section */}
        <div className="glass-panel p-6 rounded-[2.5rem] flex flex-col h-[500px] lg:h-auto border border-glass-border">
          <div className="flex items-center gap-2 mb-6 border-b border-glass-border pb-4">
            <MessageSquare size={20} className="text-accent" />
            <h3 className="text-lg font-black uppercase tracking-tight text-text">Live Discussion</h3>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-4 no-scrollbar mb-4">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-baseline gap-2 mb-1 px-1">
                    {!msg.isMe && <span className="text-xs font-bold text-textMuted">{msg.user}</span>}
                    <span className="text-[9px] text-textMuted opacity-60 font-bold">{msg.time}</span>
                    {msg.isMe && <span className="text-xs font-bold text-primary">You</span>}
                  </div>
                  <div className={`px-4 py-2.5 rounded-2xl text-sm font-medium max-w-[85%] shadow-sm ${
                    msg.isMe 
                      ? 'bg-primary text-white rounded-tr-sm shadow-[0_4px_15px_rgba(59,130,246,0.2)]' 
                      : 'bg-surface text-text rounded-tl-sm border border-glass-border'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="relative mt-auto">
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Join the conversation..."
              className="w-full bg-surface border border-glass-border rounded-2xl py-3 pl-4 pr-12 text-sm text-text focus:outline-none focus:border-primary transition-colors"
            />
            <button 
              type="submit" 
              disabled={!inputText.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-xl disabled:opacity-50 disabled:bg-surface disabled:text-textMuted transition"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
