import { Movie } from '@/lib/types'
import { Star } from 'lucide-react'

interface Props {
  movie: Movie
  onSelect: (movieId: string) => void
}

export default function MovieCard({ movie, onSelect }: Props) {
  return (
    <div
      onClick={() => onSelect(movie.imdbID)}
      className="group relative cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-zinc-700/30 hover:scale-105 transition-all duration-500">
        <img
          src={
            movie.Poster !== 'N/A'
              ? movie.Poster
              : 'https://placehold.co/400x600?text=No+Poster'
          }
          alt={movie.Title}
          className="w-full h-[420px] object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* IMDb Rating Badge - Always visible */}
        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
          <div className="absolute top-3 left-3 bg-yellow-500 text-black px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
            <Star className="w-3 h-3 fill-black" />
            {movie.imdbRating}
          </div>
        )}
      </div>

      <div className="mt-3">
        <h2 className="font-bold text-lg line-clamp-1 transition-colors duration-300">
          {movie.Title}
        </h2>

        <div className="flex items-center justify-between mt-2 text-sm text-zinc-400">
          <span className="flex items-center gap-1">
             {movie.Year}
          </span>
          <span className="px-2 py-1 bg-zinc-800 rounded-full text-xs capitalize transition-colors duration-300">
            {movie.Type}
          </span>
        </div>
      </div>
    </div>
  )
}
