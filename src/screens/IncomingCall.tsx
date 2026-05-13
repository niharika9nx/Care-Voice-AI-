import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, PhoneOff, Bot, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

const IncomingCall: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-primary flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <header className="w-full px-8 h-20 flex justify-between items-center z-10">
        <div className="flex items-center gap-3 text-primary-fixed">
          <HelpCircle size={28} />
          <span className="font-display font-bold text-2xl">Care Voice</span>
        </div>
        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary-fixed shadow-lg">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhW9tG6ziVqaiLTGoHgFIQql2DOp93CK1uGMN76EmLzUHhwyG0F3rO4-VfxcmSJww0NZedea5bQl2JY7GGFBOL2ZxmArQC03KtYL-EKtf0rlEBPBSxbGy9dj4CO66LsGOBHsHUIkxYPOEgz_CaVB1ai_eyyLQOVvkOCSpVLX46QtotgS0PGRJ1hc-UgOsDNtrmag7UEuYjlqo8oX8ZWkGmwhw8cNYRiDpt4y8-1LwuJQp0lo-gmt6kr4vLHVg5H6-KlDTVP4VyonYu" 
            alt="Arthur" 
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-8 text-center relative">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 space-y-4"
        >
          <h1 className="font-display text-5xl font-bold text-primary-fixed tracking-tight">Incoming Call from AI Caretaker</h1>
          <div className="inline-block px-10 py-3 bg-primary-container/40 rounded-full border border-primary-fixed/30 shadow-inner">
            <p className="font-display text-2xl text-primary-fixed font-semibold">Medication Check-in: Aspirin Reminder</p>
          </div>
        </motion.div>

        {/* Pulsating Caller Icon */}
        <div className="relative mb-16">
          <motion.div 
            className="absolute inset-0 bg-primary-fixed rounded-full"
            animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <motion.div 
            className="absolute inset-0 bg-primary-fixed rounded-full"
            animate={{ scale: [1, 1.5], opacity: [0.4, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
          />
          <div className="relative w-40 h-40 bg-primary-fixed rounded-full flex items-center justify-center shadow-2xl">
            <Bot size={80} className="text-primary" fill="currentColor" />
          </div>
        </div>

        <p className="font-display text-3xl text-primary-fixed-dim opacity-90 animate-pulse font-medium">Call incoming...</p>
      </main>

      {/* Accept/Decline Actions */}
      <footer className="p-16 flex justify-center items-center gap-24 mb-12">
        <div className="flex flex-col items-center gap-6">
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-24 h-24 bg-error text-on-error rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-90 transition-all border-4 border-error/20"
          >
            <PhoneOff size={44} fill="currentColor" />
          </button>
          <span className="font-display text-2xl font-bold text-primary-fixed">Decline</span>
        </div>
        
        <div className="flex flex-col items-center gap-6">
          <button 
            onClick={() => navigate('/voice-assistant')}
            className="w-24 h-24 bg-primary-fixed text-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-90 transition-all border-4 border-white/20"
          >
            <Phone size={44} fill="currentColor" />
          </button>
          <span className="font-display text-2xl font-bold text-primary-fixed">Accept</span>
        </div>
      </footer>

      {/* Progress Animated Footer */}
      <div className="fixed bottom-0 left-0 w-full h-2 bg-primary-fixed/10">
        <motion.div 
          className="h-full bg-primary-fixed/50 w-full" 
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      </div>
    </div>
  );
};

export default IncomingCall;
