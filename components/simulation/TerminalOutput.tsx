'use client';

import { Terminal, Copy } from 'lucide-react';
import { useState, useEffect } from 'react';

interface TerminalOutputProps {
  command: string;
}

export function TerminalOutput({ command }: TerminalOutputProps) {
  const [output, setOutput] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    async function fetchAnalysis() {
      try {
        const response = await fetch('/api/ai-advisor', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ command }),
        });
        
        const data = await response.json();
        
        if (isMounted) {
            if (response.ok) {
                setOutput(data.analysis);
            } else {
                setOutput('> Error: Failed to connect to AI Advisor system.');
            }
            setLoading(false);
        }
      } catch (error) {
        if (isMounted) {
            setOutput('> Error: Connection timed out.');
            setLoading(false);
        }
      }
    }

    fetchAnalysis();

    return () => {
      isMounted = false;
    };
  }, [command]);

  return (
    <div className="rounded-xl overflow-hidden bg-[#0c0c0c] border border-white/10 shadow-2xl font-mono text-sm max-w-3xl w-full">
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-500" />
          <span className="text-xs text-gray-500">ai-advisor @ edukasi-saham</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50" />
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-3 text-emerald-400">
          <span className="opacity-50">$</span>
          <span>{command}</span>
        </div>

        <div className="mt-4 text-gray-300 whitespace-pre-wrap leading-relaxed">
          {loading ? (
            <div className="flex gap-1 items-center animate-pulse">
              <span className="w-2 h-4 bg-emerald-500"></span>
              <span className="text-gray-500">Processing market data...</span>
            </div>
          ) : (
            output
          )}
        </div>
        
        {!loading && (
          <div className="mt-4 pt-4 border-t border-white/5 flex justify-end">
            <button className="flex items-center gap-2 px-3 py-1.5 text-xs text-gray-400 hover:text-white hover:bg-white/10 rounded transition-colors">
              <Copy className="w-3 h-3" />
              Copy Analysis
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
