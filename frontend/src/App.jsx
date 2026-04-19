import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { Ticket, Map, Coffee, Activity, LayoutDashboard, MonitorPlay, Bell, ShieldAlert, Moon, Sun, Sparkles, MessageSquare } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Ticketing from './pages/Ticketing';
import Seating from './pages/Seating';
import Food from './pages/Food';
import HeatmapPage from './pages/HeatmapPage';
import LiveStream from './pages/LiveStream';
import Admin from './pages/Admin';
import Emergency from './pages/Emergency';
import Feedback from './pages/Feedback';
import Login from './pages/Login';
import InteractiveBackground from './components/InteractiveBackground';
import Chatbot from './components/Chatbot';

const Navigation = ({ onLogout }) => {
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
    <nav className="fixed bottom-0 w-full md:w-64 md:h-screen md:left-0 md:top-0 glass-panel md:border-r border-t md:border-t-0 p-4 z-50 transition-all flex flex-col">
      <div className="hidden md:flex items-center gap-3 mb-10 mt-4 px-2">
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center font-bold text-background shadow-[0_0_15px_rgba(34,211,238,0.8)]">S</div>
        <h1 className="text-xl font-bold neon-text">SmartStadia</h1>
      </div>
      
      <ul className="flex md:flex-col justify-between md:justify-start gap-2 h-full">
        {navItems.map((item) => (
          <li key={item.path} className="flex-1 md:flex-none">
            <Link to={item.path} className={`flex flex-col md:flex-row items-center gap-3 p-3 rounded-xl transition-all ${location.pathname === item.path ? 'bg-primary/20 text-accent md:border-l-4 border-accent' : 'text-textMuted hover:text-text hover:bg-white/5'}`}>
              {item.icon}
              <span className="text-[10px] md:text-sm font-medium mt-1 md:mt-0">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden md:block mt-auto">
        <Link to="/emergency" aria-label="Support & Emergency Center" className="flex items-center gap-3 p-3 rounded-xl text-danger hover:bg-danger/10 transition font-bold mb-2">
          <ShieldAlert size={20} aria-hidden="true" /> Support
        </Link>
        <button onClick={onLogout} aria-label="Log out of SmartStadia" className="w-full text-left p-3 rounded-xl text-textMuted hover:text-text hover:bg-white/5 transition">
          Log Out
        </button>
      </div>
    </nav>
  );
};

const Header = ({ user, theme, setTheme, notifications, setNotifications }) => {
  return (
    <header className="flex justify-between items-center p-6 glass-panel mb-6 rounded-2xl md:mx-6 md:mt-6 mt-4 mx-4 border border-glass-border">
      <div className="md:hidden flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center font-bold text-background text-xs">S</div>
        <h1 className="text-md font-bold neon-text">SmartStadia</h1>
      </div>
      <div className="hidden md:block">
        <h2 className="text-xl font-bold text-text">Welcome back, {user?.userName || 'User'}!</h2>
        <p className="text-sm text-textMuted">{user?.role === 'admin' ? 'System Administrator' : `Section ${user?.zone}, Seat ${user?.seat}`}</p>
      </div>
      <div className="flex items-center gap-4">
        {user?.role !== 'admin' && (
          <Link to="/emergency" aria-label="Emergency Support" className="md:hidden text-danger p-2"><ShieldAlert size={20} aria-hidden="true" /></Link>
        )}
        <div className="relative group">
          <button aria-label="Notifications" className="relative p-2 rounded-full bg-surface hover:bg-white/10 transition border border-glass-border">
            <Bell size={20} className="text-text" aria-hidden="true" />
            {notifications.some(n => !n.read) && <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-danger rounded-full border-2 border-surface"></span>}
          </button>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-0.5">
          <img src="https://i.pravatar.cc/100?img=11" alt="User" className="w-full h-full rounded-full border-2 border-surface object-cover" />
        </div>
      </div>
    </header>
  );
};



const PageWrapper = ({ children }) => (
  <motion.div initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 1.05, y: -10 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>
);

const AnimatedRoutes = ({ user, addNotification }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Dashboard user={user} /></PageWrapper>} />
        <Route path="/ticket" element={<PageWrapper><Ticketing user={user} /></PageWrapper>} />
        <Route path="/seating" element={<PageWrapper><Seating user={user} /></PageWrapper>} />
        <Route path="/food" element={<PageWrapper><Food user={user} addNotification={addNotification} /></PageWrapper>} />
        <Route path="/map" element={<PageWrapper><HeatmapPage user={user} /></PageWrapper>} />
        <Route path="/stream" element={<PageWrapper><LiveStream user={user} /></PageWrapper>} />
        <Route path="/admin" element={user?.role === 'admin' ? <PageWrapper><Admin user={user} /></PageWrapper> : <Navigate to="/" replace />} />
        <Route path="/emergency" element={<PageWrapper><Emergency user={user} addNotification={addNotification} /></PageWrapper>} />
        <Route path="/feedback" element={<PageWrapper><Feedback /></PageWrapper>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [theme, setTheme] = useState('neon');
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('stadia_user');
    return saved ? JSON.parse(saved) : null;
  });

  const addNotification = (text) => setNotifications(prev => [{ id: Date.now(), text, read: false }, ...prev]);
  const handleLogin = (userData) => { setUser(userData); localStorage.setItem('stadia_user', JSON.stringify(userData)); };
  const handleLogout = () => { setUser(null); localStorage.removeItem('stadia_user'); };

  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);

  if (!user) {
    return (
      <>
        <Toaster position="top-center" toastOptions={{ style: { background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)' } }} />
        <InteractiveBackground />
        <Login onLogin={handleLogin} />
      </>
    );
  }

  return (
    <Router>
      <div className={`min-h-screen bg-transparent text-text pb-24 md:pb-0 ${user.role !== 'admin' ? 'md:pl-64' : ''}`}>
        <InteractiveBackground />
        <Toaster position="top-center" toastOptions={{ style: { background: 'var(--bg-surface)', color: 'var(--text-main)', border: '1px solid var(--glass-border)' } }} />
        {user.role !== 'admin' && <Navigation onLogout={handleLogout} />}
        <main className="max-w-7xl mx-auto z-10 relative">
          {user.role !== 'admin' && <Header user={user} theme={theme} setTheme={setTheme} notifications={notifications} setNotifications={setNotifications} />}
          <div className={`px-4 md:px-6 pb-6 ${user.role === 'admin' ? 'pt-8' : ''}`}>
            <AnimatedRoutes user={user} addNotification={addNotification} />
          </div>
        </main>
        {user.role !== 'admin' && <Chatbot user={user} />}
        {user.role === 'admin' && (
           <button onClick={handleLogout} className="fixed top-6 right-6 px-6 py-2 bg-danger text-white rounded-xl shadow-lg z-50 hover:bg-danger/80 transition">
             Exit Command Center
           </button>
        )}
      </div>
    </Router>
  );
}

export default App;
