import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BadgeInfo, Phone, Globe } from 'lucide-react';
import { Header } from '../../components/Layout';
import { motion } from 'motion/react';

const ProfileSetup: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow flex flex-col items-center justify-center px-8 py-12">
        <div className="w-full max-w-xl space-y-8">
          {/* Header Section */}
          <div className="space-y-2">
            <h1 className="font-display text-5xl font-bold text-on-surface tracking-tight">Start your journey</h1>
            <p className="font-body-lg text-on-surface-variant">Create an account to begin your personalized care experience.</p>
          </div>

          {/* Form */}
          <div className="space-y-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="font-label-lg text-on-surface-variant" htmlFor="full_name">Full name</label>
              <div className="relative">
                <input 
                  id="full_name"
                  type="text"
                  placeholder="John Doe"
                  className="w-full h-16 px-6 rounded-2xl border-2 border-outline-variant bg-surface-container-low font-body-lg text-on-surface focus:border-primary focus:ring-0 transition-colors outline-none"
                />
                <BadgeInfo className="absolute right-6 top-1/2 -translate-y-1/2 text-on-surface-variant" size={24} />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <label className="font-label-lg text-on-surface-variant" htmlFor="phone">Phone number</label>
              <div className="relative">
                <input 
                  id="phone"
                  type="tel"
                  placeholder="(555) 000-0000"
                  className="w-full h-16 px-6 rounded-2xl border-2 border-outline-variant bg-surface-container-low font-body-lg text-on-surface focus:border-primary focus:ring-0 transition-colors outline-none"
                />
                <Phone className="absolute right-6 top-1/2 -translate-y-1/2 text-on-surface-variant" size={24} />
              </div>
            </div>

            {/* Preferred Language */}
            <div className="space-y-2">
              <label className="font-label-lg text-on-surface-variant" htmlFor="language">Preferred language</label>
              <div className="relative">
                <select 
                  id="language"
                  className="w-full h-16 px-6 rounded-2xl border-2 border-outline-variant bg-surface-container-low font-body-lg text-on-surface focus:border-primary focus:ring-0 transition-colors outline-none appearance-none cursor-pointer"
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="zh">中文</option>
                </select>
                <Globe className="absolute right-6 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" size={24} />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="font-label-lg text-on-surface-variant" htmlFor="password">Password</label>
              <div className="relative">
                <input 
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="w-full h-16 px-6 rounded-2xl border-2 border-outline-variant bg-surface-container-low font-body-lg text-on-surface focus:border-primary focus:ring-0 transition-colors outline-none"
                />
              </div>
            </div>

            {/* Create Account Button */}
            <button 
              onClick={() => navigate('/setup/caretaker')}
              className="w-full h-[72px] mt-4 bg-primary text-on-primary font-display text-2xl font-semibold rounded-full shadow-lg shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              <span>Create Account</span>
              <ArrowRight size={28} />
            </button>
          </div>

          {/* Bottom link */}
          <div className="flex flex-col items-center gap-6 pt-4">
            <div className="w-full h-px bg-outline-variant"></div>
            <button 
              onClick={() => navigate('/welcome')}
              className="font-label-lg text-primary flex items-center gap-2 hover:underline"
            >
              Sign in instead
              <ArrowRight size={20} className="rotate-180" />
            </button>
          </div>
        </div>
      </main>

      <footer className="w-full max-w-xl mx-auto p-8 pt-0">
        <div className="flex justify-between items-center mb-2">
          <span className="font-label-lg text-on-surface-variant">Step 1 of 5: Profile Setup</span>
          <div className="flex gap-2">
            <div className="h-2 w-8 rounded-full bg-primary"></div>
            <div className="h-2 w-8 rounded-full bg-outline-variant opacity-40"></div>
            <div className="h-2 w-8 rounded-full bg-outline-variant opacity-40"></div>
            <div className="h-2 w-8 rounded-full bg-outline-variant opacity-40"></div>
            <div className="h-2 w-8 rounded-full bg-outline-variant opacity-40"></div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProfileSetup;
