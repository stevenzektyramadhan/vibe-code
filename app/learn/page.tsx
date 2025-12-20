
import prisma from '@/lib/prisma';
import { LessonCard } from '@/components/education/LessonCard';
import Link from 'next/link';

// Simple Article Card Component
function ArticleCard({ article }: { article: any }) {
  return (
    <Link 
      href={`/articles/${article.slug}`}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:bg-white/10"
    >
      {article.imageUrl && (
        <div className="mb-4 aspect-video w-full overflow-hidden rounded-lg">
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      )}
      <div className="space-y-2">
        <span className="inline-block rounded-full bg-blue-500/20 px-2 py-1 text-xs text-blue-300">
          {article.category}
        </span>
        <h3 className="line-clamp-2 text-lg font-semibold text-white group-hover:text-blue-300">
          {article.title}
        </h3>
        <p className="line-clamp-3 text-sm text-neutral-400">
          {article.content}
        </p>
      </div>
    </Link>
  );
}

export default async function LearnPage() {
  const lessons = await prisma.lesson.findMany({
    orderBy: { order: 'asc' },
  });

  const articles = await prisma.article.findMany({
    orderBy: { createdAt: 'desc' },
    take: 6,
  });

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20 pt-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Learning Center
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl">
            Master the stock market with our structured lessons and expert articles.
            Start your journey from beginner to pro.
          </p>
        </div>

        {/* Lessons Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Structured Lessons</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {lessons.map((lesson) => (
                  <LessonCard 
                    key={lesson.id} 
                    title={lesson.title}
                    description={lesson.description}
                    duration={`${lesson.duration} min`}
                    level={lesson.level as any}
                    status="unlocked"
                    href={`/lessons/${lesson.slug}`}
                  />
              ))}
          </div>
        </section>

        {/* Articles Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Latest Articles</h2>
            <button className="text-sm text-blue-400 hover:text-blue-300">View All</button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
