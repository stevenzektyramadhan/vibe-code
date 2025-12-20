import LoginForm from '@/components/auth/LoginForm';
import { Navbar } from '@/components/ui/Navbar';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-8 p-8 rounded-2xl glass-panel border border-white/10 bg-black/50 backdrop-blur-xl">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-extrabold text-white">
              Sign in to <span className="text-gradient">Vibe Coding</span>
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Access your learning dashboard
            </p>
          </div>
          <LoginForm />
        </div>
      </main>
    </div>
  );
}
