import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Info, Ruler, Weight, Activity, ShoppingBag } from 'lucide-react';
import { Header } from '../../components/Layout';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

const PhysicalDetails: React.FC = () => {
  const navigate = useNavigate();
  const [activity, setActivity] = useState<'low' | 'medium' | 'high'>('medium');

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow flex flex-col items-center px-8 py-12 pb-32">
        <div className="w-full max-w-4xl space-y-12">
          {/* Progress Header */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-label-lg text-on-surface-variant uppercase tracking-widest">Step 4 of 6</span>
              <span className="font-label-lg text-primary font-bold">66% Complete</span>
            </div>
            <div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full w-[66%] transition-all duration-500"></div>
            </div>
          </div>

          {/* Intro */}
          <section className="space-y-2">
            <h2 className="font-display text-5xl font-bold text-on-surface tracking-tight">Tell us about yourself</h2>
            <p className="font-body-lg text-on-surface-variant leading-relaxed">
              Your physical details help us customize your care plan and monitor your health accurately.
            </p>
          </section>

          {/* Bento Grid Form */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Column: Age & BMI */}
            <div className="md:col-span-4 flex flex-col gap-8">
              {/* Age */}
              <div className="bg-surface-container-low border border-outline-variant p-8 rounded-[2rem] shadow-sm">
                <label className="font-label-lg text-on-surface-variant mb-4 block">Age</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="number" 
                    className="bg-transparent border-none focus:ring-0 text-5xl font-display font-bold text-primary w-full p-0"
                    placeholder="00"
                  />
                  <span className="text-2xl font-bold text-on-surface-variant">yrs</span>
                </div>
              </div>

              {/* BMI */}
              <div className="bg-tertiary-fixed text-on-tertiary-fixed border border-tertiary-fixed-dim p-8 rounded-[2rem] shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <label className="font-label-lg uppercase tracking-widest font-bold">BMI Index</label>
                  <Info size={24} />
                </div>
                <div className="text-6xl font-display font-bold">24.5</div>
                <div className="bg-tertiary-container text-on-tertiary-container px-6 py-2 rounded-full text-center mt-6 font-bold text-lg">
                  Healthy Range
                </div>
              </div>
            </div>

            {/* Right Column: Height & Weight */}
            <div className="md:col-span-8 flex flex-col gap-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow">
                {/* Height */}
                <div className="bg-surface-container-low border border-outline-variant p-8 rounded-[2.5rem] flex flex-col justify-between">
                  <div className="space-y-4">
                    <label className="font-label-lg text-on-surface-variant block">Height</label>
                    <div className="flex gap-2 items-baseline">
                      <input 
                        type="number" 
                        className="bg-transparent border-none focus:ring-0 text-6xl font-display font-bold text-primary p-0 w-32"
                        placeholder="175"
                      />
                      <span className="text-2xl font-bold text-on-surface-variant">cm</span>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-8">
                    <button className="flex-1 h-16 rounded-xl bg-primary-container text-on-primary-container font-bold text-lg shadow-sm">cm</button>
                    <button className="flex-1 h-16 rounded-xl bg-surface-container-high text-on-surface-variant font-bold text-lg hover:bg-secondary-container transition-colors">ft/in</button>
                  </div>
                </div>

                {/* Weight */}
                <div className="bg-surface-container-low border border-outline-variant p-8 rounded-[2.5rem] flex flex-col justify-between">
                  <div className="space-y-4">
                    <label className="font-label-lg text-on-surface-variant block">Weight</label>
                    <div className="flex gap-2 items-baseline">
                      <input 
                        type="number" 
                        className="bg-transparent border-none focus:ring-0 text-6xl font-display font-bold text-primary p-0 w-32"
                        placeholder="70"
                      />
                      <span className="text-2xl font-bold text-on-surface-variant">kg</span>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-8">
                    <button className="flex-1 h-16 rounded-xl bg-primary-container text-on-primary-container font-bold text-lg shadow-sm">kg</button>
                    <button className="flex-1 h-16 rounded-xl bg-surface-container-high text-on-surface-variant font-bold text-lg hover:bg-secondary-container transition-colors">lbs</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Diet Type */}
            <div className="md:col-span-12">
              <div className="bg-surface-container-low border border-outline-variant p-8 rounded-[2.5rem]">
                <label className="font-label-lg text-on-surface-variant mb-6 block">Diet Type</label>
                <div className="relative">
                  <select className="w-full h-16 bg-surface-container-lowest border-2 border-outline-variant rounded-2xl px-8 font-body-lg text-on-surface appearance-none focus:border-primary focus:ring-0 transition-all outline-none">
                    <option>General / Standard Diet</option>
                    <option>Vegetarian</option>
                    <option>Low Sodium (Heart Healthy)</option>
                    <option>Diabetic Friendly</option>
                    <option>Gluten-Free</option>
                  </select>
                  <ArrowRight size={28} className="absolute right-8 top-1/2 -translate-y-1/2 text-primary rotate-90 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Activity Level */}
            <div className="md:col-span-12">
              <div className="bg-surface-container-low border border-outline-variant p-8 rounded-[2.5rem] space-y-8">
                <label className="font-label-lg text-on-surface-variant block">Body Activity Level</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Low */}
                  <button 
                    onClick={() => setActivity('low')}
                    className={cn(
                      "flex flex-col items-center gap-4 p-8 border-4 rounded-[2rem] transition-all cursor-pointer text-center",
                      activity === 'low' ? "border-primary bg-primary-container text-on-primary-container shadow-lg" : "border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary-container"
                    )}
                  >
                    <Activity size={48} className={activity === 'low' ? "text-on-primary-container" : "text-primary"} />
                    <span className="font-display text-2xl font-bold">Low</span>
                    <p className="text-body-md opacity-80 leading-snug">Mostly sedentary, limited daily walking.</p>
                  </button>

                  {/* Medium */}
                  <button 
                    onClick={() => setActivity('medium')}
                    className={cn(
                      "flex flex-col items-center gap-4 p-8 border-4 rounded-[2rem] transition-all cursor-pointer text-center",
                      activity === 'medium' ? "border-primary bg-primary-container text-on-primary-container shadow-lg" : "border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary-container"
                    )}
                  >
                    <Activity size={48} className={activity === 'medium' ? "text-on-primary-container" : "text-primary"} />
                    <span className="font-display text-2xl font-bold">Medium</span>
                    <p className="text-body-md opacity-80 leading-snug">Light daily exercise or household activities.</p>
                  </button>

                  {/* High */}
                  <button 
                    onClick={() => setActivity('high')}
                    className={cn(
                      "flex flex-col items-center gap-4 p-8 border-4 rounded-[2rem] transition-all cursor-pointer text-center",
                      activity === 'high' ? "border-primary bg-primary-container text-on-primary-container shadow-lg" : "border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary-container"
                    )}
                  >
                    <Activity size={48} className={activity === 'high' ? "text-on-primary-container" : "text-primary"} />
                    <span className="font-display text-2xl font-bold">High</span>
                    <p className="text-body-md opacity-80 leading-snug">Regular cardio or active strength training.</p>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <footer className="flex flex-col md:flex-row gap-8 pt-8">
            <button 
              onClick={() => navigate('/setup/choice')}
              className="flex-1 h-20 rounded-full bg-secondary-container text-primary font-display text-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary-container hover:text-on-primary-container transition-all active:scale-[0.98]"
            >
              <ArrowLeft size={32} />
              Previous
            </button>
            <button 
              onClick={() => navigate('/setup/medical')}
              className="flex-[2] h-20 rounded-full bg-primary text-on-primary font-display text-2xl font-bold flex items-center justify-center gap-3 shadow-xl hover:brightness-110 active:scale-[0.98] transition-all"
            >
              Save and Continue
              <ArrowRight size={32} />
            </button>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default PhysicalDetails;
