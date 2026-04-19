import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare, Send, CheckCircle2, Loader2, Camera, UserX } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [hasPhoto, setHasPhoto] = useState(false);

  const tags = ['Food Quality', 'Seat Comfort', 'Cleanliness', 'App Experience', 'Staff Behavior', 'Wait Times'];

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error('Please provide a rating');
      return;
    }
    if (!feedback.trim()) {
      toast.error('Please tell us about your experience');
      return;
    }

    setIsSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
      const feedbackData = {
        rating,
        tags: selectedTags,
        feedback,
        isAnonymous,
        hasPhoto,
        timestamp: new Date().toISOString()
      };

      // Store in localStorage
      const existing = JSON.parse(localStorage.getItem('smartstadia_feedback') || '[]');
      localStorage.setItem('smartstadia_feedback', JSON.stringify([...existing, feedbackData]));

      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="flex items-center justify-center min-h-[60vh]"
      >
        <div className="glass-panel p-10 rounded-3xl border border-glass-border flex flex-col items-center text-center max-w-md">
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 bg-success/20 text-success rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)]"
          >
            <CheckCircle2 size={40} />
          </motion.div>
          <h2 className="text-3xl font-black text-text uppercase tracking-tight mb-2">🎉 Thank you!</h2>
          <p className="text-textMuted mb-8">Your feedback is incredibly valuable and helps us improve the SmartStadia experience.</p>
          <button 
            onClick={() => {
              setIsSubmitted(false);
              setRating(0);
              setSelectedTags([]);
              setFeedback('');
              setIsAnonymous(false);
              setHasPhoto(false);
            }} 
            className="px-8 py-3 bg-surface hover:bg-glass-bg border border-glass-border rounded-xl font-bold transition"
          >
            Submit Another
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto pb-12">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-text uppercase tracking-tight flex items-center gap-3">
          <MessageSquare className="text-primary" size={32} /> Provide Feedback
        </h2>
        <p className="text-textMuted mt-1">Tell us how we can make your stadium experience even better.</p>
      </div>

      <div className="glass-panel p-8 rounded-[2.5rem] border border-glass-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        
        <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
          {/* Star Rating */}
          <div className="flex flex-col items-center text-center">
            <h3 className="text-lg font-bold text-text mb-4">How was your experience? <span className="text-danger">*</span></h3>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                  key={star}
                  type="button"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  className="p-1 focus:outline-none"
                >
                  <Star 
                    size={40} 
                    className={`transition-colors duration-200 ${
                      (hoveredStar || rating) >= star 
                        ? 'text-warning fill-warning drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]' 
                        : 'text-textMuted/30'
                    }`} 
                  />
                </motion.button>
              ))}
            </div>
          </div>

          <hr className="border-glass-border" />

          {/* Multi-select Tags */}
          <div>
            <h3 className="text-sm font-bold text-textMuted uppercase tracking-widest mb-4">What did you like?</h3>
            <div className="flex flex-wrap gap-3">
              {tags.map(tag => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                    selectedTags.includes(tag) 
                      ? 'bg-primary/20 text-primary border-primary shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                      : 'bg-surface text-textMuted border-glass-border hover:bg-glass-bg'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Textarea */}
          <div>
            <h3 className="text-sm font-bold text-textMuted uppercase tracking-widest mb-4">Suggestions for improvement <span className="text-danger">*</span></h3>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Tell us what we can do better..."
              className="w-full bg-surface border border-glass-border rounded-2xl p-4 min-h-[120px] focus:outline-none focus:border-primary text-text resize-none transition-colors"
            ></textarea>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-surface/50 p-4 rounded-2xl border border-glass-border">
            <button 
              type="button"
              onClick={() => setHasPhoto(!hasPhoto)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition border ${hasPhoto ? 'bg-primary/20 text-primary border-primary' : 'bg-surface text-textMuted border-glass-border hover:bg-glass-bg'}`}
            >
              <Camera size={16} /> {hasPhoto ? 'Photo Attached (1)' : 'Attach Photo'}
            </button>
            
            <button 
              type="button"
              onClick={() => setIsAnonymous(!isAnonymous)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition border ${isAnonymous ? 'bg-warning/20 text-warning border-warning' : 'bg-surface text-textMuted border-glass-border hover:bg-glass-bg'}`}
            >
              <UserX size={16} /> {isAnonymous ? 'Submitting Anonymously' : 'Submit as Myself'}
            </button>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={rating === 0 || !feedback.trim() || isSubmitting}
            className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-black rounded-2xl shadow-[0_10px_30px_rgba(59,130,246,0.4)] disabled:opacity-50 disabled:shadow-none transition flex items-center justify-center gap-2 text-lg"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={20} className="animate-spin" /> Submitting...
              </>
            ) : (
              <>
                <Send size={20} /> Submit Feedback
              </>
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
