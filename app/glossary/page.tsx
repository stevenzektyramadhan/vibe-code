import prisma from '@/lib/prisma';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { Search, Book } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getGlossaryItems() {
  const items = await prisma.glossaryItem.findMany({
    orderBy: { term: 'asc' },
  });
  return items;
}

export default async function GlossaryPage() {
  const items = await getGlossaryItems();

  // Group by first letter
  const groupedItems = items.reduce((acc, item) => {
    const letter = item.term.charAt(0).toUpperCase();
    if (!acc[letter]) {
      acc[letter] = [];
    }
    acc[letter].push(item);
    return acc;
  }, {} as Record<string, typeof items>);

  const letters = Object.keys(groupedItems).sort();

  return (
    <div className="min-h-screen flex flex-col bg-[#050505]">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
            
            {/* Header */}
            <div className="text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">
                    <Book className="w-4 h-4" />
                    Kamus Investasi
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white">
                    Glossary <span className="text-gradient">Saham</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Kumpulan istilah penting dalam dunia pasar modal yang perlu Anda ketahui.
                </p>

                {/* Search Bar Placeholder (Functional in client version, visual here) */}
                <div className="max-w-md mx-auto relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="w-5 h-5 text-gray-500" />
                    </div>
                    <input 
                        type="text" 
                        placeholder="Cari istilah..." 
                        className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                        disabled // Disabled for now as this is a server component without client search logic
                    />
                </div>
            </div>

            {/* Glossary Grid */}
            <div className="space-y-12">
                {letters.map((letter) => (
                    <div key={letter} className="relative">
                        <div className="sticky top-20 z-10 bg-[#050505]/95 backdrop-blur-sm py-4 border-b border-white/10 mb-6">
                            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600">
                                {letter}
                            </h2>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {groupedItems[letter].map((item) => (
                                <div 
                                    key={item.id} 
                                    className="glass-panel p-6 rounded-2xl hover:bg-white/10 transition-colors group"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                            {item.term}
                                        </h3>
                                        {item.category && (
                                            <span className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-400 border border-white/5">
                                                {item.category}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {item.definition}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                {items.length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        Belum ada istilah yang tersedia.
                    </div>
                )}
            </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
