import Link from 'next/link';
import { CheckCircle2, PlayCircle, Lock } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface LessonCardProps {
  title: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'locked' | 'unlocked' | 'completed';
  href: string;
  className?: string;
}

export function LessonCard({ title, description, duration, level, status, href, className }: LessonCardProps) {
  const isLocked = status === 'locked';

  return (
    <Link 
      href={isLocked ? '#' : href}
      className={twMerge(
        "group relative block p-6 rounded-2xl border transition-all duration-300",
        isLocked 
          ? "bg-gray-900/50 border-white/5 cursor-not-allowed grayscale-[0.5]" 
          : "glass-panel border-white/10 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1",
        className
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <span className={clsx(
          "px-3 py-1 text-xs font-semibold rounded-full border",
          level === 'Beginner' && "bg-blue-500/10 text-blue-400 border-blue-500/20",
          level === 'Intermediate' && "bg-purple-500/10 text-purple-400 border-purple-500/20",
          level === 'Advanced' && "bg-orange-500/10 text-orange-400 border-orange-500/20"
        )}>
          {level}
        </span>
        {status === 'completed' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
        {status === 'locked' && <Lock className="w-5 h-5 text-gray-500" />}
      </div>

      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm mb-6 line-clamp-2">{description}</p>

      <div className="flex items-center gap-2 text-sm text-gray-500 group-hover:text-gray-300">
        <PlayCircle className="w-4 h-4" />
        <span>{duration}</span>
      </div>

      {!isLocked && (
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent group-hover:ring-blue-500/30 transition-all" />
      )}
    </Link>
  );
}
