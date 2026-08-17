import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';

export const BackgroundEffects: React.FC = () => {
  const { accentColor } = usePortfolio();
  const [isTouch, setIsTouch] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { damping: 25, stiffness: 200 });
  const smoothY = useSpring(mouseY, { damping: 25, stiffness: 200 });

  useEffect(() => {
    // Detect touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const getAccentGradient = () => {
    switch (accentColor) {
      case 'amber':
        return 'from-amber-500/12 via-yellow-500/5 to-transparent';
      case 'violet':
        return 'from-violet-500/12 via-purple-500/5 to-transparent';
      case 'rose':
        return 'from-rose-500/12 via-orange-500/5 to-transparent';
      case 'emerald':
      default:
        return 'from-emerald-500/14 via-teal-500/6 to-transparent';
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle Ambient Background Mesh Grid */}
      <div 
        className="absolute inset-0 opacity-[0.035]" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #a7f3d0 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} 
      />

      {/* Top Ambient Glow Orb */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-gradient-to-b from-emerald-600/15 via-teal-600/8 to-transparent rounded-full blur-3xl opacity-75" />

      {/* Side Ambient Glow Orb */}
      <div className="absolute top-[30%] -left-48 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/10 to-amber-500/5 rounded-full blur-[110px] opacity-60" />
      <div className="absolute top-[65%] -right-48 w-[500px] h-[500px] bg-gradient-to-bl from-amber-600/8 to-emerald-500/8 rounded-full blur-[110px] opacity-55" />

      {/* Interactive Cursor Light Glow (Desktop only) */}
      {!isTouch && (
        <motion.div
          className={`fixed -top-44 -left-44 w-88 h-88 rounded-full bg-gradient-radial ${getAccentGradient()} blur-2xl opacity-60 pointer-events-none`}
          style={{
            x: smoothX,
            y: smoothY,
          }}
        />
      )}
    </div>
  );
};
