const API_KEY = import.meta.env.VITE_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

// Fetch trending movies (for homepage default)
export const fetchTrending = async () => {
  const res = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`)
  if (!res.ok) throw new Error('Failed to fetch trending movies')
  const data = await res.json()
  return data.results
}

export const searchMovies = async (query) => {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
  )
  if (!res.ok) throw new Error('Failed to search movies')
  const data = await res.json()
  return data.results
}

// Fetch single movie details by ID
export const fetchMovieDetails = async (id) => {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=credits`
  )
  if (!res.ok) throw new Error('Failed to fetch movie details')
  const data = await res.json()
  return data
}

// Fetch movie videos (trailers, teasers, etc.)
export const fetchMovieVideos = async (id) => {
  const res = await fetch(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`)
  if (!res.ok) throw new Error('Failed to fetch movie videos')
  const data = await res.json()
  return data
}

export const fetchTopRated = async () => {
  const res = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`)
  if (!res.ok) throw new Error('Failed to fetch top rated movies')
  const data = await res.json()
  return data.results
}

export const fetchUpcoming = async () => {
  const res = await fetch(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}`)
  if (!res.ok) throw new Error('Failed to fetch upcoming movies')
  const data = await res.json()
  return data.results
}