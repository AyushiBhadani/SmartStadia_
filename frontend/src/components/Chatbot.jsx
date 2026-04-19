import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Zap, CloudLightning, Users, MapPin, Coffee, AlertTriangle, Navigation, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Chatbot({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hello! 👋 I am Pulse, your smart stadium assistant. How can I help you today?', suggestions: ['Check Weather', 'Crowd Status', 'Order Food'] }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const generateResponse = (text) => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('weather') || lowerText.includes('rain')) {
      return { 
        text: "The weather is currently clear ☀️, but our systems predict a 30% chance of light rain later tonight 🌧️. Don't worry, the stadium roof will close automatically if needed!", 
        suggestions: ['Crowd Status', 'Match Delay']
      };
    } else if (lowerText.includes('crowd') || lowerText.includes('busy')) {
      return {
        text: `🚶‍♂️ Gate ${user?.gate || 'A'} is the best choice right now! Less crowd and faster entry 👍. The main concourse near Zone ${user?.zone || 'A'} is also looking clear.`,
        suggestions: ['Nearest Exit', 'Order Food']
      };
    } else if (lowerText.includes('exit') || lowerText.includes('leave')) {
      return {
        text: `Your nearest safe exit from Seat ${user?.seat || 'A1'} is Exit 4 🚪. It's located just to your left down the main stairs. Safe travels!`,
        suggestions: ['Crowd Status', 'Check Weather']
      };
    } else if (lowerText.includes('food') || lowerText.includes('hungry') || lowerText.includes('drink')) {
      return {
        text: "Craving something? 🍔 You can order food directly from the 'Food' tab in your app. The nearest concession stand is 'Burger Hub'—just 2 minutes away and there's almost no queue! ⚡",
        suggestions: ['Check Crowd']
      };
    } else if (lowerText.includes('delay') || lowerText.includes('start')) {
      return {
        text: "The match is right on schedule! ⚽ Kickoff is exactly in 45 minutes. Grab your snacks now!",
        suggestions: ['Order Food', 'Find Seat']
      };
    } else if (lowerText.includes('emergency') || lowerText.includes('help')) {
      return {
        text: "🚨 If this is a medical or security emergency, please use the red 'EMERGENCY ASSISTANCE' button on your dashboard immediately, or click the link below.",
        suggestions: ['Medical Emergency']
      };
    } else {
      return {
        text: "I'm still learning! 🤖 But I can definitely help you check the weather ☁️, find the best food counters 🍕, or check the crowd status 👥. What do you need?",
        suggestions: ['Check Weather', 'Crowd Status', 'Order Food']
      };
    }
  };

  const handleSend = (text = input) => {
    if (!text.trim()) return;

    const newMsg = { id: Date.now(), type: 'user', text };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(text);
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        text: response.text,
        suggestions: response.suggestions
      };
      setIsTyping(false);
      setMessages(prev => [...prev, botResponse]);
    }, 1200);
  };

  return (
    <>
      {/* Floating Button */}
      <div className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 ${isOpen ? 'hidden' : 'block'}`}>
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => setIsOpen(true)}
          className="relative group w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent text-background shadow-[0_0_25px_rgba(34,211,238,0.6)] flex items-center justify-center border-2 border-background"
        >
          <Bot size={28} className="animate-pulse" />
          
          {/* Tooltip */}
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-black/85 border border-white/10 p-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] w-52 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none transform translate-x-2 group-hover:translate-x-0 duration-300">
            <p className="text-sm font-bold text-white mb-1">Pulse – Smart Assistant</p>
            <p className="text-xs text-gray-300 leading-tight">Get help, navigation & live insights</p>
          </div>
        </motion.button>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", bounce: 0.3 }}
            className="fixed bottom-6 right-6 md:bottom-10 md:right-10 w-[90vw] md:w-[380px] h-[550px] max-h-[80vh] glass-panel rounded-3xl flex flex-col z-50 border border-glass-border overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="bg-glass-border p-4 border-b border-glass-border flex justify-between items-center backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent shadow-[0_0_10px_rgba(34,211,238,0.4)]">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-text leading-tight">Pulse 🤖</h3>
                  <p className="text-[10px] text-accent uppercase tracking-wider font-bold">Online</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-textMuted hover:text-text transition p-2 bg-glass-border rounded-full">
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
              {messages.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id}
                  className={`flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm shadow-sm ${
                    msg.type === 'user' 
                      ? 'bg-primary text-white rounded-br-none font-medium' 
                      : 'bg-glass-bg text-text rounded-bl-none border border-glass-border'
                  }`}>
                    {msg.text}
                  </div>
                  
                  {/* Smart Suggestions under bot message */}
                  {msg.type === 'bot' && msg.suggestions && msg.id === messages[messages.length - 1].id && (
                    <motion.div 
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                      className="flex flex-wrap gap-2 mt-2"
                    >
                      {msg.suggestions.map((s, i) => (
                        <button
                          key={i}
                          onClick={() => handleSend(s)}
                          className="px-3 py-1.5 bg-accent/10 hover:bg-accent/20 border border-accent/30 text-accent rounded-full text-[11px] font-bold transition-all hover:scale-105 active:scale-95"
                        >
                          {s}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-glass-bg p-3 rounded-2xl rounded-bl-none border border-glass-border flex gap-1 items-center h-10 px-4">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 pt-2 border-t border-glass-border bg-surface/50">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask Pulse anything..."
                  className="w-full bg-glass-border border border-glass-border rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:border-accent text-sm text-text transition-colors"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-accent disabled:opacity-50 disabled:cursor-not-allowed hover:bg-glass-bg rounded-lg transition"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
