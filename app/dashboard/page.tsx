import { Navbar } from '@/components/ui/Navbar';
import { StatCard } from '@/components/dashboard/StatCard';
import { LessonCard } from '@/components/education/LessonCard';
import { TrendingUp, Award, BookOpen, Clock } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Welcome Section */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">
            Selamat Datang, <span className="text-gradient">Trader Muda!</span>
          </h1>
          <p className="text-gray-400 mt-2">Lanjutkan perjalanan belajarmu hari ini.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard 
            label="Total XP" 
            value="2,450" 
            icon={Award} 
            trend="+150 xp" 
            trendUp={true} 
          />
          <StatCard 
            label="Modul Selesai" 
            value="4/12" 
            icon={BookOpen} 
          />
          <StatCard 
            label="Portfolio Virtual" 
            value="Rp 105.2jt" 
            icon={TrendingUp} 
            trend="+5.2%" 
            trendUp={true} 
          />
          <StatCard 
            label="Jam Belajar" 
            value="12.5h" 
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
            
            <LessonCard 
              title="Pengenalan Pasar Modal"
              description="Pahami dasar-dasar investasi saham, IHSG, dan cara kerja bursa efek di Indonesia."
              duration="15 min"
              level="Beginner"
              status="completed"
              href="/lessons/market-intro"
            />
            
            <LessonCard 
              title="Analisis Fundamental Dasar"
              description="Cara membaca laporan keuangan sederhana dan menilai kesehatan perusahaan."
              duration="25 min"
              level="Beginner"
              status="unlocked"
              href="/lessons/fundamental-1"
            />
            
            <LessonCard 
              title="Candlestick Patterns"
              description="Mengenal pola-pola candlestick utama untuk memprediksi pergerakan harga jangka pendek."
              duration="30 min"
              level="Intermediate"
              status="locked"
              href="/lessons/candlestick"
            />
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
