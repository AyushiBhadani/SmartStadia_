import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Spring animation for smooth catching up to the cursor
  const springX = useSpring(mousePosition.x, { stiffness: 50, damping: 20 });
  const springY = useSpring(mousePosition.y, { stiffness: 50, damping: 20 });
  
  // Slower springs for trailing effect
  const springXSlow = useSpring(mousePosition.x, { stiffness: 30, damping: 30 });
  const springYSlow = useSpring(mousePosition.y, { stiffness: 30, damping: 30 });

  // Update springs when mouse moves
  useEffect(() => {
    springX.set(mousePosition.x);
    springY.set(mousePosition.y);
    springXSlow.set(mousePosition.x);
    springYSlow.set(mousePosition.y);
  }, [mousePosition, springX, springY, springXSlow, springYSlow]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
      {/* Base Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      
      {/* Primary Interactive Orb (Follows Mouse closely) */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full mix-blend-screen opacity-30 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)',
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Secondary Interactive Orb (Trails Behind) */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full mix-blend-screen opacity-20 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, var(--color-secondary) 0%, transparent 70%)',
          x: springXSlow,
          y: springYSlow,
          translateX: '-30%',
          translateY: '-40%',
        }}
      />

      {/* Static Slow Moving Blobs */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-accent/10 blur-[120px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }}></div>
      <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '12s' }}></div>
      
      {/* Optional: Add some floating small particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full opacity-20 blur-[1px]"
          animate={{
            y: [0, -20, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: 3 + Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
