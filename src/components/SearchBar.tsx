'use client'

import { Search, TrendingUp, Film, Tv, X } from 'lucide-react'

interface Props {
  query: string
  setQuery: (query: string) => void
}

export default function SearchBar({
  query,
  setQuery,
}: Props) {
  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Search Box */}
      <div className="relative group">
        {/* Background Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#E50914]/30 via-red-500/20 to-orange-400/20 rounded-3xl blur-2xl opacity-40 group-hover:opacity-70 transition duration-500" />

        <div className="relative bg-zinc-950/80 backdrop-blur-2xl border border-zinc-800 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.6)]">
          
          {/* Input Row */}
          <div className="flex items-center px-6">
            <Search className="w-6 h-6 text-[#E50914]" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search movies, shows, actors..."
              className="w-full bg-transparent px-5 py-6 text-lg text-white outline-none placeholder:text-zinc-500"
            />

            {query && (
              <button
                onClick={() => setQuery('')}
                className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-[#E50914] flex items-center justify-center transition-all duration-300"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-zinc-800 px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            
            {/* Stats */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-400">
              <div className="flex items-center gap-2">
                <Film className="w-4 h-4 text-[#E50914]" />
                <span>Movies</span>
              </div>

              <div className="flex items-center gap-2">
                <Tv className="w-4 h-4 text-orange-400" />
                <span>TV Series</span>
              </div>

              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span>Updated Daily</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

