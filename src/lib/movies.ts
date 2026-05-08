import { Movie } from './types'

export async function searchMovies(query: string) {
  const response = await fetch(
    `/api/movies/search?q=${encodeURIComponent(query)}`
  )

  return response.json()
}

export async function getMovieDetails(id: string): Promise<Movie> {
  const response = await fetch(
    `/api/movies/details?id=${id}`
  )

  return response.json()
}