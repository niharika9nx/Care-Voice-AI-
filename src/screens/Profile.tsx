import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Stethoscope, 
  Users, 
  Hospital, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Home, 
  Calendar, 
  Heart, 
  Mic, 
  ChevronRight,
  ClipboardList
} from 'lucide-react';
import { Header } from '../components/Layout';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const Profile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header 
        userName="John Doe" 
        userAvatar="JD" 
      />
      
      <main className="flex-grow px-8 py-12 pb-48 max-w-2xl mx-auto w-full flex flex-col items-center">
        {/* Profile Info Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-40 h-40 rounded-full bg-primary flex items-center justify-center text-white font-display text-5xl font-bold mb-6 shadow-xl">
            JD
          </div>
          <h1 className="font-display text-4xl font-bold text-on-surface">John Doe</h1>
          <p className="font-body-lg text-on-surface-variant mt-2 font-medium">72 Years Old • San Francisco, CA</p>
        </div>

        {/* Action Cards Grid */}
        <div className="grid grid-cols-2 gap-6 w-full mb-8">
          {[
            { 
              title: 'Basic Info', 
              desc: 'Name, age, address, and contacts.', 
              icon: User, 
              color: 'bg-primary text-on-primary' 
            },
            { 
              title: 'Medical Details', 
              desc: 'Medications, allergies, and history.', 
              icon: Stethoscope, 
              color: 'bg-primary text-on-primary' 
            },
            { 
              title: 'Caretaker', 
              desc: 'Primary contact and emergency alert.', 
              icon: Users, 
              color: 'bg-primary text-on-primary' 
            },
            { 
              title: 'Hospital & Doctor', 
              desc: 'Dr. Smith, Mercy General Hospital.', 
              icon: Hospital, 
              color: 'bg-primary text-on-primary' 
            }
          ].map((item, i) => (
            <motion.button 
              key={i}
              whileHover={{ y: -2 }}
              className="bg-white border border-outline-variant p-6 rounded-[1.5rem] flex flex-col gap-4 text-left shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
            >
              <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center shrink-0", item.color)}>
                <item.icon size={24} />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-on-surface">{item.title}</h3>
                <p className="font-body-sm text-on-surface-variant mt-1 leading-snug">{item.desc}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* List Actions */}
        <div className="w-full space-y-4 mb-8">
          <button className="w-full h-20 bg-white border border-outline-variant rounded-2xl px-8 flex items-center justify-between hover:bg-surface-container-low transition-all">
            <div className="flex items-center gap-4">
              <Settings className="text-secondary" size={24} />
              <span className="font-display text-xl font-bold">App Settings</span>
            </div>
            <ChevronRight className="text-outline" />
          </button>
          <button className="w-full h-20 bg-white border border-outline-variant rounded-2xl px-8 flex items-center justify-between hover:bg-surface-container-low transition-all">
            <div className="flex items-center gap-4">
              <HelpCircle className="text-secondary" size={24} />
              <span className="font-display text-xl font-bold">Help & Support</span>
            </div>
            <ChevronRight className="text-outline" />
          </button>
        </div>

        {/* Sign Out */}
        <button className="w-full h-20 border-2 border-error text-error font-display text-2xl font-bold rounded-2xl hover:bg-error/5 transition-all mb-12">
          Sign Out
        </button>
      </main>

      {/* Floating Center Mic */}
      <div className="fixed bottom-36 left-1/2 -translate-x-1/2 z-50">
        <button 
          onClick={() => navigate('/voice-assistant')}
          className="w-28 h-28 bg-primary text-on-primary flex items-center justify-center rounded-full shadow-[0_15px_40px_rgba(0,84,64,0.4)] border-8 border-surface transition-transform active:scale-95 cursor-pointer group"
        >
          <Mic size={48} fill="currentColor" className="group-hover:scale-110 transition-transform" />
          <div className="absolute inset-0 rounded-full border-2 border-primary-container animate-ping opacity-20 pointer-events-none" />
        </button>
      </div>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container-highest/80 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.1)] rounded-t-[2.5rem] flex justify-baseline items-center px-6 pb-2 pt-2 border-t border-outline-variant/30 overflow-visible h-28">
        <div className="flex-1 flex justify-center">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex flex-col items-center gap-1 text-on-surface-variant p-2 hover:bg-surface-container-low rounded-2xl transition-all min-w-[80px]"
          >
            <Home size={28} />
            <span className="font-bold text-sm">Home</span>
          </button>
        </div>
        <div className="flex-1 flex justify-center">
          <button className="flex flex-col items-center gap-1 text-on-surface-variant p-2 hover:bg-surface-container-low rounded-2xl transition-all min-w-[80px]">
            <Calendar size={28} />
            <span className="font-bold text-sm">Reminders</span>
          </button>
        </div>
        
        {/* Spacer for FAB */}
        <div className="flex-1" />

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
          <button className="flex flex-col items-center gap-1 text-primary p-2 bg-primary-container/50 rounded-2xl min-w-[80px]">
            <User size={28} fill="currentColor" />
            <span className="font-bold text-sm">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Profile;
