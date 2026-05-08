import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)

    const query = searchParams.get('q')

    if (!query) {
      return NextResponse.json(
        { error: 'Query required' },
        { status: 400 }
      )
    }

    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${query}`,
      {
        next: { revalidate: 3600 },
      }
    )

    const data = await response.json()

    // If search was successful and returned movies, fetch details for each to get ratings
    if (data.Response === 'True' && data.Search) {
      const moviesWithDetails = await Promise.all(
        data.Search.map(async (movie: any) => {
          try {
            const detailsResponse = await fetch(
              `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${movie.imdbID}`,
              {
                cache: 'no-store',
              }
            )
            const details = await detailsResponse.json()
            
            console.log(`Fetched details for ${movie.Title}:`, {
              imdbRating: details.imdbRating,
              Genre: details.Genre
            })
            
            // Merge basic info with details (including rating)
            return {
              ...movie,
              imdbRating: details.imdbRating,
              Genre: details.Genre,
              Plot: details.Plot,
            }
          } catch (error) {
            console.error(`Error fetching details for ${movie.Title}:`, error)
            // If fetching details fails, return the basic movie info
            return movie
          }
        })
      )

      console.log('Movies with details:', moviesWithDetails.map(m => ({ title: m.Title, rating: m.imdbRating })))

      return NextResponse.json({
        ...data,
        Search: moviesWithDetails,
      })
    }

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch movies' },
      { status: 500 }
    )
  }
}