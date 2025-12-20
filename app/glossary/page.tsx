
import prisma from '@/lib/prisma';
import { GlossaryList } from './glossary-list';

export default async function GlossaryPage() {
  const items = await prisma.glossaryItem.findMany({
    orderBy: { term: 'asc' },
  });

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-20 pt-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
            Kamus <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Saham</span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl">
            A comprehensive dictionary for stock market terminology in Indonesian.
          </p>
        </div>
        
        <GlossaryList items={items} />
      </div>
    </div>
  );
}
