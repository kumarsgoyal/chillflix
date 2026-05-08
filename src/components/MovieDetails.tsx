'use client'

import { useEffect, useState } from 'react'
import {
  Star,
  Clock3,
  Calendar,
  Globe,
  Play,
  ArrowLeft,
  Award,
} from 'lucide-react'

import { Movie } from '@/lib/types'
import { getMovieDetails } from '@/lib/movies'

interface Props {
  movieId: string
  onBack: () => void
}

export default function MovieDetails({ movieId, onBack }: Props) {
  const [movie, setMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)

  const handleWatchNow = () => {
    if (movie) {
      // Redirect directly to the streaming website
      const streamUrl = `https://streamimdb.ru/embed/${
        movie.Type === 'series' ? 'tv' : 'movie'
      }/${movie.imdbID}`
      window.open(streamUrl, '_blank', 'noopener,noreferrer')
    }
  }

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true)

      try {
        const data = await getMovieDetails(movieId)
        setMovie(data)
      } catch (error) {
        console.error('Error fetching movie details:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [movieId])

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative">
        <div className="absolute w-96 h-96 bg-red-600/20 rounded-full blur-[140px]" />

        <div className="relative z-10 text-center">
          <div className="w-16 h-16 border-4 border-zinc-800 border-t-[#E50914] rounded-full animate-spin mx-auto mb-6" />

          <h2 className="text-2xl font-bold text-white">
            Loading Experience...
          </h2>

          <p className="text-zinc-500 mt-3">
            Fetching cinematic details
          </p>
        </div>
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white px-6">
        <h2 className="text-4xl font-black text-red-500 mb-6">
          Movie Not Found
        </h2>

        <button
          onClick={onBack}
          className="px-7 py-3 rounded-2xl bg-[#E50914] hover:bg-[#f40612] transition-all duration-300"
        >
          Go Back
        </button>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-black overflow-hidden text-white">

        {/* BACKDROP */}
        <div className="absolute inset-0">
          <img
            src={
              movie.Poster !== 'N/A'
                ? movie.Poster
                : 'https://placehold.co/1600x900?text=No+Poster'
            }
            alt={movie.Title}
            className="w-full h-full object-cover scale-110 blur-md opacity-25"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60" />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
        </div>

        {/* LIGHT EFFECTS */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-red-600/15 rounded-full blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[180px]" />

        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-24">

          {/* BACK BUTTON */}
          <button
            onClick={onBack}
            className="group mb-12 flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 hover:bg-white/20 transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />

            <span className="font-medium">
              Back to Search
            </span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-14">

            {/* LEFT SIDE */}
            <div className="lg:sticky lg:top-28 h-fit">

              {/* POSTER */}
              <div className="relative group">

                <div className="absolute -inset-1 bg-gradient-to-r from-[#E50914]/40 via-red-500/20 to-orange-400/20 rounded-[32px] blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />

                <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-zinc-950/50 backdrop-blur-xl">

                  <img
                    src={
                      movie.Poster !== 'N/A'
                        ? movie.Poster
                        : 'https://placehold.co/500x750?text=No+Poster'
                    }
                    alt={movie.Title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  {/* PLAY BUTTON */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      onClick={handleWatchNow}
                      className="group/play w-24 h-24 rounded-full bg-[#E50914]/90 hover:bg-[#f40612] flex items-center justify-center shadow-2xl shadow-red-600/40 backdrop-blur-xl transition-all duration-300 hover:scale-110"
                    >
                      <Play className="w-10 h-10 fill-white text-white ml-1 group-hover/play:scale-110 transition-transform" />
                    </button>
                  </div>

                  {/* IMDb BADGE */}
                  {movie.imdbRating && (
                    <div className="absolute top-5 right-5 px-4 py-2 rounded-full bg-black/70 backdrop-blur-xl border border-white/10 flex items-center gap-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />

                      <span className="font-bold">
                        {movie.imdbRating}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* QUICK INFO */}
              <div className="mt-8 grid grid-cols-2 gap-4">

                {movie.Runtime && (
                  <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-4">
                    <Clock3 className="w-5 h-5 text-[#E50914] mb-3" />

                    <p className="text-zinc-400 text-sm">
                      Runtime
                    </p>

                    <h3 className="font-bold text-lg">
                      {movie.Runtime}
                    </h3>
                  </div>
                )}

                {movie.Year && (
                  <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-4">
                    <Calendar className="w-5 h-5 text-[#E50914] mb-3" />

                    <p className="text-zinc-400 text-sm">
                      Release
                    </p>

                    <h3 className="font-bold text-lg">
                      {movie.Year}
                    </h3>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div>

              {/* TITLE */}
              <div className="mb-8">

                <p className="uppercase tracking-[0.4em] text-sm text-[#E50914] mb-5 font-bold">
                  CINEMATIC EXPERIENCE
                </p>

                <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight">
                  <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                    {movie.Title}
                  </span>
                </h1>
              </div>

              {/* META TAGS */}
              <div className="flex flex-wrap gap-3 mb-10">

                {movie.Rated && (
                  <div className="px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl">
                    {movie.Rated}
                  </div>
                )}

                {movie.Genre?.split(',').map((genre) => (
                  <div
                    key={genre}
                    className="px-5 py-2 rounded-full bg-[#E50914]/10 border border-[#E50914]/20 text-[#ff6b72] backdrop-blur-xl"
                  >
                    {genre.trim()}
                  </div>
                ))}
              </div>

              {/* PLOT */}
              {movie.Plot && (
                <div className="mb-12">
                  <p className="text-xl leading-relaxed text-zinc-300 max-w-4xl">
                    {movie.Plot}
                  </p>
                </div>
              )}

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap gap-5 mb-16">

                <button
                  onClick={handleWatchNow}
                  className="group flex items-center gap-3 px-8 py-5 rounded-2xl bg-[#E50914] font-bold text-lg transition-all duration-300 hover:scale-105"
                >
                  <Play className="w-6 h-6 fill-white text-white group-hover:scale-110 transition-transform" />

                  Watch Now
                </button>

                <a
                  href={`https://www.imdb.com/title/${movie.imdbID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-5 rounded-2xl bg-yellow-500 text-black font-bold transition-all duration-300 hover:scale-105"
                >
                  View on IMDb →
                </a>
              </div>

              {/* DETAILS GRID */}
              <div className="grid md:grid-cols-2 gap-6">

                {movie.Director && (
                  <InfoCard
                    title="Director"
                    value={movie.Director}
                  />
                )}

                {movie.Writer && (
                  <InfoCard
                    title="Writer"
                    value={movie.Writer}
                  />
                )}

                {movie.Actors && (
                  <InfoCard
                    title="Cast"
                    value={movie.Actors}
                  />
                )}

                {movie.Language && (
                  <InfoCard
                    title="Language"
                    value={movie.Language}
                    icon={<Globe className="w-5 h-5 text-[#E50914]" />}
                  />
                )}

                {movie.Country && (
                  <InfoCard
                    title="Country"
                    value={movie.Country}
                  />
                )}

                {movie.Awards && (
                  <InfoCard
                    title="Awards"
                    value={movie.Awards}
                    icon={<Award className="w-5 h-5 text-yellow-400" />}
                  />
                )}

                {movie.BoxOffice && (
                  <InfoCard
                    title="Box Office"
                    value={movie.BoxOffice}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

/* INFO CARD */

function InfoCard({
  title,
  value,
  icon,
}: {
  title: string
  value: string
  icon?: React.ReactNode
}) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 transition-all duration-500 hover:bg-white/10 hover:scale-[1.02]">

      <div className="absolute inset-0 bg-gradient-to-br from-[#E50914]/0 to-[#E50914]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">

        {icon && (
          <div className="mb-4">
            {icon}
          </div>
        )}

        <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-zinc-500 mb-4">
          {title}
        </h3>

        <p className="text-white leading-relaxed text-lg">
          {value}
        </p>
      </div>
    </div>
  )
}

