import prisma from '@/lib/prisma';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getArticle(slug: string) {
  const article = await prisma.article.findUnique({
    where: { slug: slug },
  });
  return article;
}

export default async function ArticlePage({ params }: PageProps) {
  // Await params as required in Next.js 15+ (or recent Next.js versions effectively treat it as such/best practice)
  const { slug } = await params; 
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#050505]">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-20">
        <article className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Back Button */}
          <Link 
            href="/learn"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Artikel
          </Link>

          {/* Hero Image / Header */}
          <div className="glass-panel rounded-3xl overflow-hidden p-1 mb-10">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-900">
                {article.imageUrl && (
                    <img 
                      src={article.imageUrl} 
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="flex flex-wrap items-center gap-4 mb-4 text-sm">
                        <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-2">
                            <Tag className="w-3 h-3" />
                            {article.category}
                        </span>
                        <span className="text-gray-300 flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            {new Date(article.createdAt).toLocaleDateString('id-ID', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 leading-tight">
                        {article.title}
                    </h1>
                </div>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert prose-lg max-w-none">
            <div className="glass-panel p-8 md:p-12 rounded-3xl">
                <div className="whitespace-pre-wrap text-gray-300 leading-relaxed">
                    {article.content}
                </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
