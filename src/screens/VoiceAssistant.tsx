import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MicOff, PhoneOff, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

const VoiceAssistant: React.FC = () => {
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
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-12 space-y-4"
        >
          <h1 className="font-display text-5xl font-bold text-primary-fixed tracking-tight">Arthur, I'm listening...</h1>
          <p className="font-body-lg text-primary-fixed-dim opacity-80">Connected to your Care Assistant</p>
        </motion.div>

        {/* Voice Waveform Animation */}
        <div className="flex items-center justify-center gap-3 h-32 mb-16">
          {[0.4, 0.7, 1, 0.8, 0.5, 0.9, 0.6, 0.4].map((scale, i) => (
            <motion.div 
              key={i}
              className="w-3 bg-primary-fixed rounded-full"
              initial={{ height: 20 }}
              animate={{ height: scale * 100 }}
              transition={{
                repeat: Infinity,
                duration: 0.6,
                delay: i * 0.1,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Live Transcript */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full max-w-2xl bg-primary-container/20 backdrop-blur-xl border border-primary-fixed/20 rounded-3xl p-10 text-left shadow-2xl"
        >
          <div className="space-y-4">
            <span className="text-on-primary-container/60 font-bold uppercase tracking-widest text-xs">Live Transcript</span>
            <p className="font-display text-3xl text-primary-fixed leading-tight font-medium">
              "I'm feeling a little bit tired today, maybe we should check if I took my morning vitamins?"
            </p>
            <div className="flex items-center gap-3 mt-8">
              <div className="w-2.5 h-2.5 rounded-full bg-primary-fixed animate-pulse" />
              <span className="font-label-lg text-primary-fixed-dim italic">Transcribing...</span>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Control Actions */}
      <footer className="p-12 flex justify-center items-center gap-8 mb-8">
        <button 
          className="flex-1 max-w-[240px] h-20 bg-primary-fixed text-primary font-display text-2xl font-bold rounded-full shadow-2xl flex items-center justify-center gap-3 hover:scale-[0.98] active:scale-95 transition-all"
        >
          <MicOff size={32} fill="currentColor" />
          Mute
        </button>
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex-1 max-w-[240px] h-20 bg-error text-on-error font-display text-2xl font-bold rounded-full shadow-2xl flex items-center justify-center gap-3 hover:scale-[0.98] active:scale-95 transition-all"
        >
          <PhoneOff size={32} fill="currentColor" />
          End Call
        </button>
      </footer>

      {/* Progress Indicator */}
      <div className="fixed bottom-0 left-0 w-full h-1.5 bg-primary-fixed/10">
        <motion.div 
          className="h-full bg-primary-fixed/50" 
          initial={{ width: "0%" }}
          animate={{ width: "66%" }}
          transition={{ duration: 20, ease: "linear" }}
        />
      </div>
    </div>
  );
};

export default VoiceAssistant;
