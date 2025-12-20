
import { auth } from '@/auth';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { ArrowRight, TrendingUp } from 'lucide-react';

export default async function RecommendationPage() {
  // Fetching AI recommendations
  const session = await auth();
  if (!session?.user?.id) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] text-white">
            <p>Please login to view recommendations.</p>
        </div>
    );
  }

  const recommendations = await prisma.recommendation.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20 pt-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-blue-500/10 mb-4 border border-blue-500/20">
            <TrendingUp className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-4xl font-bold text-white">
             AI Investment Analysis
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
             Based on your demographic profile and risk tolerance, our AI has curated this selection of assets.
          </p>
        </div>

        {recommendations.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((rec) => (
                <div key={rec.id} className="group glass-panel p-6 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-3xl font-bold text-white">{rec.stockSymbol}</h2>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium border border-emerald-500/20">
                        {Math.round(rec.confidenceScore * 100)}% Match
                    </span>
                </div>
                <div className="h-px w-full bg-white/5 mb-4"/>
                <p className="text-neutral-400 leading-relaxed mb-6">
                    {rec.reasoning}
                </p>
                <Link href={`/stocks/${rec.stockSymbol}`} className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium">
                    View Chart <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                </div>
            ))}
            </div>
        ) : (
            <div className="text-center py-20 glass-panel rounded-2xl border border-white/10">
                <p className="text-neutral-400 text-lg mb-6">No recommendations found yet.</p>
                <Link href="/onboarding" className="inline-flex items-center px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors">
                    Setup Profile
                </Link>
            </div>
        )}
      </div>
    </div>
  );
}
