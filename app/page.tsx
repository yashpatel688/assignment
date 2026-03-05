'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MovieDetails } from '@/components/MovieDetails';
import { CastList } from '@/components/CastList';
import { SentimentCard } from '@/components/SentimentCard';

export default function Home() {
  const [imdbId, setImdbId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [movieData, setMovieData] = useState<any>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^tt\d{7,8}$/.test(imdbId)) {
      setError("Please enter a valid IMDb ID (e.g., tt0133093)");
      return;
    }

    setLoading(true);
    setError(null);
    setMovieData(null);

    try {
      const res = await fetch(`/api/movie?id=${imdbId}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch the movie');
      }

      setMovieData(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col items-center">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full text-center mb-10 mt-8"
      >
        <div className="inline-block relative">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 drop-shadow-2xl">
            IMDb <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600">Insights</span>
          </h1>
          <div className="absolute -inset-4 blur-2xl bg-gradient-to-r from-blue-500/30 to-purple-500/30 -z-10 rounded-full" />
        </div>
        <p className="text-gray-300 text-xl md:text-2xl lg:text-3xl max-w-3xl mx-auto font-light leading-relaxed">
          Discover a movie&apos;s vibe before you watch it. Enter an IMDb ID to get AI-powered sentiment analysis based on real audience reviews.
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-4xl mb-12"
      >
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <Search className="w-8 h-8 text-muted-foreground stroke-[2]" />
            </div>
            <input
              type="text"
              value={imdbId}
              onChange={(e) => setImdbId(e.target.value)}
              placeholder="e.g. tt0133093"
              className="w-full bg-white/10 border-2 border-white/20 rounded-full py-5 pl-20 pr-8 text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/50 focus:border-transparent transition-all shadow-2xl backdrop-blur-md text-2xl font-medium"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto flex-shrink-0 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-black rounded-3xl py-6 px-8 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] flex items-center gap-3 text-3xl justify-center uppercase tracking-wider"
          >
            {loading ? <Loader2 className="w-10 h-10 animate-spin" /> : "Analyze"}
          </button>
        </form>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-400 text-center mt-4 text-sm font-medium bg-red-500/10 py-2 px-4 rounded-lg inline-block mx-auto"
          >
            {error}
          </motion.p>
        )}
      </motion.div>

      {/* Results Area */}
      <AnimatePresence mode="wait">
        {movieData && !loading && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full space-y-6"
          >
            <MovieDetails movie={movieData} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SentimentCard sentiment={movieData.sentiment} />
              <CastList cast={movieData.cast} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading Skeleton */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full space-y-6 flex flex-col items-center"
          >
            <div className="glass-panel rounded-2xl p-6 h-64 w-full animate-pulse flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/3 lg:w-1/4 bg-white/10 rounded-xl h-full" />
              <div className="flex-1 space-y-4 py-4 w-full">
                <div className="h-10 bg-white/10 rounded w-3/4" />
                <div className="h-4 bg-white/10 rounded w-1/4" />
                <div className="space-y-2 pt-4">
                  <div className="h-4 bg-white/10 rounded w-full" />
                  <div className="h-4 bg-white/10 rounded w-5/6" />
                  <div className="h-4 bg-white/10 rounded w-4/6" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              <div className="glass-panel rounded-2xl p-6 h-40 animate-pulse bg-white/10" />
              <div className="glass-panel rounded-2xl p-6 h-40 animate-pulse bg-white/10" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
