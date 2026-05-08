'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'
import SearchBar from '@/components/SearchBar'
import MoviesGrid from '@/components/MoviesGrid'
import HomeSection from '@/components/HomeSection'
import MovieDetails from '@/components/MovieDetails'
import { searchMovies } from '@/lib/movies'
import { Movie } from '@/lib/types'

export default function HomePage() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null)

  useEffect(() => {
    const fetchMovies = async () => {
      if (!query.trim()) {
        setMovies([])
        return
      }

      setLoading(true)

      try {
        const data = await searchMovies(query)

        if (data.Search) {
          setMovies(data.Search)
        } else {
          setMovies([])
        }
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    const timer = setTimeout(fetchMovies, 500)

    return () => clearTimeout(timer)
  }, [query])

  return (
    <main className="min-h-screen bg-black text-white">
      {selectedMovieId ? (
        <MovieDetails
          movieId={selectedMovieId}
          onBack={() => setSelectedMovieId(null)}
        />
      ) : (
        <>
          <Navbar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          {activeTab === 'home' && (
            <HomeSection setActiveTab={setActiveTab} />
          )}

          {activeTab === 'search' && (
            <div className="relative min-h-screen overflow-hidden bg-black">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop"
                  alt="Cinema Background"
                  className="w-full h-full object-cover opacity-30"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black" />
              </div>

              {/* Glow Effects */}
              <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
              <div className="absolute bottom-20 right-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-[120px]" />

              {/* Content */}
              <div className="relative z-10 pt-32 pb-20">
                <SearchBar
                  query={query}
                  setQuery={setQuery}
                />

                {loading ? (
                  <div className="text-center mt-10">
                    Loading...
                  </div>
                ) : (
                  <MoviesGrid
                    movies={movies}
                    query={query}
                    onSelectMovie={(movieId) => setSelectedMovieId(movieId)}
                  />
                )}
              </div>
            </div>
          )}
        </>
      )}
    </main>
  )
}