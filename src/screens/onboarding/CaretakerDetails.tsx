import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Phone, Mail, MessageCircle, ChevronDown, MessageSquare } from 'lucide-react';
import { Header } from '../../components/Layout';
import { motion } from 'motion/react';

const CaretakerDetails: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow flex flex-col items-center justify-start px-8 py-12 pb-32">
        <div className="w-full max-w-2xl space-y-8">
          {/* Progress Header */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <h2 className="font-display text-4xl font-bold text-primary">Caretaker Details</h2>
              <span className="text-on-surface-variant font-label-lg">Step 2 of 5</span>
            </div>
            <div className="w-full bg-surface-container-highest h-3 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full w-[40%] transition-all duration-500"></div>
            </div>
          </div>

          {/* Form Card */}
          <div className="space-y-8 bg-surface-bright rounded-2xl border border-outline-variant p-8 shadow-sm">
            {/* Caretaker Name */}
            <div className="space-y-2">
              <label className="block font-label-lg text-on-surface">Caretaker name</label>
              <input 
                type="text" 
                className="w-full h-16 px-6 rounded-xl border-2 border-outline-variant focus:border-primary focus:ring-0 text-body-lg font-body-lg bg-surface-container-lowest transition-all"
                placeholder="Full Name"
              />
            </div>

            {/* Relation */}
            <div className="space-y-2">
              <label className="block font-label-lg text-on-surface">Relation</label>
              <div className="relative">
                <select className="w-full h-16 px-6 rounded-xl border-2 border-outline-variant focus:border-primary focus:ring-0 text-body-lg font-body-lg bg-surface-container-lowest transition-all appearance-none outline-none">
                  <option value="" disabled selected>Select relation</option>
                  <option value="son">Son</option>
                  <option value="daughter">Daughter</option>
                  <option value="spouse">Spouse</option>
                  <option value="other">Other</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline" size={24} />
              </div>
            </div>

            {/* Contact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block font-label-lg text-on-surface">Phone number</label>
                <div className="relative">
                  <input 
                    type="tel" 
                    className="w-full h-16 pl-14 pr-6 rounded-xl border-2 border-outline-variant focus:border-primary focus:ring-0 text-body-lg font-body-lg bg-surface-container-lowest transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" fill="currentColor" size={24} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block font-label-lg text-on-surface">Email</label>
                <div className="relative">
                  <input 
                    type="email" 
                    className="w-full h-16 pl-14 pr-6 rounded-xl border-2 border-outline-variant focus:border-primary focus:ring-0 text-body-lg font-body-lg bg-surface-container-lowest transition-all"
                    placeholder="email@example.com"
                  />
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" fill="currentColor" size={24} />
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="space-y-2">
              <label className="block font-label-lg text-on-surface">WhatsApp number</label>
              <div className="relative">
                <input 
                  type="tel" 
                  className="w-full h-16 pl-14 pr-6 rounded-xl border-2 border-outline-variant focus:border-primary focus:ring-0 text-body-lg font-body-lg bg-surface-container-lowest transition-all"
                  placeholder="+1 (555) 000-0000"
                />
                <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={24} />
              </div>
            </div>

            {/* Report Format */}
            <div className="space-y-4">
              <label className="block font-label-lg text-on-surface">Preferred report format</label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: 'sms', label: 'SMS', icon: MessageSquare },
                  { id: 'email', label: 'Email', icon: Mail },
                  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle }
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className="flex flex-col items-center justify-center gap-2 p-4 h-32 rounded-2xl border-2 border-outline-variant bg-surface hover:bg-secondary-container hover:border-primary transition-all active:scale-95 group"
                  >
                    <option.icon className="text-on-surface-variant group-hover:text-primary" size={32} />
                    <span className="font-label-lg text-on-surface-variant group-hover:text-primary">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Next Button */}
          <div className="pt-4">
            <button 
              onClick={() => navigate('/setup/choice')}
              className="w-full h-16 bg-primary text-on-primary font-display text-xl font-semibold rounded-full shadow-lg border border-primary hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              Continue to Setup
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CaretakerDetails;
