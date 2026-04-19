import React from 'react';
import QRCode from 'react-qr-code';
import { motion } from 'framer-motion';
import { Download, Share2, ShieldCheck, Calendar, Clock, Users, MapPin, Link2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { toast } from 'react-hot-toast';

export default function Ticketing({ user }) {
  const ticketId = user?.id || "N/A";

  const handleDownload = async () => {
    const element = document.getElementById('vip-card');
    if (!element) return;
    
    toast.loading('Generating pass...', { id: 'save' });
    try {
      const canvas = await html2canvas(element, { backgroundColor: null, scale: 2 });
      const data = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = data;
      link.download = `SmartStadia-VIP-${ticketId}.png`;
      link.click();
      toast.success('VIP Pass saved!', { id: 'save' });
    } catch (e) {
      toast.error('Failed to save pass', { id: 'save' });
    }
  };

  const handleShare = async () => {
    const element = document.getElementById('vip-card');
    if (!element) return;
    
    toast.loading('Preparing pass...', { id: 'share' });
    try {
      const canvas = await html2canvas(element, { backgroundColor: null, scale: 2 });
      canvas.toBlob(async (blob) => {
        if (!blob) throw new Error('Blob failed');
        const file = new File([blob], `SmartStadia-VIP-${ticketId}.png`, { type: 'image/png' });
        
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          toast.dismiss('share');
          await navigator.share({
            title: 'My SmartStadia VIP Pass',
            text: 'Here is my official entry pass for the match!',
            files: [file]
          });
        } else {
          toast.error('Sharing not supported on this device. Please use Save.', { id: 'share' });
        }
      });
    } catch (e) {
      toast.error('Failed to share pass', { id: 'share' });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      className="flex flex-col items-center mt-4 md:mt-8 space-y-8"
    >
      <div id="vip-card" className="glass-panel p-8 md:p-10 rounded-[2.5rem] max-w-sm w-full relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 blur-[60px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-secondary/20 blur-[60px] rounded-full"></div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-2 p-1 px-3 rounded-full bg-glass-border border border-glass-border text-[10px] uppercase tracking-widest font-bold text-accent">
            <ShieldCheck size={12} /> Official Entry Pass
          </div>
          <h2 className="text-3xl font-black tracking-tight mb-1 text-text">VIP ACCESS</h2>
          <div className="flex items-center gap-4 text-textMuted text-xs mb-8">
            <span className="flex items-center gap-1.5"><Calendar size={12} /> Oct 24, 2026</span>
            <span className="flex items-center gap-1.5"><Clock size={12} /> 19:00 PM</span>
          </div>
          
          <div className="bg-white p-5 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] mb-8 transform transition hover:scale-105 duration-500">
            <QRCode 
              value={`https://smartstadia.io/scan/${ticketId}`} 
              size={180}
              fgColor="#0f172a"
              level="H"
            />
          </div>
          
          <div className="text-center mb-8">
            <p className="font-mono text-2xl tracking-[0.3em] font-black text-text mb-1">{ticketId}</p>
            <div className="inline-flex items-center gap-2 text-xs text-success bg-success/10 px-4 py-1.5 rounded-full font-bold uppercase tracking-wide">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span> Valid & Ready
            </div>
          </div>
          
          <div className="w-full grid grid-cols-3 gap-4 pt-6 border-t border-glass-border">
            <div className="text-center">
              <p className="text-[10px] uppercase text-textMuted font-bold mb-1">Zone</p>
              <p className="text-sm font-bold text-text">{user.zone?.split(' ')[0] || 'Gen'}</p>
            </div>
            <div className="text-center border-x border-glass-border">
              <p className="text-[10px] uppercase text-textMuted font-bold mb-1">Seat</p>
              <p className="text-sm font-bold text-text">{user.seat || 'N/A'}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] uppercase text-textMuted font-bold mb-1">Gate</p>
              <p className="text-sm font-bold text-text">{user.gate?.split(' ')[1] || 'A'}</p>
            </div>
          </div>
          
          <div className="flex gap-4 mt-10 w-full" data-html2canvas-ignore>
            <button onClick={handleDownload} className="flex-1 py-3.5 px-4 rounded-2xl bg-glass-border hover:bg-glass-bg flex items-center justify-center gap-2 transition text-sm font-bold border border-glass-border">
              <Download size={18} /> Save
            </button>
            <button onClick={handleShare} className="flex-1 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-primary to-secondary hover:shadow-[0_10px_20px_rgba(59,130,246,0.3)] flex items-center justify-center gap-2 transition text-sm font-bold">
              <Share2 size={18} /> Share
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-sm w-full bg-glass-border border border-glass-border rounded-2xl p-4 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
          <ShieldCheck size={20} />
        </div>
        <div>
          <p className="text-xs font-bold text-text">Security Checkpoint</p>
          <p className="text-[11px] text-textMuted">Present this QR at Gate {user.gate?.split(' ')[1] || 'A'} express lane.</p>
        </div>
      </div>

      <div className="max-w-sm w-full glass-panel border border-primary/30 rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full pointer-events-none"></div>
        <div className="flex justify-between items-center mb-4 relative z-10">
          <h3 className="font-bold text-text flex items-center gap-2">
            <Users size={18} className="text-primary"/> Linked Family
          </h3>
          <button className="text-[10px] bg-primary/20 text-primary px-2 py-1 rounded font-bold hover:bg-primary/30 transition">
            <Link2 size={12} className="inline mr-1"/> ADD
          </button>
        </div>
        
        <div className="bg-surface/80 border border-glass-border rounded-xl p-3 flex justify-between items-center relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface border border-glass-border flex items-center justify-center font-bold text-xs shadow-inner">
              🧒
            </div>
            <div>
              <p className="text-sm font-bold text-text">Tommy <span className="text-[10px] text-textMuted font-normal"> (Minor)</span></p>
              <p className="text-[10px] font-mono text-textMuted flex items-center gap-1">
                RFID: W-7892 <ShieldCheck size={10} className="text-success"/>
              </p>
            </div>
          </div>
          <button onClick={() => toast('Child location pinned to Map!', { icon: '📍' })} className="w-8 h-8 bg-surface hover:bg-glass-border rounded-full flex items-center justify-center transition border border-glass-border text-accent shadow-lg" title="Locate Child">
            <MapPin size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
