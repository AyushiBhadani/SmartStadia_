import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Ticket, Map, Coffee, Activity, LayoutDashboard, MonitorPlay, Bell } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Ticketing from './pages/Ticketing';
import Seating from './pages/Seating';
import Food from './pages/Food';
import HeatmapPage from './pages/HeatmapPage';
import LiveStream from './pages/LiveStream';
import Admin from './pages/Admin';

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: <Activity size={20} />, label: 'Overview' },
    { path: '/ticket', icon: <Ticket size={20} />, label: 'Ticket' },
    { path: '/seating', icon: <LayoutDashboard size={20} />, label: 'Seating' },
    { path: '/food', icon: <Coffee size={20} />, label: 'Food' },
    { path: '/map', icon: <Map size={20} />, label: 'Map' },
    { path: '/stream', icon: <MonitorPlay size={20} />, label: 'Stream' },
  ];

  return (
    <nav className="fixed bottom-0 w-full md:w-64 md:h-screen md:left-0 md:top-0 glass-panel md:border-r border-t md:border-t-0 p-4 z-50 transition-all">
      <div className="hidden md:flex items-center gap-3 mb-10 mt-4 px-2">
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center font-bold text-background shadow-[0_0_15px_rgba(34,211,238,0.8)]">S</div>
        <h1 className="text-xl font-bold neon-text">SmartStadia</h1>
      </div>
      
      <ul className="flex md:flex-col justify-between md:justify-start gap-2 h-full">
        {navItems.map((item) => (
          <li key={item.path} className="flex-1 md:flex-none">
            <Link 
              to={item.path} 
              className={`flex flex-col md:flex-row items-center gap-3 p-3 rounded-xl transition-all ${
                location.pathname === item.path 
                  ? 'bg-primary/20 text-accent md:border-l-4 border-accent' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon}
              <span className="text-[10px] md:text-sm font-medium mt-1 md:mt-0">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

const Header = () => {
  return (
    <header className="flex justify-between items-center p-6 glass-panel mb-6 rounded-2xl md:mx-6 md:mt-6 mt-4 mx-4">
      <div className="md:hidden flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center font-bold text-background text-xs">S</div>
        <h1 className="text-md font-bold neon-text">SmartStadia</h1>
      </div>
      <div className="hidden md:block">
        <h2 className="text-xl font-bold">Welcome back, Alex!</h2>
        <p className="text-sm text-gray-400">Section VIP, Row A, Seat 1</p>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full bg-surface hover:bg-white/10 transition">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-danger rounded-full border-2 border-surface"></span>
        </button>
        <Link to="/admin" className="px-4 py-2 rounded-lg bg-surface hover:bg-white/10 text-sm font-medium transition border border-white/10">
          Admin Portal
        </Link>
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-0.5">
          <img src="https://i.pravatar.cc/100?img=11" alt="User" className="w-full h-full rounded-full border-2 border-surface object-cover" />
        </div>
      </div>
    </header>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-hero-gradient text-white pb-24 md:pb-0 md:pl-64">
        <Navigation />
        <main className="max-w-7xl mx-auto z-10 relative">
          <Header />
          <div className="px-4 md:px-6 pb-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/ticket" element={<Ticketing />} />
              <Route path="/seating" element={<Seating />} />
              <Route path="/food" element={<Food />} />
              <Route path="/map" element={<HeatmapPage />} />
              <Route path="/stream" element={<LiveStream />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
