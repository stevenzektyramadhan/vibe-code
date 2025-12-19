import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { TerminalOutput } from '@/components/simulation/TerminalOutput';
import { ArrowRight, TrendingUp, Shield, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050505]">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative px-4 pt-20 pb-32 sm:px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
          
          <div className="relative z-10 max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-emerald-400">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Platform Edukasi Saham #1 di Indonesia
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
              Belajar Saham Tanpa <br />
              <span className="text-gradient">Rasa Takut Rugi</span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Simulasikan investasimu dengan data real-time dan AI Advisor sebelum terjun ke pasar modal sesungguhnya.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
              <Link href="/dashboard" className="px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-emerald-600 rounded-full shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform flex items-center gap-2">
                Mulai Gratis
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-8 py-4 text-lg font-bold text-gray-300 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors">
                Lihat Demo
              </button>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black/50">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={BookOpen}
              title="Kurikulum Terstruktur"
              description="Dari pemula hingga mahir, pelajari analisis fundamental dan teknikal dengan materi yang mudah dipahami."
            />
            <FeatureCard 
              icon={TrendingUp}
              title="Simulasi Real-Time"
              description="Latihan trading dengan uang virtual menggunakan data pasar saham Indonesia (IHSG) yang sesungguhnya."
            />
            <FeatureCard 
              icon={Shield}
              title="Manajemen Risiko"
              description="Belajar mengelola portofolio dan meminimalisir risiko dengan panduan dari AI Risk Management kami."
            />
          </div>
        </section>

        {/* Terminal Demo Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/10 to-blue-900/10 pointer-events-none" />
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Analisis Saham Didukung <span className="text-emerald-400">AI Canggih</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Dapatkan rekomendasi dan analisis mendalam tentang emiten favoritmu. AI kami menganalisis laporan keuangan, tren pasar, dan berita terkini dalam hitungan detik.
              </p>
              <ul className="space-y-4">
                <ListItem>Analisis Laporan Keuangan Otomatis</ListItem>
                <ListItem>Prediksi Tren Berbasis Data Historis</ListItem>
                <ListItem>Rekomendasi Buy/Sell dengan Skor Keyakinan</ListItem>
              </ul>
            </div>
            
            <div className="flex-1 w-full flex justify-center perspective-1000">
              <div className="transform rotate-y-12 transition-transform hover:rotate-0 duration-500">
                <TerminalOutput 
                  command="analyze BBCA --timeframe=1Y --indicators=RSI,MACD"
                  output={`> TARGET: PT Bank Central Asia Tbk (BBCA)\n> PERIOD: 1 Year\n\n[ANALYSIS REPORT]\n• Trend: BULLISH (Strong Uptrend detected)\n• RSI (14): 62.5 (Neutral-Bullish)\n• MACD: Positive crossover confirmed\n• Volume: Above average (Accumulation phase)\n\n[AI RECOMMENDATION]\nACTION: BUY\nENTRY: 10,200 - 10,350\nTARGET: 11,500 (+12%)\nSTOP LOSS: 9,800\n\nNote: Strong banking sector performance supports this outlook.`} 
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl glass-panel group hover:bg-white/10 transition-colors">
      <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-emerald-400" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-gray-300">
      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
      {children}
    </li>
  );
}
