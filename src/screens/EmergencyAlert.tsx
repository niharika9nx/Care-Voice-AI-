import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertTriangle, 
  PhoneCall, 
  MapPin, 
  X, 
  ChevronRight,
  ShieldAlert,
  Mic,
  Home,
  Calendar,
  Heart,
  User,
  ClipboardList
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const EmergencyAlert: React.FC = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(10);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      // Simulate auto-calling emergency services
      console.log("Calling emergency services...");
    }
    return () => clearInterval(timer);
  }, [isActive, countdown]);

  const handleCancel = () => {
    setIsActive(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-error-container flex flex-col font-sans overflow-hidden">
      {/* Background Pulse Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-error rounded-full"
        />
      </div>

      <main className="relative z-10 flex-grow flex flex-col items-center px-8 py-16 text-center">
        {/* Close Button */}
        <button 
          onClick={handleCancel}
          className="absolute top-8 right-8 w-14 h-14 bg-white/20 text-error rounded-full flex items-center justify-center hover:bg-white/30 transition-all backdrop-blur-md"
        >
          <X size={32} />
        </button>

        {/* Header Icon */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-32 h-32 bg-error text-on-error rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(186,26,26,0.5)] mb-10"
        >
          <AlertTriangle size={64} fill="currentColor" />
        </motion.div>

        {/* Alert Title */}
        <h1 className="font-display text-5xl font-bold text-error mb-4 leading-tight">Emergency Alert</h1>
        <p className="font-body-lg text-on-error-container font-medium max-w-md mx-auto mb-12">
          An emergency falls was detected. Contacting your caregiver and services in:
        </p>

        {/* Countdown Timer */}
        <div className="relative w-72 h-72 mb-16">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="144" cy="144" r="130" className="stroke-white/20" strokeWidth="16" fill="none" />
            <motion.circle 
              cx="144" cy="144" r="130" 
              className="stroke-error" 
              strokeWidth="16" 
              fill="none" 
              strokeDasharray="816" 
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: 816 }}
              transition={{ duration: 10, ease: "linear" }}
              strokeLinecap="round" 
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-9xl font-black text-error">{countdown}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-6 max-w-xl">
          <button className="h-24 w-full bg-error text-on-error rounded-[2rem] flex items-center justify-center gap-6 font-display text-3xl font-bold shadow-2xl hover:brightness-110 active:scale-95 transition-all">
            <PhoneCall size={32} fill="currentColor" />
            Call Help Now
          </button>
          
          <button 
            onClick={handleCancel}
            className="h-24 w-full bg-white text-error border-4 border-error rounded-[2rem] flex items-center justify-center gap-6 font-display text-3xl font-bold hover:bg-error-container active:scale-95 transition-all"
          >
            I'm Okay, Cancel
          </button>
        </div>

        {/* Location Info */}
        <div className="mt-16 flex items-center gap-3 bg-white/40 px-8 py-4 rounded-full backdrop-blur-md ">
          <MapPin size={24} className="text-error" />
          <span className="font-bold text-on-error-container tracking-wide">LOCATION: 72 ASHBURY ST, SF</span>
        </div>
      </main>

      {/* Floating Center Mic */}
      <div className="fixed bottom-36 left-1/2 -translate-x-1/2 z-50">
        <button 
          onClick={() => navigate('/voice-assistant')}
          className="w-28 h-28 bg-primary text-on-primary flex items-center justify-center rounded-full shadow-[0_15px_40px_rgba(0,84,64,0.4)] border-8 border-surface transition-transform active:scale-95 cursor-pointer"
        >
          <Mic size={48} fill="currentColor" />
        </button>
      </div>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container-highest/80 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.1)] rounded-t-[2.5rem] flex justify-baseline items-center px-6 pb-2 pt-2 border-t border-outline-variant/30 h-28">
         {[
          { label: 'Home', icon: Home, path: '/dashboard' },
          { label: 'Reminders', icon: Calendar },
          { label: 'Health', icon: Heart, path: '/health-audit' },
          { label: 'Reports', icon: ClipboardList, path: '/reports' },
          { label: 'Profile', icon: User, path: '/profile' }
        ].map((item, i) => (
          <div key={i} className="flex-1 flex justify-center">
            <button 
              onClick={() => item.path && navigate(item.path)}
              className="flex flex-col items-center gap-1 p-2 rounded-2xl min-w-[80px] text-on-surface-variant hover:bg-surface-container-low transition-all"
            >
              <item.icon size={28} />
              <span className="font-bold text-sm">{item.label}</span>
            </button>
          </div>
        ))}
      </nav>
    </div>
  );
};

export default EmergencyAlert;
