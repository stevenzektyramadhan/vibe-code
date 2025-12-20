import { Navbar } from '@/components/ui/Navbar';
import { StatCard } from '@/components/dashboard/StatCard';
import { LessonCard } from '@/components/education/LessonCard';
import { TrendingUp, Award, BookOpen, Clock } from 'lucide-react';
import prisma from '@/lib/prisma';

import { auth } from '@/auth';
import { redirect } from 'next/navigation';

async function getData() {
  const session = await auth();
  if (!session?.user?.email) return null;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      completedLessons: true,
    }
  });

  const lessons = await prisma.lesson.findMany({
    orderBy: { order: 'asc' }
  });

  return { user, lessons };
}

export default async function Dashboard() {
  const data = await getData();

  if (!data || !data.user) {
    redirect('/login');
  }
  
  const { user, lessons } = data;

  // Calculate stats
  const totalXP = user.xp;
  const completedCount = user.completedLessons.length;
  const totalLessons = lessons.length;
  
  // Hardcoded for now as they aren't in schema yet or need complex calc
  const learningHours = "12.5h"; 
  const portfolioValue = "Rp 105.2jt";
  const portfolioTrend = "+5.2%";

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Welcome Section */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">
            Selamat Datang, <span className="text-gradient">{user.name || 'Trader Muda'}!</span>
          </h1>
          <p className="text-gray-400 mt-2">Lanjutkan perjalanan belajarmu hari ini.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard 
            label="Total XP" 
            value={totalXP.toLocaleString()} 
            icon={Award} 
            trend="+150 xp" 
            trendUp={true} 
          />
          <StatCard 
            label="Modul Selesai" 
            value={`${completedCount}/${totalLessons}`} 
            icon={BookOpen} 
          />
          <StatCard 
            label="Portfolio Virtual" 
            value={portfolioValue} 
            icon={TrendingUp} 
            trend={portfolioTrend} 
            trendUp={true} 
          />
          <StatCard 
            label="Jam Belajar" 
            value={learningHours} 
            icon={Clock} 
          />
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Learning Path */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-white">Modul Pembelajaran</h2>
              <button className="text-sm text-emerald-400 hover:text-emerald-300">Lihat Semua</button>
            </div>
            
            {lessons.map((lesson, index) => {
              const isCompleted = user.completedLessons.some(cl => cl.id === lesson.id);
              
              // Logic: 
              // - Completed if in completedLessons
              // - Unlocked if previous lesson is completed OR it's the first lesson
              // - Locked otherwise
              let status: 'locked' | 'unlocked' | 'completed' = 'locked';
              
              if (isCompleted) {
                status = 'completed';
              } else {
                const prevLesson = index > 0 ? lessons[index - 1] : null;
                const prevCompleted = prevLesson 
                  ? user.completedLessons.some(cl => cl.id === prevLesson.id)
                  : true; // First lesson is always unlocked (if not completed)
                
                if (prevCompleted) {
                  status = 'unlocked';
                }
              }

              return (
                <LessonCard 
                  key={lesson.id}
                  title={lesson.title}
                  description={lesson.description}
                  duration={`${lesson.duration} min`}
                  level={lesson.level as "Beginner" | "Intermediate" | "Advanced"}
                  status={status}
                  href={`/lessons/${lesson.slug}`}
                />
              );
            })}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="p-6 rounded-2xl glass-panel">
              <h3 className="text-lg font-bold text-white mb-4">Rekomendasi Hari Ini</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs">
                      BBRI
                    </div>
                    <div>
                      <div className="font-bold text-white">Bank Rakyat Ind...</div>
                      <div className="text-xs text-gray-400">Finance</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-emerald-400 font-bold">+2.4%</div>
                    <div className="text-xs text-gray-500">Strong Buy</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-xs">
                      TLKM
                    </div>
                    <div>
                      <div className="font-bold text-white">Telkom Indo...</div>
                      <div className="text-xs text-gray-400">Infra</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-red-400 font-bold">-1.2%</div>
                    <div className="text-xs text-gray-500">Hold</div>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 py-2 text-sm text-center text-gray-400 hover:text-white border border-white/10 rounded-lg hover:bg-white/5 transition-colors">
                Buka Terminal AI
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
