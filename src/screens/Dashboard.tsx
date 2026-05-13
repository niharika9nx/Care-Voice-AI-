import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Calendar, Heart, User, Mic, Pill, Droplets, Dumbbell, Stethoscope, Utensils, Plus, CheckCircle2, History, ChevronRight } from 'lucide-react';
import { Header } from '../components/Layout';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Header 
        userName="Martha" 
        userAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDVyjO2vEShOrKmLnWmvPVzvhd8wrjj5Q7IpnvO5gCCfUEeT0m0dcU00fIuNHpM4XI777JiUVOGLg_frbvnuhyB5P9mRLZlE3J10i7inXPlgWXRQPGW39Djxe6ZxZAVV-VK-fSQbTXjqCzIiz0rvHMl0ubjf98msp7p0v2PqfZKaI0Ny4snR8G73T5d-xs_Kbq6fYB-e-x2QHy2y8scl0HhEgdJw7icWKABRmtWiWsXz9wI0lx-rZUlHn0dF6jJMjbSxIupij8j4emt" 
      />
      
      <main className="flex-grow px-8 py-12 pb-48 max-w-4xl mx-auto w-full">
        {/* Welcome Section */}
        <section className="mb-12">
          <h2 className="font-display text-5xl font-bold text-on-surface tracking-tight">Good morning, Martha 👋</h2>
          <p className="font-body-lg text-on-surface-variant mt-2">Thursday, October 24</p>
        </section>

        {/* Mood Card */}
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="bg-primary-container text-on-primary-container p-8 rounded-[2rem] mb-12 shadow-lg flex items-center justify-between border border-outline-variant/20"
        >
          <div className="space-y-2">
            <p className="font-label-lg uppercase tracking-widest opacity-80">Today's Mood</p>
            <p className="font-display text-4xl font-bold">Feeling Great</p>
            <p className="font-body-md opacity-90 leading-snug">You've reached 85% of your wellness goal today.</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="text-6xl font-display font-bold">85</div>
            <Heart size={32} fill="currentColor" className="opacity-80" />
          </div>
        </motion.div>

        {/* Voice Hub */}
        <section className="bg-surface-container-low border-2 border-outline-variant p-10 rounded-[2.5rem] mb-12 flex flex-col items-center text-center shadow-sm">
          <button 
            onClick={() => navigate('/voice-assistant')}
            className="bg-primary w-36 h-32 rounded-full flex items-center justify-center text-on-primary shadow-2xl mb-8 hover:scale-105 active:scale-95 transition-all mic-glow border-4 border-primary-container/20 group"
          >
            <Mic size={56} fill="currentColor" />
          </button>
          <div className="space-y-2">
            <h3 className="font-display text-3xl font-bold text-primary">Tap to talk to Care Voice</h3>
            <p className="font-body-lg text-on-surface-variant">I'm here to help with anything you need</p>
          </div>
        </section>

        {/* Quick Stats Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Today's Section */}
          <div className="md:col-span-2 flex justify-between items-end mb-2">
            <h3 className="font-display text-3xl font-bold text-on-surface">Today's Tasks</h3>
            <span className="font-bold text-on-surface-variant">March 24</span>
          </div>

          {[
            { title: 'Take Metformin', time: '8:00 AM • Daily', icon: Pill, status: 'Done', statusColor: 'bg-[#e8f5e9] text-[#2e7d32]', iconColor: 'bg-primary-fixed text-primary' },
            { title: 'Hydration Break', time: '2:00 PM • Every 4 hours', icon: Droplets, status: 'Pending', statusColor: 'bg-primary-container text-on-primary-container', iconColor: 'bg-primary-container text-on-primary-container' },
            { title: 'Evening Walk', time: '5:00 PM • Garden Path', icon: Dumbbell, status: 'Missed', statusColor: 'bg-tertiary-fixed text-on-tertiary-fixed', iconColor: 'bg-tertiary-fixed text-on-tertiary-fixed' },
          ].map((item, i) => (
            <button 
              key={i}
              className="bg-surface-container-low border border-outline-variant p-8 rounded-[2rem] flex items-center gap-8 shadow-sm hover:bg-surface-container-high transition-all text-left"
            >
              <div className={cn("w-20 h-20 rounded-full flex items-center justify-center shrink-0", item.iconColor)}>
                <item.icon size={40} />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="font-display text-2xl font-bold text-on-surface">{item.title}</h4>
                <p className="font-body-md text-on-surface-variant font-medium">{item.time}</p>
              </div>
              <div className={cn("px-6 py-2 rounded-full font-bold text-lg flex items-center gap-2", item.statusColor)}>
                {item.status === 'Done' && <CheckCircle2 size={20} fill="currentColor" />}
                {item.status}
              </div>
            </button>
          ))}
        </div>

        {/* Upcoming Section */}
        <section className="mb-12">
          <h3 className="font-display text-3xl font-bold text-on-surface mb-8">Upcoming</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface-container p-8 rounded-[2rem] border border-outline-variant space-y-6">
              <div className="flex justify-between items-start">
                <Stethoscope size={48} className="text-primary" />
                <span className="font-bold text-on-surface-variant uppercase tracking-widest">Tomorrow</span>
              </div>
              <div>
                <h4 className="font-display text-2xl font-bold">Physiotherapy</h4>
                <p className="font-body-lg text-on-surface-variant">10:30 AM • City Health Center</p>
              </div>
            </div>
            <div className="bg-surface-container p-8 rounded-[2rem] border border-outline-variant space-y-6">
              <div className="flex justify-between items-start">
                <Utensils size={48} className="text-primary" />
                <span className="font-bold text-on-surface-variant uppercase tracking-widest">Wed, Mar 26</span>
              </div>
              <div>
                <h4 className="font-display text-2xl font-bold">Low Sodium Lunch</h4>
                <p className="font-body-lg text-on-surface-variant">12:30 PM • Home</p>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Activity List */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-display text-3xl font-bold text-on-surface">Recent Activity</h3>
            <button 
              onClick={() => navigate('/reports')}
              className="text-primary font-bold flex items-center gap-1 hover:underline"
            >
              See all Reports <ChevronRight size={20} />
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { label: 'Blood Pressure Logged', detail: '120/80 - Optimal', time: '1h ago' },
              { label: 'Asked about diet', detail: 'Advice on potassium intake', time: '3h ago' },
              { label: 'Morning Walk Goal', detail: '30 mins completed', time: '5h ago' }
            ].map((activity, i) => (
              <div key={i} className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-xl">{activity.label}</p>
                    <p className="text-on-surface-variant">{activity.detail}</p>
                  </div>
                </div>
                <span className="font-medium text-on-surface-variant opacity-60">{activity.time}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Add Reminder FAB */}
      <button className="fixed right-10 bottom-32 bg-primary text-on-primary h-20 px-10 rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 active:scale-95 transition-all z-40 border border-primary-container/20">
        <Plus size={36} />
        <span className="font-display text-2xl font-bold">Add Reminder</span>
      </button>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container-highest/80 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.1)] rounded-t-[2.5rem] flex justify-baseline items-center px-6 pb-2 pt-2 border-t border-outline-variant/30 overflow-visible h-28">
        <div className="flex-1 flex justify-center">
          <button className="flex flex-col items-center gap-1 text-primary p-2 bg-primary-container/50 rounded-2xl min-w-[80px]">
            <Home size={28} fill="currentColor" />
            <span className="font-bold text-sm">Home</span>
          </button>
        </div>
        <div className="flex-1 flex justify-center">
          <button className="flex flex-col items-center gap-1 text-on-surface-variant p-2 hover:bg-surface-container-low rounded-2xl transition-all min-w-[80px]">
            <Calendar size={28} />
            <span className="font-bold text-sm">Sched</span>
          </button>
        </div>
        
        {/* Central Voice FAB */}
        <div className="flex-1 flex justify-center relative -top-12">
          <button 
            onClick={() => navigate('/voice-assistant')}
            className="w-24 h-24 bg-primary text-on-primary rounded-full flex items-center justify-center mic-glow shadow-2xl border-6 border-surface active:scale-90 transition-all cursor-pointer"
          >
            <Mic size={44} fill="currentColor" />
          </button>
        </div>

        <div className="flex-1 flex justify-center">
          <button 
            onClick={() => navigate('/health-audit')}
            className="flex flex-col items-center gap-1 text-on-surface-variant p-2 hover:bg-surface-container-low rounded-2xl transition-all min-w-[80px]"
          >
            <Heart size={28} />
            <span className="font-bold text-sm">Health</span>
          </button>
        </div>
        <div className="flex-1 flex justify-center">
          <button 
            onClick={() => navigate('/profile')}
            className="flex flex-col items-center gap-1 text-on-surface-variant p-2 hover:bg-surface-container-low rounded-2xl transition-all min-w-[80px]"
          >
            <User size={28} />
            <span className="font-bold text-sm">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Dashboard;
