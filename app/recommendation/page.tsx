'use client';

import { useState, useEffect } from 'react';
import { generateRecommendations } from '@/app/lib/actions';
import { Loader2, TrendingUp, Shield, Zap, AlertTriangle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

interface Recommendation {
  symbol: string;
  confidenceScore: number;
  reasoning: string;
}

export default function RecommendationPage() {
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<Recommendation[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecommendations = async () => {
      // Add a slight artificial delay for the "Analysis" feel if the API is too fast
      const minLoadingTime = 2500; 
      const startTime = Date.now();

      try {
        const result = await generateRecommendations();
        
        if (result.error) {
            setError(result.error);
        } else if (result.data) {
            setRecommendations(result.data);
        }
      } catch (err) {
        setError('Terjadi kesalahan saat memproses data.');
        console.error(err);
      } finally {
        const elapsed = Date.now() - startTime;
        if (elapsed < minLoadingTime) {
            await new Promise(resolve => setTimeout(resolve, minLoadingTime - elapsed));
        }
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen flex flex-col bg-[#050505] overflow-hidden">
        <section className="flex-1 flex flex-col items-center justify-center relative p-4">
            {/* Ambient Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] animate-pulse" />
            </div>

            <div className="relative z-10 text-center space-y-8">
                <div className="relative w-32 h-32 mx-auto">
                    <div className="absolute inset-0 rounded-full border-t-2 border-emerald-500 animate-spin" />
                    <div className="absolute inset-2 rounded-full border-r-2 border-blue-500 animate-spin duration-700" />
                    <div className="absolute inset-4 rounded-full border-b-2 border-purple-500 animate-spin duration-1000" />
                    
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Zap className="w-10 h-10 text-white animate-pulse" />
                    </div>
                </div>

                <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-white">
                        AI Advisor sedang bekerja...
                    </h2>
                    <div className="flex flex-col items-center gap-2 text-gray-400">
                        <span className="animate-fade-in-up" style={{ animationDelay: '0s' }}>Menganalisis Profil Risiko Anda</span>
                        <span className="animate-fade-in-up" style={{ animationDelay: '0.8s' }}>Memindai Data Historis Pasar</span>
                        <span className="animate-fade-in-up" style={{ animationDelay: '1.6s' }}>Mencocokkan Strategi Investasi</span>
                    </div>
                </div>
            </div>
        </section>
      </main>
    );
  }

  if (error) {
      return (
        <main className="min-h-screen flex flex-col bg-[#050505]">
            <section className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="glass-panel p-8 rounded-2xl max-w-md w-full text-center space-y-6">
                    <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto text-red-500">
                        <AlertTriangle className="w-8 h-8" />
                    </div>
                    <h2 className="text-xl font-bold text-white">Gagal Memuat Rekomendasi</h2>
                    <p className="text-gray-400">{error}</p>
                    <Link href="/onboarding" className="inline-block px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-white">
                        Coba Lagi / Edit Profil
                    </Link>
                </div>
            </section>
        </main>
      );
  }

  return (
    <main className="min-h-screen flex flex-col bg-[#050505]">
      <section className="flex-1 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
            
            <div className="text-center space-y-4 animate-in slide-in-from-bottom-8 fade-in duration-700">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-4">
                    <CheckCircle2 className="w-4 h-4" />
                    Analisis Selesai
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white">
                    Rekomendasi <span className="text-gradient">Portfolio Anda</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Berdasarkan profil risiko dan tujuan finansial Anda, berikut adalah 3 saham pilihan AI Advisor kami.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {recommendations?.map((rec, idx) => (
                    <div 
                        key={rec.symbol}
                        className="glass-panel p-8 rounded-3xl group hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 animate-in slide-in-from-bottom-8 fade-in"
                        style={{ animationDelay: `${idx * 150}ms` }}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl font-bold text-white group-hover:bg-emerald-500/20 group-hover:border-emerald-500 transition-colors">
                                {rec.symbol}
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-xs text-gray-400 uppercase tracking-wider">AI Confidence</span>
                                <span className="text-2xl font-bold text-emerald-400">
                                    {(rec.confidenceScore * 100).toFixed(0)}%
                                </span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Analisis AI</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {rec.reasoning}
                                </p>
                            </div>

                            <div className="pt-6 mt-6 border-t border-white/10 flex gap-2">
                                <Link 
                                    href={`/dashboard?symbol=${rec.symbol}`}
                                    className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-medium text-center hover:bg-emerald-500 transition-colors"
                                >
                                    Beli Saham
                                </Link>
                                <button className="p-3 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
                                    <TrendingUp className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-center bg-blue-900/10 border-blue-500/20">
                <div className="p-4 bg-blue-500/20 rounded-xl text-blue-400">
                    <Shield className="w-8 h-8" />
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-2">Disclaimer Penting</h3>
                    <p className="text-gray-400 text-sm">
                        Rekomendasi ini dihasilkan oleh AI berdasarkan data historis dan profil Anda. 
                        Investasi saham mengandung risiko. Pastikan Anda melakukan analisis mandiri (Do Your Own Research) sebelum mengambil keputusan investasi.
                    </p>
                </div>
            </div>

        </div>
      </section>
    </main>
  );
}
