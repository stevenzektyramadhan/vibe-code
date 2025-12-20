'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

interface GlossaryItem {
  id: string;
  term: string;
  definition: string;
  category: string | null;
}

export function GlossaryList({ items }: { items: GlossaryItem[] }) {
  const [query, setQuery] = useState('');

  const filteredItems = items.filter((item) =>
    item.term.toLowerCase().includes(query.toLowerCase()) ||
    item.definition.toLowerCase().includes(query.toLowerCase())
  );

  // Group by first letter
  const grouped = filteredItems.reduce((acc, item) => {
    const letter = item.term[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(item);
    return acc;
  }, {} as Record<string, GlossaryItem[]>);

  const sortedLetters = Object.keys(grouped).sort();

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="relative max-w-xl">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Search className="h-5 w-5 text-neutral-400" />
        </div>
        <input
          type="text"
          className="block w-full rounded-lg border border-neutral-800 bg-neutral-900/50 py-3 pl-10 pr-4 text-white placeholder-neutral-500 backdrop-blur-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="Search for terms..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Results */}
      <div className="space-y-12">
        {sortedLetters.map((letter) => (
          <div key={letter} className="relative">
             <div className="sticky top-20 z-10 bg-[#0A0A0A]/90 backdrop-blur pb-4 pt-2">
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  {letter}
                </h2>
                <div className="h-px w-full bg-gradient-to-r from-blue-500/50 to-transparent mt-2"/>
             </div>
             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-4">
                {grouped[letter].map((item) => (
                  <div key={item.id} className="group glass-panel rounded-xl p-6 border border-white/5 hover:border-blue-500/30 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-300">
                        {item.term}
                      </h3>
                      {item.category && (
                        <span className="text-[10px] uppercase tracking-wider text-neutral-500 border border-neutral-800 px-2 py-0.5 rounded-full">
                          {item.category}
                        </span>
                      )}
                    </div>
                    <p className="text-neutral-400 text-sm leading-relaxed">
                      {item.definition}
                    </p>
                  </div>
                ))}
             </div>
          </div>
        ))}
        {filteredItems.length === 0 && (
            <div className="text-center py-20">
                <p className="text-neutral-500 text-lg">No terms found matching "{query}"</p>
            </div>
        )}
      </div>
    </div>
  );
}
