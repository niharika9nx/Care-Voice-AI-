import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Hospital, Stethoscope, Phone, User, Mic } from 'lucide-react';
import { Header } from '../../components/Layout';

const HospitalDetails: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow flex flex-col items-center px-8 py-12 pb-48">
        <div className="w-full max-w-2xl space-y-12">
          {/* Progress Header */}
          <div className="md:hidden w-full mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-primary text-lg">Step 6 of 6</span>
              <span className="font-medium text-on-surface-variant">Medical Information</span>
            </div>
            <div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="bg-primary h-full w-full rounded-full"></div>
            </div>
          </div>

          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-display text-5xl font-bold text-on-surface tracking-tight">Hospital & Doctor</h2>
            <p className="font-body-lg text-on-surface-variant leading-relaxed">
              We'll use this information to assist you in case of emergency or for scheduling check-ups.
            </p>
          </div>

          {/* Form Groups */}
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            {/* Hospital Details */}
            <div className="bg-surface-container-low p-8 rounded-[2rem] border border-outline-variant shadow-sm space-y-8">
              <h3 className="font-display text-2xl font-bold text-primary flex items-center gap-3">
                <Hospital size={32} />
                Hospital Details
              </h3>
              <div className="grid grid-cols-1 gap-8">
                <div className="space-y-3">
                  <label className="font-label-lg font-bold text-on-surface block px-2">Hospital name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Central City Medical"
                    className="w-full h-16 px-6 bg-surface-bright border-2 border-outline-variant focus:border-primary rounded-xl font-body-lg outline-none transition-all shadow-sm"
                  />
                </div>
                <div className="space-y-3">
                  <label className="font-label-lg font-bold text-on-surface block px-2">Emergency number</label>
                  <input 
                    type="tel" 
                    placeholder="e.g. +1 (555) 000-0000"
                    className="w-full h-16 px-6 bg-surface-bright border-2 border-outline-variant focus:border-primary rounded-xl font-body-lg outline-none transition-all shadow-sm"
                  />
                </div>
              </div>
            </div>

            {/* Doctor Details */}
            <div className="bg-surface-container-low p-8 rounded-[2rem] border border-outline-variant shadow-sm space-y-8">
              <h3 className="font-display text-2xl font-bold text-primary flex items-center gap-3">
                <Stethoscope size={32} />
                Primary Doctor
              </h3>
              <div className="grid grid-cols-1 gap-8">
                <div className="space-y-3">
                  <label className="font-label-lg font-bold text-on-surface block px-2">Doctor name</label>
                  <input 
                    type="text" 
                    placeholder="Dr. Jane Smith"
                    className="w-full h-16 px-6 bg-surface-bright border-2 border-outline-variant focus:border-primary rounded-xl font-body-lg outline-none transition-all shadow-sm"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="font-label-lg font-bold text-on-surface block px-2">Doctor phone</label>
                    <input 
                      type="tel" 
                      placeholder="Phone Number"
                      className="w-full h-16 px-6 bg-surface-bright border-2 border-outline-variant focus:border-primary rounded-xl font-body-lg outline-none transition-all shadow-sm"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="font-label-lg font-bold text-on-surface block px-2">Specialization</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Cardiology"
                      className="w-full h-16 px-6 bg-surface-bright border-2 border-outline-variant focus:border-primary rounded-xl font-body-lg outline-none transition-all shadow-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Accent Card */}
            <div className="relative w-full h-64 rounded-[2rem] overflow-hidden shadow-md">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZTU8xGdkR_QeXNDR3444z0FwmcrsmS83GcP8Ozap6Stze6Txfdmfihu0KY5teJKxoKLJOTmbhUN1g_btKdx-BWP5IMjjQcxt4sZYRb3nOOsI1bNuiNz0YF_j9gcpgWTLt2AlkPK0B_d8aa_HavrNm4p3mvsrbqK4jCDObsXwh1BglTn_L7Iykk4_Qsv-1AcPN_PfzpBWvBadJ-yVlNtTGSwnrUVRZ6MHx43fSyG559CcIIcbvtgo-yZWsO_ksQGhEDoYXeB_53bAK"
                alt="Medical care"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-8">
                <p className="text-white font-body-lg italic text-xl leading-relaxed">
                  "Quality care starts with having the right information at your fingertips."
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-8 flex flex-col gap-6">
              <button 
                onClick={() => navigate('/setup/customize')}
                className="h-20 w-full bg-primary text-on-primary font-display text-2xl font-bold rounded-full shadow-xl hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              >
                Finish Setup
                <CheckCircle2 size={32} />
              </button>
              
              <button 
                type="button"
                className="h-16 w-full text-primary font-bold text-xl hover:underline transition-all"
              >
                Save for later
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Voice Toggle FAB */}
      <div className="fixed bottom-12 right-12 z-50">
        <button className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all group relative">
          <div className="absolute inset-0 bg-primary-container opacity-20 rounded-full animate-ping group-hover:block hidden"></div>
          <Mic size={48} fill="currentColor" />
        </button>
      </div>
    </div>
  );
};

export default HospitalDetails;
