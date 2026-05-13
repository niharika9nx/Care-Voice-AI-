import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <main className="flex-grow flex flex-col items-center justify-center px-8 py-12">
        {/* Brand Identity */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center space-y-6 mb-12"
        >
          <div className="w-32 h-32 rounded-full bg-primary-container flex items-center justify-center mb-2 shadow-lg shadow-primary/10">
            <ShieldCheck size={64} className="text-on-primary-container" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-5xl font-bold text-primary tracking-tight">Care Voice</h1>
            <p className="font-body-lg text-on-surface-variant max-w-xs mx-auto">Your caring companion</p>
          </div>
        </motion.div>

        {/* Hero Image Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-md relative rounded-[2rem] overflow-hidden mb-12 aspect-square border border-outline-variant shadow-sm"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBTcZ47LpbWGlOQdk8Ks9jhCtyKJRrSMqSaEiU4peitDk3ES6nJQkt6FXHYfKUe9VrgwTTrE31s757mYj5SOVrXJbdtZSTljp0w3ImN7QalCmHf6pQYclDJc_iQH1Uz52r1Pe7Fs7Ah4mdMMHbxlnyCobLN_LGyd1QXBocFQ9pXr-Vum_3dbAa_dkNgbEZs6z81VxeLW_w27Cw0p2wUkd7kxr71yf57wKS65MrBLiOqB6tL6fogeWCKbbSlsGtFKTFo03XAQl0ujIg" 
            alt="Supportive Care" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6 p-6 bg-surface/80 backdrop-blur-md rounded-2xl border border-white/20">
            <p className="font-label-lg text-primary text-center">Accessible support at your fingertips.</p>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full max-w-md flex flex-col gap-6"
        >
          <button 
            onClick={() => navigate('/setup/profile')}
            className="h-16 w-full bg-primary text-on-primary font-display text-xl font-semibold rounded-2xl shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            Get Started
            <ArrowRight size={24} />
          </button>
          
          <button 
            onClick={() => navigate('/dashboard')}
            className="h-16 w-full bg-secondary-container text-primary font-display text-xl font-semibold rounded-2xl hover:bg-surface-container-high active:scale-[0.98] transition-all flex items-center justify-center"
          >
            I already have an account
          </button>
        </motion.div>
      </main>

      <footer className="py-8 text-center">
        <p className="font-body-md text-outline opacity-60">Version 2.4.0 • Secure & Encrypted</p>
      </footer>
      
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/10 via-primary/30 to-primary/10 pointer-events-none"></div>
    </div>
  );
};

export default Welcome;
