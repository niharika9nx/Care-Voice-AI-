import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sun, Pill, Calendar, Send, MessageSquare, Rocket } from 'lucide-react';
import { Header } from '../../components/Layout';
import { cn } from '../../lib/utils';

const CustomizeApp: React.FC = () => {
  const navigate = useNavigate();
  const [features, setFeatures] = useState({
    wakeUp: true,
    medication: true,
    appointment: false,
    stockAlerts: true,
    aiTalk: true
  });

  const toggleFeature = (key: keyof typeof features) => {
    setFeatures(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow flex flex-col items-center px-8 py-12 pb-32">
        <div className="w-full max-w-2xl space-y-12">
          {/* Header */}
          <div className="space-y-4 text-center">
            <h2 className="font-display text-5xl font-bold text-primary tracking-tight">Customize Your App</h2>
            <p className="font-body-lg text-on-surface-variant max-w-lg mx-auto">
              Select the features that best support your daily routine.
            </p>
          </div>

          {/* Feature List */}
          <div className="flex flex-col gap-6">
            {[
              { id: 'wakeUp', label: 'Morning wake-up call', icon: Sun, color: 'bg-primary-container text-on-primary-container' },
              { id: 'medication', label: 'Medication reminder calls', icon: Pill, color: 'bg-primary-container text-on-primary-container' },
              { id: 'appointment', label: 'Hospital appointment reminders', icon: Calendar, color: 'bg-primary-container text-on-primary-container' },
              { id: 'stockAlerts', label: 'Medicine stock alerts to caretaker', icon: Send, color: 'bg-primary-container text-on-primary-container' },
              { id: 'aiTalk', label: 'Daily AI conversation mode', icon: MessageSquare, color: 'bg-primary-container text-on-primary-container' }
            ].map((feature) => (
              <label 
                key={feature.id}
                className="flex items-center justify-between p-8 bg-surface-container border border-outline-variant rounded-[2rem] cursor-pointer hover:bg-surface-container-high transition-all shadow-sm group"
              >
                <div className="flex items-center gap-6">
                  <div className={cn("w-16 h-16 rounded-full flex items-center justify-center shadow-inner", feature.color)}>
                    <feature.icon size={32} />
                  </div>
                  <span className="font-display text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">
                    {feature.label}
                  </span>
                </div>
                
                {/* Custom Toggle Switch */}
                <div 
                  onClick={() => toggleFeature(feature.id as keyof typeof features)}
                  className="relative inline-flex items-center cursor-pointer"
                >
                  <div className={cn(
                    "w-20 h-11 rounded-full transition-colors duration-300",
                    features[feature.id as keyof typeof features] ? "bg-primary" : "bg-surface-container-highest"
                  )}></div>
                  <div className={cn(
                    "absolute left-1.5 w-8 h-8 bg-white rounded-full transition-transform duration-300 shadow-md",
                    features[feature.id as keyof typeof features] ? "translate-x-9" : "translate-x-0"
                  )}></div>
                </div>
              </label>
            ))}
          </div>

          {/* Final Finish Button */}
          <div className="pt-12">
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full h-[88px] bg-primary text-on-primary font-display text-2xl font-bold rounded-full shadow-2xl hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 border border-primary"
            >
              Save & Start
              <Rocket size={32} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomizeApp;
