import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  History, 
  ChevronRight, 
  CheckCircle2, 
  HelpCircle, 
  Home, 
  Calendar, 
  Heart, 
  User, 
  Mic, 
  ClipboardList,
  AlertTriangle,
  FileText
} from 'lucide-react';
import { Header } from '../../components/Layout';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

const ReportsList: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header 
        userName="Arthur" 
        userAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDhW9tG6ziVqaiLTGoHgFIQql2DOp93CK1uGMN76EmLzUHhwyG0F3rO4-VfxcmSJww0NZedea5bQl2JY7GGFBOL2ZxmArQC03KtYL-EKtf0rlEBPBSxbGy9dj4CO66LsGOBHsHUIkxYPOEgz_CaVB1ai_eyyLQOVvkOCSpVLX46QtotgS0PGRJ1hc-UgOsDNtrmag7UEuYjlqo8oX8ZWkGmwhw8cNYRiDpt4y8-1LwuJQp0lo-gmt6kr4vLHVg5H6-KlDTVP4VyonYu" 
      />
      
      <main className="flex-grow px-8 py-10 pb-48 max-w-2xl mx-auto w-full">
        {/* Filters */}
        <div className="flex gap-4 mb-10 overflow-x-auto pb-2 no-scrollbar">
          <button className="px-10 py-4 bg-primary text-on-primary rounded-full font-bold text-xl shadow-md whitespace-nowrap">All</button>
          <button className="px-10 py-4 bg-surface-container-highest text-on-surface-variant rounded-full font-bold text-xl whitespace-nowrap">Weekly</button>
          <button className="px-10 py-4 bg-surface-container-highest text-on-surface-variant rounded-full font-bold text-xl whitespace-nowrap">Emergency</button>
        </div>

        {/* Header Title */}
        <h1 className="font-display text-5xl font-bold text-primary mb-10 tracking-tight">Past Reports</h1>

        {/* Reports List */}
        <div className="space-y-8">
          {[
            { 
              date: 'October 24, 2023', 
              title: 'Fall Detection Incident', 
              type: 'Emergency', 
              typeColor: 'bg-error-container text-error',
              isUrgent: true 
            },
            { 
              date: 'October 20, 2023', 
              title: 'Weekly Wellness Summary', 
              type: 'Weekly', 
              typeColor: 'bg-primary-container text-primary' 
            },
            { 
              date: 'October 15, 2023', 
              title: 'Medication Adherence', 
              type: 'On-demand', 
              typeColor: 'bg-secondary-container text-secondary' 
            },
            { 
              date: 'October 13, 2023', 
              title: 'Weekly Wellness Summary', 
              type: 'Weekly', 
              typeColor: 'bg-primary-container text-primary' 
            }
          ].map((report, i) => (
            <motion.button 
              key={i}
              whileHover={{ scale: 1.01 }}
              onClick={() => navigate(`/reports/${i}`)}
              className="w-full bg-white border border-outline-variant p-8 rounded-[2rem] text-left shadow-sm hover:shadow-md transition-all active:scale-[0.98] relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <p className="font-label-lg text-on-surface-variant font-bold">{report.date}</p>
                  <h3 className="font-display text-3xl font-bold text-on-surface leading-tight break-words max-w-[70%]">{report.title}</h3>
                </div>
                <span className={cn("px-6 py-2 rounded-full font-bold text-lg", report.typeColor)}>
                  {report.type}
                </span>
              </div>
              
              <div className="flex items-center gap-3 mt-6 text-primary">
                <CheckCircle2 size={24} fill="currentColor" className="text-primary-container" />
                <span className="font-bold text-lg text-on-surface-variant">Sent to caretaker ✓</span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Request Report FAB */}
        <div className="fixed bottom-36 right-8 left-8 flex justify-center z-40">
           <button className="bg-tertiary text-on-tertiary h-20 px-10 rounded-full shadow-2xl flex items-center gap-4 hover:scale-105 active:scale-95 transition-all w-full max-w-xl border border-tertiary-container shadow-[0_10px_30px_rgba(134,41,0,0.3)]">
            <FileText size={32} />
            <span className="font-display text-2xl font-bold">Request Report Now</span>
          </button>
        </div>
      </main>

      {/* Floating Center Mic */}
      <div className="fixed bottom-36 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <button 
          onClick={() => navigate('/voice-assistant')}
          className="w-28 h-28 bg-primary text-on-primary flex items-center justify-center rounded-full shadow-[0_15px_40px_rgba(0,84,64,0.4)] border-8 border-surface transition-transform active:scale-95 cursor-pointer pointer-events-auto"
        >
          <Mic size={48} fill="currentColor" />
        </button>
      </div>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container-highest/80 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.1)] rounded-t-[2.5rem] flex justify-baseline items-center px-6 pb-2 pt-2 border-t border-outline-variant/30 overflow-visible h-28">
        {[
          { label: 'Home', icon: Home, path: '/dashboard' },
          { label: 'Reminders', icon: Calendar },
          { label: 'Spacer', icon: null, spacer: true },
          { label: 'Reports', icon: ClipboardList, active: true },
          { label: 'Profile', icon: User, path: '/profile' }
        ].map((item, i) => (
          <div key={i} className="flex-1 flex justify-center">
            {item.spacer ? (
              <div className="w-16 h-16" />
            ) : (
              <button 
                onClick={() => item.path && navigate(item.path)}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 rounded-2xl min-w-[80px] transition-all",
                  item.active ? "text-primary bg-primary-container/50" : "text-on-surface-variant hover:bg-surface-container-low"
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

export default ReportsList;
