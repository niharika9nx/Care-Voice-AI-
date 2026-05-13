import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, User, Users, HelpCircle } from 'lucide-react';
import { Header } from '../../components/Layout';
import { motion } from 'motion/react';

const SetupChoice: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow flex flex-col items-center justify-start px-8 py-12">
        <div className="w-full max-w-4xl space-y-12">
          {/* Header Section */}
          <section className="space-y-4">
            <span className="font-label-lg text-secondary uppercase tracking-widest">Step 3 of 5</span>
            <h1 className="font-display text-5xl font-bold text-on-surface tracking-tight">How would you like to finish setup?</h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl">
              You can continue entering your details now, or we can invite your caretaker to help complete your profile.
            </p>
          </section>

          {/* Choice Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Option 1: Self */}
            <button 
              onClick={() => navigate('/setup/physical')}
              className="group text-left p-12 bg-surface-container-low rounded-[2rem] border border-outline-variant hover:bg-surface-container-high hover:border-primary transition-all duration-300 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-primary/20"
            >
              <div className="w-20 h-20 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mb-8 shadow-md">
                <User size={40} />
              </div>
              <h3 className="font-display text-3xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">I'll do it myself</h3>
              <p className="font-body-md text-on-surface-variant leading-relaxed">Continue to basic and medical details.</p>
            </button>

            {/* Option 2: Caretaker */}
            <button 
              className="group text-left p-12 bg-surface-container-low rounded-[2rem] border border-outline-variant hover:bg-surface-container-high hover:border-primary transition-all duration-300 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-primary/20 opacity-80"
            >
              <div className="w-20 h-20 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-8 shadow-md">
                <Users size={40} />
              </div>
              <h3 className="font-display text-3xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">Ask my caretaker</h3>
              <p className="font-body-md text-on-surface-variant leading-relaxed">We'll send them a link to finish the setup for you.</p>
            </button>
          </section>

          {/* Visual Context Hero */}
          <div className="relative overflow-hidden rounded-[2.5rem] h-80 w-full bg-surface-container-highest border border-outline-variant shadow-sm">
            <img 
              className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZlHOFudaSf9JRfw3ChIYaJNRp6ABe6Ti4EAz_-1G7p_ysIiaL44zei4B-voSDec8d7LIRLzrxyTwbWP1COM9AKpI1EliPNOmax5xOg05jCwMKxoyRX3oRgzV7QL2KGBkMTMU_V139yNvR9KVJWOdUDkHjR0I-JQMYic-C1PgmRiR2mibvkErUbCw_74MYDyDbd4pnVXaKuVgRNdnUSE3308HrRqps6DjOv1H4wM4FfHCPUVOVWNokihAsWGpOkmI0wsVxRGbwyGyA"
              alt="Elder and caretaker"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface-container-highest/80 via-transparent to-transparent flex items-center p-12">
              <p className="max-w-sm font-body-lg text-primary font-medium italic text-2xl leading-relaxed">
                "Care Voice works best when your support circle is involved from day one."
              </p>
            </div>
          </div>

          {/* Footer Action */}
          <div className="flex justify-end pt-8">
            <button 
              onClick={() => navigate('/setup/physical')}
              className="w-full md:w-auto h-20 px-16 bg-primary text-on-primary font-display text-2xl font-bold rounded-full shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              Continue
              <ArrowRight size={32} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SetupChoice;
