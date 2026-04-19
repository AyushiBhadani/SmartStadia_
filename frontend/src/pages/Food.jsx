import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Plus, Minus, BellRing, Star, Clock, Utensils, Zap, Users, ShieldCheck, Trash2, CheckCircle2, CreditCard, ChevronRight, MapPin } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function Food({ user, addNotification }) {
  const [cart, setCart] = useState({});
  const [orderStatus, setOrderStatus] = useState(null);
  const [orderId, setOrderId] = useState('');
  const [selectedCounter, setSelectedCounter] = useState('A');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentStep, setPaymentStep] = useState('form'); // form, processing, success

  const counters = [
    { id: 'A', label: 'Counter A', sub: 'Snacks', rating: 4.8, crowd: 'medium', wait: '8 mins', isBest: false, icon: <Star size={16} className="text-warning fill-warning" /> },
    { id: 'B', label: 'Counter B', sub: 'Beverages', rating: 4.2, crowd: 'low', wait: '3 mins', isBest: true, icon: <Zap size={16} className="text-accent fill-accent" /> },
    { id: 'C', label: 'Counter C', sub: 'Meals', rating: 4.5, crowd: 'high', wait: '15 mins', isBest: false, icon: <Users size={16} className="text-danger" /> }
  ];

  const foodData = {
    A: [
      { id: 1, name: "Burger 🍔", price: 120, description: "Classic stadium burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400&h=300" },
      { id: 2, name: "Fries 🍟", price: 80, description: "Crispy golden fries", image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&q=80&w=400&h=300" },
      { id: 3, name: "Sandwich 🥪", price: 100, description: "Grilled cheese sandwich", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400&h=300" },
      { id: 10, name: "Popcorn 🍿", price: 150, description: "Large butter popcorn", image: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?auto=format&fit=crop&q=80&w=400&h=300" },
      { id: 11, name: "Pepsi + Popcorn 🥤🍿", price: 200, description: "Ultimate match combo", image: "https://images.unsplash.com/photo-1595981267035-7b04d84aa1fa?auto=format&fit=crop&q=80&w=400&h=300" }
    ],
    B: [
      { id: 4, name: "Coffee ☕", price: 60, description: "Hot freshly brewed coffee", image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=400&h=300" },
      { id: 5, name: "Cold Drink 🥤", price: 50, description: "Chilled soda", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400&h=300" },
      { id: 6, name: "Juice 🧃", price: 70, description: "Fresh fruit juice", image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=400&h=300" }
    ],
    C: [
      { id: 7, name: "Pizza 🍕", price: 200, description: "Cheesy slice", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400&h=300" },
      { id: 8, name: "Biryani 🍛", price: 180, description: "Spicy and flavorful", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=400&h=300" },
      { id: 9, name: "Thali 🍱", price: 150, description: "Complete meal plate", image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=400&h=300" }
    ]
  };

  const currentMenu = foodData[selectedCounter] || [];

  const updateCart = (id, delta) => {
    const currentQty = cart[id] || 0;
    const nextQty = Math.max(0, currentQty + delta);
    
    setCart(prev => {
      const newCart = { ...prev, [id]: nextQty };
      if (nextQty === 0) delete newCart[id];
      return newCart;
    });

    if (delta > 0 && currentQty === 0) {
      toast.success('Added to cart 🛒', { id: `add-${id}` });
    }
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[id];
      return newCart;
    });
    toast('Item removed', { icon: '🗑️', id: `rem-${id}` });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const allItems = [...foodData.A, ...foodData.B, ...foodData.C];
  const totalPrice = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = allItems.find(m => m.id.toString() === id.toString());
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const tax = totalPrice * 0.05;
  const finalTotal = totalPrice + tax;

  const playNotificationSound = (type = 'ready') => {
    try {
      const urls = {
        payment: "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3",
        ready: "https://assets.mixkit.co/active_storage/sfx/1114/1114-preview.mp3"
      };
      const audio = new Audio(urls[type]);
      audio.play().catch(e => console.log('Audio error:', e));
    } catch(e) {
      console.log('Audio error:', e);
    }
  };

  const handlePayNow = () => {
    setPaymentStep('processing');
    
    setTimeout(() => {
      setPaymentStep('success');
      playNotificationSound('payment');
      
      setTimeout(() => {
        setIsPaying(false);
        setPaymentStep('form');
        toast.success('🍔 Order confirmed! Ready in 5 mins', { duration: 4000 });
        const newOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
        setOrderId(newOrderId);
        setCart({});
        setOrderStatus('preparing');
        if (addNotification) addNotification(`Order ${newOrderId} placed successfully! 🍔`);
        
        // Progression of states
        setTimeout(() => setOrderStatus('almost_ready'), 4000);
        setTimeout(() => {
          setOrderStatus('ready');
          playNotificationSound('ready');
          toast.success('🔔 Your order is ready! Please collect it.', { duration: 5000, icon: '🍔' });
          if (addNotification) addNotification(`Order ${newOrderId} is Ready for Pickup! ✅`);
        }, 8000);
      }, 2500);
      
    }, 2000);
  };

  const getCrowdColor = (crowd) => {
    if (crowd === 'low') return 'bg-success/20 text-success border-success/30';
    if (crowd === 'medium') return 'bg-warning/20 text-warning border-warning/30';
    return 'bg-danger/20 text-danger border-danger/30';
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-text uppercase tracking-tight">Express Dining</h1>
          <p className="text-textMuted mt-1 flex items-center gap-2">
            <Utensils size={16} className="text-primary" /> Skip the line. Order from your seat.
          </p>
        </div>
      </div>

      {/* Counters Selection */}
      <div className="mb-10">
        <h3 className="text-sm font-bold text-textMuted uppercase tracking-widest mb-4">Select Pickup Location</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {counters.map(counter => (
            <motion.div 
              key={counter.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedCounter(counter.id)}
              className={`relative cursor-pointer p-5 rounded-2xl border-2 transition-all overflow-hidden ${selectedCounter === counter.id ? 'border-primary bg-primary/10 shadow-[0_0_20px_rgba(59,130,246,0.15)]' : 'border-glass-border bg-glass-bg hover:border-white/20'}`}
            >
              {counter.isBest && (
                 <div className="absolute top-0 right-0 bg-accent text-background text-[10px] font-black uppercase px-3 py-1 rounded-bl-xl shadow-md">
                   Best Choice
                 </div>
              )}
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-black text-text text-lg flex items-center gap-2">
                    {counter.label} 
                    {selectedCounter === counter.id && <ShieldCheck size={16} className="text-primary" />}
                  </h4>
                  <p className="text-xs text-textMuted">{counter.sub}</p>
                </div>
                {counter.icon}
              </div>
              <div className="flex items-center gap-3 mt-4">
                <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full border ${getCrowdColor(counter.crowd)}`}>
                  {counter.crowd} Crowd
                </span>
                <span className="text-xs font-bold text-text flex items-center gap-1">
                  <Clock size={12} className="text-textMuted" /> {counter.wait} wait
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Order Status Tracking */}
      <AnimatePresence>
        {orderStatus && (
          <motion.div 
            initial={{ height: 0, opacity: 0, scale: 0.9 }} 
            animate={{ height: 'auto', opacity: 1, scale: 1 }} 
            exit={{ height: 0, opacity: 0, scale: 0.9 }}
            className={`mb-10 p-6 rounded-3xl border relative overflow-hidden flex flex-col md:flex-row items-center gap-6 ${orderStatus === 'ready' ? 'bg-success/10 border-success/50 text-success shadow-[0_20px_40px_rgba(16,185,129,0.1)]' : 'bg-warning/10 border-warning/50 text-warning'}`}
          >
            <div className={`p-4 rounded-2xl ${orderStatus === 'ready' ? 'bg-success' : 'bg-warning'} text-background shrink-0 animate-pulse`}>
              <BellRing size={28} />
            </div>
            <div className="flex-grow text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                 <h3 className="font-black text-xl tracking-tight uppercase">
                   {orderStatus === 'preparing' && 'Preparing 🍳'}
                   {orderStatus === 'almost_ready' && 'Almost Ready ⏳'}
                   {orderStatus === 'ready' && 'Ready for Pickup 🍔'}
                 </h3>
                 <span className="text-[10px] font-bold px-2 py-0.5 bg-current text-background rounded-full opacity-80">{orderId}</span>
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center gap-2 mt-2">
                <p className="text-sm opacity-90 font-medium text-text">
                  {orderStatus === 'ready' 
                    ? `Your feast is waiting for you at ${selectedCounter}.` 
                    : `We are cooking up your order at ${selectedCounter}.`}
                </p>
                {orderStatus !== 'ready' && (
                  <div className="flex items-center gap-3 md:ml-auto text-xs font-bold text-textMuted bg-surface p-2 rounded-xl">
                    <span className="flex items-center gap-1"><Clock size={12}/> {orderStatus === 'preparing' ? '5 mins' : '2 mins'}</span>
                    <span className="flex items-center gap-1"><MapPin size={12}/> 20 meters away</span>
                  </div>
                )}
              </div>
              
              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-surface rounded-full mt-4 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: orderStatus === 'preparing' ? '33%' : orderStatus === 'almost_ready' ? '66%' : '100%' }}
                  transition={{ duration: 0.5 }}
                  className={`h-full ${orderStatus === 'ready' ? 'bg-success' : 'bg-warning'}`}
                />
              </div>
            </div>
            
            {orderStatus === 'ready' && (
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setOrderStatus(null)}
                className="px-8 py-3 bg-success text-background rounded-2xl font-black transition"
              >
                GOT IT
              </motion.button>
            )}
            {orderStatus !== 'ready' && (
              <motion.div animate={{ x: ['-100%', '200%'] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} className="absolute top-0 bottom-0 w-20 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {currentMenu.length === 0 ? (
          <div className="col-span-full py-12 text-center glass-panel rounded-3xl border border-glass-border">
            <h3 className="text-xl font-bold text-textMuted">No items available</h3>
            <p className="text-sm text-textMuted/70 mt-2">Try selecting a different counter or check back later.</p>
          </div>
        ) : (
          currentMenu.map(item => (
            <motion.div 
              key={item.id} 
              layout
              className="glass-panel rounded-[2.5rem] overflow-hidden flex flex-col group border-glass-border hover:border-primary/30 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden bg-surface">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=400&h=300' }}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700 opacity-80 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
                <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-accent flex items-center gap-1">
                  <Star size={12} fill="currentColor"/> 4.8
                </div>
                <div className="absolute bottom-4 left-6">
                   <p className="text-2xl font-black text-text">₹{item.price}</p>
                </div>
              </div>
              
              <div className="p-6 md:p-8 flex-1 flex flex-col bg-glass-bg">
                <h3 className="font-black text-xl mb-2 text-text uppercase tracking-tight">{item.name}</h3>
                <p className="text-sm text-textMuted font-medium leading-relaxed flex-1 mb-6">{item.description}</p>
                
                <div className="flex items-center justify-between mt-auto">
                  {cart[item.id] ? (
                    <div className="flex items-center gap-6 bg-surface p-1.5 rounded-2xl w-full justify-between border border-glass-border shadow-inner">
                      <motion.button whileTap={{ scale: 0.9 }} onClick={() => updateCart(item.id, -1)} className="w-10 h-10 flex items-center justify-center hover:bg-glass-border rounded-xl text-primary transition"><Minus size={18} /></motion.button>
                      <span className="font-black text-lg text-text">{cart[item.id]}</span>
                      <motion.button whileTap={{ scale: 0.9 }} onClick={() => updateCart(item.id, 1)} className="w-10 h-10 flex items-center justify-center hover:bg-glass-border rounded-xl text-primary transition"><Plus size={18} /></motion.button>
                    </div>
                  ) : (
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={() => updateCart(item.id, 1)} className="group/btn w-full py-3.5 border-2 border-primary text-primary hover:bg-primary/10 font-black rounded-2xl transition-all flex justify-center items-center gap-2">
                      ADD <Plus size={18} className="group-hover/btn:rotate-90 transition-transform" />
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Cart Summary Panel */}
      <AnimatePresence>
        {totalItems > 0 && (
          <>
            {isCartOpen && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
                onClick={() => setIsCartOpen(false)}
              />
            )}
            <motion.div 
              initial={{ y: 150, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 150, opacity: 0 }}
              className={`fixed z-50 glass-panel border border-primary/40 rounded-t-[2.5rem] md:rounded-3xl shadow-[0_-20px_60px_rgba(0,0,0,0.5)] transition-all duration-300 overflow-hidden ${
                isCartOpen 
                  ? 'bottom-0 left-0 right-0 md:bottom-8 md:left-1/2 md:-translate-x-1/2 md:w-[500px] h-[70vh] md:h-auto md:max-h-[80vh] flex flex-col' 
                  : 'bottom-24 md:bottom-8 right-4 left-4 md:left-1/2 md:-translate-x-1/2 md:w-[450px] p-4 flex flex-row items-center cursor-pointer'
              }`}
            >
              {!isCartOpen ? (
                // Compact View
                <div className="flex items-center justify-between w-full" onClick={() => setIsCartOpen(true)}>
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/20 w-12 h-12 rounded-xl flex items-center justify-center text-primary relative">
                      <ShoppingCart size={24} />
                      <span className="absolute -top-2 -right-2 bg-accent text-background text-xs font-black min-w-[20px] h-5 flex items-center justify-center rounded-full border-2 border-surface px-1">{totalItems}</span>
                    </div>
                    <div>
                      <p className="text-[10px] text-textMuted font-black uppercase tracking-[0.2em] mb-0.5">Total</p>
                      <p className="text-xl font-black text-text">₹{totalPrice.toFixed(2)}</p>
                    </div>
                  </div>
                  <button className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-text rounded-xl font-black shadow-lg text-sm">
                    View Cart
                  </button>
                </div>
              ) : (
                // Expanded View
                <div className="flex flex-col h-full p-6">
                  <div className="flex justify-between items-center mb-6 pb-4 border-b border-glass-border">
                    <h3 className="text-2xl font-black flex items-center gap-3 text-text"><ShoppingCart /> Your Cart</h3>
                    <button onClick={() => setIsCartOpen(false)} className="p-2 bg-surface rounded-full text-textMuted hover:text-text transition">✕</button>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto pr-2 space-y-4 no-scrollbar">
                    {Object.entries(cart).map(([id, qty]) => {
                      const item = allItems.find(m => m.id.toString() === id.toString());
                      if (!item) return null;
                      return (
                        <div key={id} className="flex justify-between items-center bg-surface/50 p-3 rounded-2xl border border-glass-border">
                          <div className="flex items-center gap-3">
                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                            <div>
                              <p className="font-bold text-text text-sm">{item.name}</p>
                              <p className="text-textMuted text-xs">₹{item.price} x {qty}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="font-black text-text">₹{(item.price * qty).toFixed(2)}</p>
                            <button onClick={() => removeFromCart(id)} className="text-danger/60 hover:text-danger transition p-2 bg-danger/10 rounded-lg">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 pt-4 border-t border-glass-border space-y-4 shrink-0 bg-surface/30 p-2 rounded-2xl">
                    <div className="flex justify-between items-center text-textMuted text-sm font-medium">
                      <span>Pickup at:</span>
                      <span className="text-primary font-bold">{selectedCounter}</span>
                    </div>
                    <div className="flex justify-between items-center text-xl">
                      <span className="font-black text-textMuted">Subtotal</span>
                      <span className="font-black text-2xl text-text">₹{totalPrice.toFixed(2)}</span>
                    </div>
                    <motion.button 
                      whileHover={totalItems > 0 ? { scale: 1.02 } : {}} 
                      whileTap={totalItems > 0 ? { scale: 0.98 } : {}}
                      disabled={totalItems === 0}
                      onClick={() => setIsPaying(true)}
                      className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-text rounded-2xl font-black shadow-[0_10px_30px_rgba(59,130,246,0.4)] text-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:shadow-none"
                    >
                      Checkout
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Payment Modal */}
      <AnimatePresence>
        {isPaying && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsPaying(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-panel w-full max-w-md p-8 rounded-[2.5rem] relative z-10 border border-glass-border shadow-2xl"
            >
              {paymentStep === 'form' && (
                <>
                  <button onClick={() => setIsPaying(false)} className="absolute top-6 right-6 text-textMuted hover:text-text transition">✕</button>
                  <h2 className="text-2xl font-black text-text uppercase tracking-tight mb-6 flex items-center gap-3">
                    <CreditCard className="text-primary"/> Secure Payment
                  </h2>
                  
                  <div className="space-y-4 mb-8 bg-surface/50 p-6 rounded-2xl border border-glass-border">
                    <div className="flex justify-between text-sm text-textMuted">
                      <span>Subtotal</span>
                      <span className="text-text font-bold">₹{totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-textMuted">
                      <span>Tax (5%)</span>
                      <span className="text-text font-bold">₹{tax.toFixed(2)}</span>
                    </div>
                    <div className="h-px w-full bg-glass-border my-2"></div>
                    <div className="flex justify-between text-xl font-black text-text">
                      <span>Total</span>
                      <span>₹{finalTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <motion.button 
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={handlePayNow}
                      className="w-full py-4 bg-primary text-white rounded-2xl font-black flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(59,130,246,0.3)] transition"
                    >
                      Pay with UPI / Card (Demo) ₹{finalTotal.toFixed(2)} <ChevronRight size={18} />
                    </motion.button>
                  </div>
                </>
              )}

              {paymentStep === 'processing' && (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                  <h2 className="text-2xl font-black text-text mb-2">Processing Payment... ⏳</h2>
                  <p className="text-textMuted">Please wait securely.</p>
                </div>
              )}

              {paymentStep === 'success' && (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} 
                    className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)]"
                  >
                    <CheckCircle2 size={40} className="text-success" />
                  </motion.div>
                  <h2 className="text-2xl font-black text-text mb-2">✅ Payment Successful!</h2>
                  <p className="text-textMuted text-lg font-medium">Your order is being prepared 🍳</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
