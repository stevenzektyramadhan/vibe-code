import prisma from '@/lib/prisma';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';

// Force dynamic rendering to ensure fresh data
export const dynamic = 'force-dynamic';

async function getArticles() {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return articles;
}

export default async function LearnPage() {
  const articles = await getArticles();

  return (
    <div className="min-h-screen flex flex-col bg-[#050505]">
      <Navbar />
      
      <main className="flex-1 pt-24 px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Pusat <span className="text-gradient">Edukasi</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Pelajari dasar-dasar investasi saham, analisis teknikal, hingga strategi tingkat lanjut untuk meningkatkan portofoliomu.
            </p>
          </div>

          {/* Article Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Link 
                key={article.id} 
                href={`/learn/${article.slug}`}
                className="group block"
              >
                <div className="h-full glass-panel rounded-2xl overflow-hidden hover:bg-white/10 transition-colors flex flex-col">
                  {/* Image Placeholder - In real app, use article.imageUrl */}
                  <div className="h-48 w-full bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
                    {article.imageUrl ? (
                        <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-gray-600">
                          <BookOpen className="w-12 h-12" />
                        </div>
                    )}
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-xs font-medium text-emerald-400 border border-emerald-500/20">
                      {article.category}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h2 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-gray-400 text-sm line-clamp-3 mb-6 flex-1">
                      {article.content.substring(0, 150)}...
                    </p>
                    
                    <div className="flex items-center text-emerald-400 font-medium text-sm gap-2">
                        Baca Selengkapnya
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {articles.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500">Belum ada artikel yang tersedia saat ini.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
