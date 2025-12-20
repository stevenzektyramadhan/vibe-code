'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { generateRecommendations } from '../lib/actions';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import clsx from 'clsx';

const steps = [
  { id: 'basics', title: 'Basic Info', description: 'Tell us a bit about yourself' },
  { id: 'economics', title: 'Economic Profile', description: 'Your financial background' },
  { id: 'preferences', title: 'Preferences', description: 'Your investment goals' },
];

export function OnboardingForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isPending, startTransition] = useTransition();

  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    region: '',
    occupation: '',
    monthlyIncome: '',
    education: '',
    riskProfile: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    startTransition(async () => {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      const result = await generateRecommendations(data);
      if ('error' in result) {
        console.error(result.error);
        alert('Failed to save profile. Please try again.');
      } else {
         router.push('/recommendation');
      }
    });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4 fade-in">
             <div className="grid gap-4">
                <label className="block">
                    <span className="text-neutral-300">Age</span>
                    <input type="number" name="age" value={formData.age} onChange={handleChange} className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. 25" />
                </label>
                <label className="block">
                    <span className="text-neutral-300">Gender</span>
                     <select name="gender" value={formData.gender} onChange={handleChange} className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-white focus:outline-none focus:border-blue-500">
                        <option value="" disabled className="bg-neutral-900">Select Gender</option>
                        <option value="Male" className="bg-neutral-900">Male</option>
                        <option value="Female" className="bg-neutral-900">Female</option>
                    </select>
                </label>
                <label className="block">
                    <span className="text-neutral-300">Region</span>
                    <input type="text" name="region" value={formData.region} onChange={handleChange} className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Jakarta" />
                </label>
             </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4 fade-in">
             <div className="grid gap-4">
                <label className="block">
                    <span className="text-neutral-300">Education</span>
                    <select name="education" value={formData.education} onChange={handleChange} className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-white focus:outline-none focus:border-blue-500">
                        <option value="" disabled className="bg-neutral-900">Select Education</option>
                        <option value="High School" className="bg-neutral-900">High School</option>
                        <option value="Associate" className="bg-neutral-900">Diploma</option>
                        <option value="Bachelor" className="bg-neutral-900">Bachelor (S1)</option>
                        <option value="Master" className="bg-neutral-900">Master (S2)</option>
                        <option value="Doctorate" className="bg-neutral-900">Doctorate (S3)</option>
                    </select>
                </label>
                <label className="block">
                    <span className="text-neutral-300">Occupation</span>
                    <input type="text" name="occupation" value={formData.occupation} onChange={handleChange} className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Software Engineer" />
                </label>
                <label className="block">
                    <span className="text-neutral-300">Monthly Income</span>
                    <select name="monthlyIncome" value={formData.monthlyIncome} onChange={handleChange} className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-white focus:outline-none focus:border-blue-500">
                        <option value="" disabled className="bg-neutral-900">Select Range</option>
                        <option value="< 5jt" className="bg-neutral-900">&lt; 5 Juta</option>
                        <option value="5-10jt" className="bg-neutral-900">5 - 10 Juta</option>
                        <option value="10-20jt" className="bg-neutral-900">10 - 20 Juta</option>
                        <option value="> 20jt" className="bg-neutral-900">&gt; 20 Juta</option>
                    </select>
                </label>
             </div>
          </div>
        );
      case 2:
        return (
           <div className="space-y-4 fade-in">
             <div className="grid gap-4">
               {/* Reusing existing logic? Or just a simple select for demo */}
               <label className="block">
                    <span className="text-neutral-300">Risk Profile</span>
                    <select name="riskProfile" value={formData.riskProfile} onChange={handleChange} className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-white focus:outline-none focus:border-blue-500">
                        <option value="" disabled className="bg-neutral-900">Select Risk Profile</option>
                        <option value="LOW" className="bg-neutral-900">Conservative (Low Risk)</option>
                        <option value="MEDIUM" className="bg-neutral-900">Moderate (Medium Risk)</option>
                        <option value="HIGH" className="bg-neutral-900">Aggressive (High Risk)</option>
                    </select>
                </label>
                <p className="text-sm text-neutral-400">
                  Based on your inputs, our AI will generate a personalized stock portfolio recommendation for you.
                </p>
             </div>
           </div>
        );
      default: return null;
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto glass-panel p-8 rounded-2xl border border-white/10">
      {/* Steps Indicator */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, idx) => (
          <div key={step.id} className="flex flex-col items-center relative z-10">
            <div className={clsx(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border transition-colors duration-300",
              idx <= currentStep 
                ? "bg-blue-600 border-blue-500 text-white" 
                : "bg-neutral-800 border-neutral-700 text-neutral-500"
            )}>
              {idx < currentStep ? <Check className="w-4 h-4"/> : idx + 1}
            </div>
          </div>
        ))}
         {/* Progress Bar background could go here if needed */}
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">{steps[currentStep].title}</h2>
        <p className="text-neutral-400">{steps[currentStep].description}</p>
      </div>

      {renderStep()}

      <div className="flex items-center justify-between mt-8">
        <button
          onClick={handleBack}
          disabled={currentStep === 0 || isPending}
          className={clsx(
            "flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors",
            currentStep === 0 ? "text-neutral-600 cursor-not-allowed" : "text-white hover:bg-white/10"
          )}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>

        <button
          onClick={handleNext}
          disabled={isPending}
          className="flex items-center px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Anaylzing...
            </>
          ) : (
            <>
              {currentStep === steps.length - 1 ? 'Submit' : 'Next'}
              {currentStep < steps.length - 1 && <ArrowRight className="w-4 h-4 ml-2" />}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
