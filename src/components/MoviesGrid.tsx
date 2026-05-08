import MovieCard from './MovieCard'
import { Movie } from '@/lib/types'

interface Props {
  movies: Movie[]
  query: string
  onSelectMovie: (movieId: string) => void
}

export default function MoviesGrid({ movies, query, onSelectMovie }: Props) {
  // Don't show "No movies found" if search is empty
  if (!movies.length && (!query || !query.trim())) {
    return null
  }

  // Show "No movies found" only when there's a search query but no results
  if (!movies.length && query && query.trim()) {
    return (
      <div className="text-center mt-16 text-zinc-400">
        No movies found for "{query}"
      </div>
    )
  }

  return (
    <div className="mt-20 px-8 md:px-12 lg:px-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-16 gap-y-12">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onSelect={onSelectMovie}
          />
        ))}
      </div>
    </div>
  )
}