import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Plus, Minus, BellRing } from 'lucide-react';

export default function Food() {
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState({});
  const [orderStatus, setOrderStatus] = useState(null); // null, 'preparing', 'ready'

  useEffect(() => {
    fetch('https://smartstadia-225162681933.us-central1.run.app/api/food')
      .then(res => res.json())
      .then(data => setMenu(data))
      .catch(() => {
        setMenu([
          { id: 'F1', name: 'Stadium Hot Dog', description: 'Classic beef hot dog with mustard and ketchup.', price: 5.99, image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&q=80&w=200&h=150' },
          { id: 'F2', name: 'Nachos Supreme', description: 'Loaded nachos with jalapenos, cheese, and salsa.', price: 7.99, image: 'https://images.unsplash.com/photo-1582169296194-e4d644c4fa04?auto=format&fit=crop&q=80&w=200&h=150' },
          { id: 'F3', name: 'Cold Beer', description: 'Refreshing 500ml draft beer.', price: 8.50, image: 'https://images.unsplash.com/photo-1657207551065-ef564757cfa3?auto=format&fit=crop&q=80&w=200&h=150' },
        ]);
      });
  }, []);

  const updateCart = (id, delta) => {
    setCart(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      const newCart = { ...prev, [id]: next };
      if (next === 0) delete newCart[id];
      return newCart;
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = menu.find(m => m.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const handleCheckout = () => {
    if (totalItems === 0) return;
    setOrderStatus('preparing');
    setCart({}); // clear cart
    
    // Simulate push notification when food is ready
    setTimeout(() => {
      setOrderStatus('ready');
    }, 5000); // 5 seconds for simulation
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold">In-Seat Delivery & Pickup</h2>
          <p className="text-gray-400 text-sm">Skip the queue. Order directly.</p>
        </div>
      </div>

      <AnimatePresence>
        {orderStatus && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className={`mb-8 p-6 rounded-2xl border flex items-center gap-4 ${orderStatus === 'ready' ? 'bg-success/20 border-success text-success shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 'bg-warning/20 border-warning text-warning'}`}
          >
            <BellRing size={24} className="animate-bounce" />
            <div>
              <h3 className="font-bold text-lg">{orderStatus === 'ready' ? 'Order Ready for Pickup!' : 'Order is Being Prepared'}</h3>
              <p className="text-sm opacity-80">{orderStatus === 'ready' ? 'Proceed to Express Counter 2 (South)' : 'We will notify you once it’s ready.'}</p>
            </div>
            {orderStatus === 'ready' && (
              <button 
                onClick={() => setOrderStatus(null)}
                className="ml-auto px-4 py-2 bg-success text-white rounded-xl font-bold hover:bg-success/80 transition"
              >
                Dismiss
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menu.map(item => (
          <div key={item.id} className="glass-panel rounded-2xl overflow-hidden flex flex-col group">
            <div className="h-40 overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <span className="font-medium text-primary">${item.price.toFixed(2)}</span>
              </div>
              <p className="text-sm text-gray-400 flex-1 mb-4">{item.description}</p>
              
              <div className="flex items-center justify-between mt-auto">
                {cart[item.id] ? (
                  <div className="flex items-center gap-4 bg-surface p-1 rounded-xl w-full justify-between">
                    <button onClick={() => updateCart(item.id, -1)} className="p-2 hover:bg-white/10 rounded-lg text-primary transition"><Minus size={18} /></button>
                    <span className="font-bold">{cart[item.id]}</span>
                    <button onClick={() => updateCart(item.id, 1)} className="p-2 hover:bg-white/10 rounded-lg text-primary transition"><Plus size={18} /></button>
                  </div>
                ) : (
                  <button onClick={() => updateCart(item.id, 1)} className="w-full py-2 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 font-semibold rounded-xl transition flex justify-center items-center gap-2">
                    <Plus size={18} /> Add to Order
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {totalItems > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-[280px] z-50 glass-panel border border-primary/30 rounded-2xl p-4 flex items-center justify-between shadow-[0_0_30px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-4">
              <div className="bg-primary/20 p-3 rounded-full text-primary relative">
                <ShoppingCart size={24} />
                <span className="absolute -top-2 -right-2 bg-accent text-background text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">{totalItems}</span>
              </div>
              <div>
                <p className="text-sm text-gray-400">Total Price</p>
                <p className="text-xl font-bold neon-text">${totalPrice.toFixed(2)}</p>
              </div>
            </div>
            <button 
              onClick={handleCheckout}
              className="px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-xl font-bold shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transition"
            >
              Checkout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
