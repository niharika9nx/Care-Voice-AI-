import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  HelpCircle, 
  ChevronRight, 
  FileText, 
  Smile, 
  CheckCircle2, 
  AlertTriangle, 
  Lightbulb, 
  Stethoscope,
  Send,
  Mail,
  MessageCircle,
  Mic,
  Home,
  Calendar,
  Heart,
  User,
  ClipboardList,
  MessageSquare
} from 'lucide-react';
import { Header } from '../../components/Layout';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

const ReportDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      {/* Custom Detailed Header */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant h-20 px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/reports')}
            className="p-3 hover:bg-surface-container rounded-full transition-all active:scale-90"
          >
            <ArrowLeft size={32} className="text-primary" />
          </button>
          <span className="font-display font-bold text-2xl text-primary">Care Voice</span>
        </div>
        <div className="flex items-center gap-6">
          <HelpCircle size={28} className="text-primary opacity-60" />
          <div className="h-12 w-12 rounded-full border-2 border-outline-variant overflow-hidden shadow-sm">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhW9tG6ziVqaiLTGoHgFIQql2DOp93CK1uGMN76EmLzUHhwyG0F3rO4-VfxcmSJww0NZedea5bQl2JY7GGFBOL2ZxmArQC03KtYL-EKtf0rlEBPBSxbGy9dj4CO66LsGOBHsHUIkxYPOEgz_CaVB1ai_eyyLQOVvkOCSpVLX46QtotgS0PGRJ1hc-UgOsDNtrmag7UEuYjlqo8oX8ZWkGmwhw8cNYRiDpt4y8-1LwuJQp0lo-gmt6kr4vLHVg5H6-KlDTVP4VyonYu" 
              alt="Arthur" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>
      
      <main className="flex-grow px-8 py-10 pb-48 max-w-2xl mx-auto w-full">
        {/* Report Overview Section */}
        <section className="mb-12">
          <h1 className="font-display text-5xl font-bold text-on-surface tracking-tight">Eleanor Thompson</h1>
          <div className="flex justify-between items-end mt-2">
            <p className="font-body-lg text-on-surface-variant font-medium">Weekly Wellness Report • Oct 24, 2023</p>
          </div>
          <div className="mt-6">
            <span className="px-6 py-2 bg-primary text-on-primary rounded-full font-bold uppercase tracking-widest text-sm shadow-md">
              COMPREHENSIVE
            </span>
          </div>
        </section>

        {/* Info Cards Stack */}
        <div className="space-y-8">
          {/* Executive Summary */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-outline-variant p-8 rounded-[2rem] shadow-sm space-y-6"
          >
            <div className="flex items-center gap-4 text-primary">
              <FileText size={32} />
              <h3 className="font-display text-3xl font-bold">Executive Summary</h3>
            </div>
            <p className="font-body-lg text-on-surface-variant leading-relaxed">
              Overall stable week. Eleanor has maintained a consistent routine with minor fluctuations in evening activity levels. Sleep quality has improved by 15% compared to the previous reporting period. No immediate intervention required, but continued monitoring of hydration is advised during afternoon hours.
            </p>
          </motion.div>

          {/* Mood Section */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
            className="bg-white border border-outline-variant p-8 rounded-[2rem] shadow-sm space-y-6"
          >
            <div className="flex items-center gap-4 text-tertiary">
              <Smile size={32} />
              <h3 className="font-display text-3xl font-bold">Mood</h3>
            </div>
            <div className="flex justify-between items-center px-2">
              <span className="font-bold text-xl text-on-surface-variant">General State</span>
              <span className="font-bold text-xl text-on-surface">Cheerful</span>
            </div>
            <div className="w-full h-4 bg-surface-container-highest rounded-full overflow-hidden shadow-inner">
              <div className="h-full bg-tertiary w-[85%] rounded-full"></div>
            </div>
            <p className="font-body-lg text-on-surface-variant italic leading-relaxed text-center">
              "Interacted warmly with family and participated in music therapy."
            </p>
          </motion.div>

          {/* Compliance Section */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
            className="bg-white border border-outline-variant p-10 rounded-[2rem] shadow-sm space-y-8 flex flex-col items-center"
          >
            <div className="flex items-center gap-4 text-primary self-start">
              <ClipboardList size={32} />
              <h3 className="font-display text-3xl font-bold">Compliance</h3>
            </div>
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" className="stroke-surface-container-highest" strokeWidth="12" fill="none" />
                <circle cx="80" cy="80" r="70" className="stroke-primary" strokeWidth="12" fill="none" strokeDasharray="440" strokeDashoffset="44" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-4xl font-bold text-on-surface">90%</span>
              </div>
            </div>
            <p className="font-body-lg text-on-surface-variant text-center leading-relaxed">
              One missed dose (Vitamin D) on Tuesday evening.
            </p>
          </motion.div>

          {/* Physical Flags */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
            className="bg-white border border-outline-variant p-8 rounded-[2rem] shadow-sm space-y-6"
          >
            <div className="flex items-center gap-4 text-error">
              <AlertTriangle size={32} />
              <h3 className="font-display text-3xl font-bold">Physical Flags</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-md border-2 border-error mt-1 flex items-center justify-center">
                  <div className="w-3 h-3 bg-error rounded-sm"></div>
                </div>
                <p className="font-body-lg text-on-surface font-medium leading-relaxed">Increased sedentary time on Wed.</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 size={24} className="text-secondary mt-1 shrink-0" />
                <p className="font-body-lg text-on-surface font-medium leading-relaxed">Morning dizziness reported Mon.</p>
              </div>
            </div>
          </motion.div>

          {/* Recommendations */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
            className="bg-surface-container-low border border-outline-variant p-8 rounded-[2rem] shadow-sm space-y-8"
          >
            <div className="flex items-center gap-4 text-primary">
              <Lightbulb size={32} />
              <h3 className="font-display text-3xl font-bold">Recommendations</h3>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2">
                <h4 className="font-bold text-xl text-on-surface">Physical Activity</h4>
                <p className="font-body-md text-on-surface-variant leading-relaxed">Encourage a 10-minute walk in the garden after lunch to improve circulation.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2">
                <h4 className="font-bold text-xl text-on-surface">Nutrition</h4>
                <p className="font-body-md text-on-surface-variant leading-relaxed">Introduce more fiber-rich snacks to aid digestion during evening hours.</p>
              </div>
            </div>
          </motion.div>

          {/* Doctor Note */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.5 }}
            className="bg-white border border-outline-variant p-8 rounded-[2rem] shadow-sm space-y-6"
          >
            <div className="flex items-center gap-4 text-primary">
              <Stethoscope size={32} />
              <h3 className="font-display text-3xl font-bold">Doctor's Note</h3>
            </div>
            <p className="font-body-lg text-on-surface-variant italic leading-relaxed">
              "Blood pressure readings are slightly elevated but within acceptable range for age. Continue current medication regimen."
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border border-outline-variant">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZTU8xGdkR_QeXNDR3444z0FwmcrsmS83GcP8Ozap6Stze6Txfdmfihu0KY5teJKxoKLJOTmbhUN1g_btKdx-BWP5IMjjQcxt4sZYRb3nOOsI1bNuiNz0YF_j9gcpgWTLt2AlkPK0B_d8aa_HavrNm4p3mvsrbqK4jCDObsXwh1BglTn_L7Iykk4_Qsv-1AcPN_PfzpBWvBadJ-yVlNtTGSwnrUVRZ6MHx43fSyG559CcIIcbvtgo-yZWsO_ksQGhEDoYXeB_53bAK" 
                  alt="Dr. Aris V." 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-bold text-primary">Dr. Aris V.</span>
            </div>
          </motion.div>

          {/* Share this Report */}
          <div className="bg-surface-container-high p-10 rounded-[2.5rem] space-y-8 flex flex-col items-center">
            <h3 className="font-display text-3xl font-bold text-on-surface">Share this Report</h3>
            <div className="flex flex-col gap-4 w-full">
              <button className="h-16 w-full bg-primary text-on-primary rounded-2xl flex items-center justify-center gap-3 font-bold text-xl hover:brightness-110 active:scale-95 transition-all">
                <Mail size={24} />
                Email Report
              </button>
              <button className="h-16 w-full bg-white text-primary border-2 border-outline-variant rounded-2xl flex items-center justify-center gap-3 font-bold text-xl hover:bg-surface-container-low active:scale-95 transition-all">
                <MessageCircle size={24} />
                WhatsApp
              </button>
              <button className="h-16 w-full bg-white text-primary border-2 border-outline-variant rounded-2xl flex items-center justify-center gap-3 font-bold text-xl hover:bg-surface-container-low active:scale-95 transition-all">
                <MessageSquare size={24} />
                SMS
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mic FAB */}
      <div className="fixed bottom-36 right-8 left-8 flex justify-end z-50">
        <button 
          onClick={() => navigate('/voice-assistant')}
          className="w-24 h-24 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all mic-glow"
        >
          <Mic size={40} fill="currentColor" />
        </button>
      </div>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface-container-highest/80 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.1)] rounded-t-[2.5rem] flex justify-baseline items-center px-6 pb-2 pt-2 border-t border-outline-variant/30 overflow-visible h-28">
        {[
          { label: 'Home', icon: Home, path: '/dashboard' },
          { label: 'Reminders', icon: Calendar },
          { label: 'Health', icon: Heart, path: '/health-audit' },
          { label: 'Reports', icon: ClipboardList, active: true, path: '/reports' },
          { label: 'Profile', icon: User, path: '/profile' }
        ].map((item, i) => (
          <div key={i} className="flex-1 flex justify-center">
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
          </div>
        ))}
      </nav>
    </div>
  );
};

export default ReportDetail;
