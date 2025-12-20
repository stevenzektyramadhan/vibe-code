import Link from 'next/link';
import { BarChart3 } from 'lucide-react';
import { auth } from '@/auth';
import { signOutAction } from '@/app/lib/actions';

export async function Navbar() {
  const session = await auth();

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <Link href="/" className="text-xl font-bold text-gradient">
              Edukasi Saham
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink href="/dashboard">Dashboard</NavLink>
              <NavLink href="/learn">Belajar</NavLink>
              <NavLink href="/simulation">Simulasi AI</NavLink>
              <NavLink href="/glossary">Kamus</NavLink>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {!session ? (
              <Link href="/login" className="px-4 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-full transition-all">
                Login
              </Link>
            ) : (
               <form action={signOutAction}>
                  <button className="px-4 py-2 text-sm font-medium text-white bg-red-500/10 hover:bg-red-500/20 rounded-full transition-all">
                    Sign Out
                  </button>
               </form>
            )}
            <button className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 rounded-full transition-all shadow-lg shadow-emerald-900/20">
              Mulai Belajar
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link 
      href={href}
      className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
    >
      {children}
    </Link>
  );
}
