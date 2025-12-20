
import { OnboardingForm } from './onboarding-form';

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center p-4">
       <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
       <div className="z-10 w-full">
          <div className="text-center mb-10 space-y-2">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
               Setup Your Profile
            </h1>
            <p className="text-neutral-400">
               Let's customize your learning experience.
            </p>
          </div>
          <OnboardingForm />
       </div>
    </div>
  );
}
