import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, PlusCircle, Trash2, Pill, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { Header } from '../../components/Layout';
import { cn } from '../../lib/utils';
import { Medication } from '../../types';

const MedicalBackground: React.FC = () => {
  const navigate = useNavigate();
  const [conditions, setConditions] = useState<string[]>(['Hypertension', 'Arthritis']);
  const [medications, setMedications] = useState<Medication[]>([
    { id: '1', name: 'Lisinopril', dosage: '10mg', timing: 'Once daily (Morning)' },
    { id: '2', name: 'Metformin', dosage: '500mg', timing: 'Twice daily (Meal times)' }
  ]);

  const toggleCondition = (condition: string) => {
    setConditions(prev => 
      prev.includes(condition) 
        ? prev.filter(c => c !== condition) 
        : [...prev, condition]
    );
  };

  const removeMedication = (id: string) => {
    setMedications(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow flex flex-col items-center px-8 py-12 pb-32">
        <div className="w-full max-w-4xl space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <h2 className="font-display text-4xl font-bold text-primary">Medical Background</h2>
              <span className="text-on-surface-variant font-label-lg">Step 5 of 6</span>
            </div>
            <div className="w-full bg-surface-container-highest h-3 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full w-[80%] transition-all duration-500"></div>
            </div>
            <p className="font-body-lg text-on-surface-variant leading-relaxed">
              Please provide your health details to help Care Voice provide the best support.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {/* Medical Conditions */}
            <div className="space-y-6">
              <label className="font-display text-2xl font-bold text-on-surface block">Medical Conditions</label>
              <div className="flex flex-wrap gap-4">
                {['Hypertension', 'Diabetes', 'Arthritis', 'Asthma'].map((condition) => (
                  <button 
                    key={condition}
                    onClick={() => toggleCondition(condition)}
                    className={cn(
                      "px-8 py-4 rounded-full border-2 font-bold text-lg flex items-center gap-3 transition-all active:scale-95",
                      conditions.includes(condition) 
                        ? "bg-primary-container text-on-primary-container border-primary-container shadow-md" 
                        : "bg-surface-container-high text-on-surface-variant border-outline-variant hover:border-primary-container"
                    )}
                  >
                    {conditions.includes(condition) && <CheckCircle2 size={24} fill="currentColor" className="text-primary" />}
                    <span>{condition}</span>
                  </button>
                ))}
                <button className="px-8 py-4 rounded-full bg-surface-container-high text-on-surface-variant border-2 border-outline-variant hover:border-primary-container transition-all flex items-center gap-3 font-bold text-lg">
                  <PlusCircle size={24} />
                  <span>Other</span>
                </button>
              </div>
            </div>

            {/* Phobias and Sight */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="font-label-lg font-bold text-on-surface block px-2">Phobias</label>
                <input 
                  type="text" 
                  placeholder="e.g. Heights, Needles"
                  className="w-full h-16 bg-surface-container-low border-2 border-outline-variant rounded-2xl px-6 font-body-md focus:ring-primary focus:border-primary transition-all outline-none"
                />
              </div>
              <div className="space-y-3">
                <label className="font-label-lg font-bold text-on-surface block px-2">Eye Sight</label>
                <select className="w-full h-16 bg-surface-container-low border-2 border-outline-variant rounded-2xl px-6 font-body-md focus:ring-primary focus:border-primary outline-none appearance-none">
                  <option>Normal</option>
                  <option selected>Impaired</option>
                </select>
              </div>
            </div>

            {/* Current Medications */}
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="font-display text-2xl font-bold text-on-surface block px-2">Current Medications</label>
                <button className="flex items-center gap-2 text-primary font-bold text-lg hover:underline transition-all">
                  <PlusCircle size={24} />
                  <span>Add New</span>
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {medications.map((med) => (
                  <div key={med.id} className="flex items-center justify-between p-8 bg-surface-container-highest rounded-2xl border border-outline-variant shadow-sm hover:shadow-md transition-all group">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
                        <Pill size={32} />
                      </div>
                      <div>
                        <p className="font-display text-2xl font-bold text-on-surface">{med.name}</p>
                        <p className="font-body-md text-on-surface-variant font-medium">{med.dosage} — {med.timing}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeMedication(med.id)}
                      className="w-14 h-14 rounded-full bg-error-container text-error flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all active:scale-90"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Suggestions & Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="font-label-lg font-bold text-on-surface block px-2">Suggestions for AI</label>
                <textarea 
                  rows={4}
                  placeholder="How can the AI assistant better help you?"
                  className="w-full bg-surface-container-low border-2 border-outline-variant rounded-[2rem] p-6 font-body-md focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                />
              </div>
              <div className="space-y-4">
                <label className="font-label-lg font-bold text-on-surface block px-2">Add Note</label>
                <textarea 
                  rows={4}
                  placeholder="Any other health info you want to share..."
                  className="w-full bg-surface-container-low border-2 border-outline-variant rounded-[2rem] p-6 font-body-md focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                />
              </div>
            </div>
          </div>

          {/* Footer Navigation */}
          <footer className="fixed bottom-0 left-0 right-0 bg-surface border-t border-outline-variant p-8 flex justify-between items-center shadow-xl z-50">
            <button 
              onClick={() => navigate('/setup/physical')}
              className="flex items-center gap-2 px-10 h-16 rounded-full border-2 border-primary text-primary font-bold text-xl hover:bg-primary-container hover:border-primary-container transition-all active:scale-95"
            >
              <ArrowLeft size={28} />
              Previous
            </button>
            
            <div className="hidden md:flex items-center gap-3">
              {[0, 1, 2, 3].map((_, i) => (
                <div key={i} className={cn("w-3 h-3 rounded-full bg-outline-variant", i === 1 && "w-10 bg-primary")} />
              ))}
            </div>

            <button 
              onClick={() => navigate('/setup/hospital')}
              className="flex items-center gap-2 px-16 h-16 rounded-full bg-primary text-on-primary font-bold text-xl shadow-lg border border-primary hover:brightness-110 active:scale-95 transition-all"
            >
              Next
              <ArrowRight size={28} />
            </button>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default MedicalBackground;
