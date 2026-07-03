import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Command, FileText, ChevronRight, Sparkles } from 'lucide-react';
import { useUIStore } from '../../../store';

const MOCK_RESULTS = [
  { id: 1, title: 'Enterprise Architecture Guidelines v2.4', type: 'Document', category: 'Engineering' },
  { id: 2, title: 'Q3 Financial Projections & AI Impact', type: 'Report', category: 'Finance' },
  { id: 3, title: 'Client Onboarding: Best Practices', type: 'Wiki', category: 'Customer Success' },
];

export function AISearchModal() {
  const { isSearchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<typeof MOCK_RESULTS>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    if (!isSearchOpen) {
      setQuery('');
      setResults([]);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(() => {
      setResults(MOCK_RESULTS);
      setIsSearching(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4 bg-secondary-900/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-3xl bg-white dark:bg-secondary-900 rounded-3xl shadow-2xl overflow-hidden border border-secondary-200 dark:border-secondary-800"
        >
          {/* Search Input Area */}
          <div className="relative flex items-center px-6 py-4 border-b border-secondary-100 dark:border-secondary-800">
            <Search className="h-6 w-6 text-primary-500 mr-4" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search anything using AI..."
              className="flex-1 bg-transparent border-none text-lg text-secondary-900 dark:text-white placeholder-secondary-400 focus:outline-none focus:ring-0"
            />
            <div className="flex items-center gap-2 text-xs text-secondary-400 font-medium">
              <span className="flex items-center justify-center h-6 w-6 rounded bg-secondary-100 dark:bg-secondary-800">
                <Command className="h-3 w-3" />
              </span>
              <span>K</span>
            </div>
            <button 
              onClick={() => setSearchOpen(false)}
              className="ml-4 p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-800 text-secondary-500 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* AI Suggestions / Results Area */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {!query && (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 mb-4">
                  <Sparkles className="h-8 w-8 text-purple-500" />
                </div>
                <h3 className="text-lg font-bold text-secondary-900 dark:text-white">AI Semantic Search</h3>
                <p className="mt-2 text-sm text-secondary-500 dark:text-secondary-400 max-w-sm mx-auto">
                  Type a question or keywords. Our AI will understand your intent and find exact answers across your enterprise data.
                </p>
              </div>
            )}

            {isSearching && (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center gap-2 text-primary-500">
                  <Sparkles className="h-5 w-5 animate-pulse" />
                  <span className="text-sm font-medium animate-pulse">Analyzing intent and searching documents...</span>
                </div>
              </div>
            )}

            {query && !isSearching && results.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-4 w-4 text-purple-500" />
                  <span className="text-sm font-semibold text-secondary-900 dark:text-white">AI Synthesized Answer</span>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-800/30 rounded-2xl p-5 mb-8 text-sm text-secondary-800 dark:text-secondary-200 leading-relaxed shadow-sm">
                  Based on your query, the most relevant information is found within the <strong>Enterprise Architecture Guidelines v2.4</strong>. It states that implementing the new AI-driven pipeline reduces data redundancy by 25%. You can read the full breakdown in the documents below.
                </div>

                <h4 className="text-xs font-bold text-secondary-400 uppercase tracking-wider mb-4">Relevant Sources</h4>
                <div className="space-y-2">
                  {results.map((result) => (
                    <div 
                      key={result.id}
                      className="group flex items-center justify-between p-4 rounded-xl hover:bg-secondary-50 dark:hover:bg-secondary-800/50 cursor-pointer transition-colors border border-transparent hover:border-secondary-200 dark:hover:border-secondary-700"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary-100 dark:bg-secondary-800 text-secondary-500">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {result.title}
                          </div>
                          <div className="text-xs text-secondary-500 flex items-center gap-2 mt-0.5">
                            <span className="px-1.5 py-0.5 rounded-md bg-secondary-200/50 dark:bg-secondary-700/50 text-[10px] uppercase font-bold tracking-wide">
                              {result.type}
                            </span>
                            {result.category}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-secondary-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
