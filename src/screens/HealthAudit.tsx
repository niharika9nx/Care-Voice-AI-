import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, Bot, User, Mic, Send, History, Heart, Calendar, MessageSquare, ChevronRight, Home, ClipboardCheck } from 'lucide-react';
import { Header } from '../components/Layout';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const HealthAudit: React.FC = () => {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans relative overflow-hidden">
      {/* Sidebar Drawer Overlay */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/50 z-[60]"
          />
        )}
      </AnimatePresence>

      {/* Navigation Drawer */}
      <motion.aside 
        initial={{ x: '-100%' }}
        animate={{ x: drawerOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 left-0 h-full w-[400px] max-w-[85vw] bg-surface-container-low z-[70] shadow-2xl flex flex-col border-r border-outline-variant"
      >
        {/* Profile Section */}
        <div className="p-8 bg-primary-container text-on-primary-container flex items-center gap-6">
          <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-primary-fixed shadow-lg">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDLkelwb2sgutkRwchPJm0NvuZjzu3lP-oz00yYI4s58QsVSNtQnZEtUtHuXG3TNmjmfUSejHlZRZqlQsi39Qqff4f4a1lmyFTWrQ6RRmuqWVPIt-d6AplhubgLkg_XLr8WmbrdK0lQH32Zkw4dmtuuQdnHH0u1QkOxIw76HAd6TDB844z9d2x2vHFJ9qCuqxjZhvd5L0Ct6MhRrdRfFHa-5RmUvIjagFO2c3TtH2kqEvAKUDYlHFlhzUF2_PHuGMrYTGoASmfH2Xv" 
              alt="Arthur" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-bold">Arthur</h3>
            <p className="text-sm opacity-90 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-fixed animate-pulse" />
              Elderly Care Mode Active
            </p>
          </div>
        </div>

        <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-10">
          {/* Weekly Audits */}
          <section className="space-y-4">
            <h4 className="font-label-lg font-bold text-on-surface-variant px-2 uppercase tracking-widest text-xs">Weekly Health Audits</h4>
            <div className="flex flex-col gap-3">
              <button className="w-full text-left flex items-center gap-6 p-6 rounded-2xl bg-primary-fixed text-on-primary-fixed font-bold border-l-8 border-primary shadow-md hover:brightness-105 transition-all">
                <Calendar size={28} />
                <div className="flex-1">
                  <p className="text-xl">Weekly Audit - Oct 20</p>
                  <p className="text-sm font-medium opacity-70 italic">Completed 10:00 AM</p>
                </div>
                <ChevronRight size={24} />
              </button>
              <button className="w-full text-left flex items-center gap-6 p-6 rounded-2xl bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-all group">
                <Calendar size={28} className="text-on-surface-variant" />
                <div className="flex-1">
                  <p className="text-xl font-bold">Weekly Audit - Oct 13</p>
                  <p className="text-sm font-medium opacity-60 italic">Completed Oct 13</p>
                </div>
                <ChevronRight size={24} className="text-outline group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </section>

          {/* Daily Conversations */}
          <section className="space-y-4">
            <h4 className="font-label-lg font-bold text-on-surface-variant px-2 uppercase tracking-widest text-xs">Daily Conversations</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: 'Morning Check-in - Today', time: '08:15 AM' },
                { label: 'Medication Help - Yesterday', time: '09:30 PM' },
                { label: 'General talk - Oct 22', time: '02:45 PM' }
              ].map((chat, i) => (
                <button key={i} className="w-full text-left p-5 hover:bg-surface-container-high rounded-2xl flex items-center gap-6 transition-all border border-transparent hover:border-outline-variant">
                  <MessageSquare size={24} className="text-outline" />
                  <div className="flex-1">
                    <p className="text-lg font-bold text-on-surface">{chat.label}</p>
                    <p className="text-sm font-medium text-on-surface-variant opacity-60">{chat.time}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-outline-variant bg-surface-container-low shadow-inner">
          <button 
            onClick={() => setDrawerOpen(false)}
            className="w-full h-16 bg-secondary-container text-primary font-bold text-xl rounded-2xl flex items-center justify-center gap-3 transition-colors active:scale-95"
          >
            <X size={24} /> Close Menu
          </button>
        </div>
      </motion.aside>

      {/* Main Bar */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant h-20 px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setDrawerOpen(true)}
            className="p-3 hover:bg-surface-container rounded-full transition-all active:scale-90"
          >
            <Menu size={32} className="text-primary" />
          </button>
          <h1 className="font-display font-bold text-2xl text-primary">Care Voice</h1>
        </div>
        <div className="h-12 w-12 rounded-full border-2 border-outline-variant overflow-hidden shadow-sm">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDLkelwb2sgutkRwchPJm0NvuZjzu3lP-oz00yYI4s58QsVSNtQnZEtUtHuXG3TNmjmfUSejHlZRZqlQsi39Qqff4f4a1lmyFTWrQ6RRmuqWVPIt-d6AplhubgLkg_XLr8WmbrdK0lQH32Zkw4dmtuuQdnHH0u1QkOxIw76HAd6TDB844z9d2x2vHFJ9qCuqxjZhvd5L0Ct6MhRrdRfFHa-5RmUvIjagFO2c3TtH2kqEvAKUDYlHFlhzUF2_PHuGMrYTGoASmfH2Xv" 
            alt="Arthur" 
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      {/* Audit Progress & Chat */}
      <main className="flex-grow flex flex-col gap-10 max-w-3xl mx-auto w-full px-8 py-10 pb-48">
        {/* Progress Card */}
        <section className="bg-primary-container text-on-primary-container p-8 rounded-[2rem] shadow-xl border border-outline-variant/30 space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <ClipboardCheck size={28} className="opacity-80" />
              <span className="font-label-lg uppercase tracking-widest text-sm font-bold opacity-80">Health Audit</span>
            </div>
            <span className="bg-tertiary text-on-tertiary px-5 py-2 rounded-full text-base font-bold shadow-md">Due Today</span>
          </div>
          <h2 className="font-display text-4xl font-bold lg:text-5xl">Weekly Health Check</h2>
          <div className="space-y-2">
            <div className="w-full bg-primary/30 h-4 rounded-full overflow-hidden shadow-inner">
              <motion.div 
                className="bg-primary-fixed h-full" 
                initial={{ width: 0 }}
                animate={{ width: '42%' }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </div>
            <p className="font-body-md font-bold text-xl opacity-90">Question 3 of 7</p>
          </div>
        </section>

        {/* Chat Content */}
        <section className="flex flex-col gap-8 flex-grow">
          {/* AI Bubble */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center shrink-0 shadow-sm border border-outline-variant/30">
              <Bot size={28} className="text-primary" fill="currentColor" />
            </div>
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 rounded-3xl rounded-tl-none border-2 border-outline-variant shadow-sm max-w-[85%]"
            >
              <p className="font-display text-2xl font-bold text-on-surface leading-snug">Good morning, Arthur. How did you sleep last night?</p>
            </motion.div>
          </div>

          {/* User Bubble */}
          <div className="flex items-start gap-4 flex-row-reverse">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center shrink-0 shadow-sm">
              <User size={28} className="text-on-primary-container" fill="currentColor" />
            </div>
            <motion.div 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-primary-container text-on-primary-container p-8 rounded-3xl rounded-tr-none shadow-xl max-w-[85%] border border-primary/20"
            >
              <p className="font-display text-2xl font-bold leading-snug">I slept quite well, thank you. I woke up once but fell right back to sleep.</p>
            </motion.div>
          </div>

          {/* AI Bubble 2 */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center shrink-0 shadow-sm border border-outline-variant/30">
              <Bot size={28} className="text-primary" fill="currentColor" />
            </div>
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white p-8 rounded-3xl rounded-tl-none border-2 border-outline-variant shadow-sm max-w-[85%]"
            >
              <p className="font-display text-2xl font-bold text-on-surface leading-snug">That's good to hear. Have you noticed any new discomfort in your joints this morning?</p>
            </motion.div>
          </div>

          {/* Listening State */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1 }}
            className="flex flex-col items-center justify-center p-12 border-4 border-dashed border-outline-variant rounded-[3rem] gap-4"
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }} 
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="flex gap-1"
            >
              {[1, 2, 3, 2, 1].map((h, i) => (
                <div key={i} className="w-1.5 bg-outline rounded-full" style={{ height: h * 8 }} />
              ))}
            </motion.div>
            <p className="font-display text-2xl font-bold text-on-surface-variant">Listening for your response...</p>
          </motion.div>
        </section>

        {/* Action Button */}
        <div className="pt-8">
          <button 
            className="w-full h-24 bg-primary text-on-primary font-display text-3xl font-bold rounded-[2rem] shadow-2xl hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-4"
          >
            Submit Audit
            <Send size={32} />
          </button>
        </div>
      </main>

      {/* Floating Center Mic */}
      <div className="fixed bottom-36 left-1/2 -translate-x-1/2 z-50">
        <button className="w-28 h-28 bg-primary text-on-primary mic-active-glow flex items-center justify-center rounded-full shadow-[0_15px_40px_rgba(0,84,64,0.4)] border-8 border-surface transition-transform active:scale-90 cursor-pointer">
          <Mic size={54} fill="currentColor" />
        </button>
      </div>

      {/* Bottom Nav Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container-highest/80 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.1)] rounded-t-[2.5rem] flex items-center px-8 pb-3 pt-3 border-t border-outline-variant/30 h-24">
        {[
          { label: 'Home', icon: Home, active: false, path: '/dashboard' },
          { label: 'Sched', icon: Calendar, active: false },
          { label: 'Spacer', icon: null, spacer: true },
          { label: 'Health', icon: Heart, active: true },
          { label: 'Profile', icon: User, active: false, path: '/profile' }
        ].map((item, i) => (
          <div key={i} className="flex-1 flex justify-center">
            {item.spacer ? (
              <div className="w-16 h-16" />
            ) : (
              <button 
                onClick={() => item.path && navigate(item.path)}
                className={cn(
                  "flex flex-col items-center gap-1 p-3 rounded-2xl min-w-[70px] transition-all",
                  item.active ? "text-primary bg-primary-container/30" : "text-on-surface-variant hover:bg-surface-container-low"
                )}
              >
                <item.icon size={28} fill={item.active ? "currentColor" : "none"} />
                <span className="font-bold text-sm">{item.label}</span>
              </button>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default HealthAudit;
