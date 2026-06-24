import { mockSearchResults, mockMovieDetails } from './mockData';

// Simulated delay helper
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Normalizes movie search results to prevent duplicates
 */
const getUniqueMovies = () => {
  const allMovies = Object.values(mockSearchResults).flat();
  const seen = new Set();
  return allMovies.filter((movie) => {
    const duplicate = seen.has(movie.imdbID);
    seen.add(movie.imdbID);
    return !duplicate;
  });
};

/**
 * Searches movies using live OMDb API or local Mock database
 */
export const searchMovies = async ({ query, type = '', year = '', apiKey = '', offlineMode = false }) => {
  // If offline mode is enabled or api key is missing, search local mock data
  if (offlineMode || !apiKey) {
    await delay(700); // Simulate network speed
    
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return { Response: "False", Error: "Something went wrong." };
    }

    // Direct match check in category map
    if (mockSearchResults[normalizedQuery]) {
      return {
        Search: mockSearchResults[normalizedQuery],
        totalResults: String(mockSearchResults[normalizedQuery].length),
        Response: "True"
      };
    }

    // Partial text matching across all unique mock movies
    const uniqueMovies = getUniqueMovies();
    let filtered = uniqueMovies.filter((movie) =>
      movie.Title.toLowerCase().includes(normalizedQuery)
    );

    if (type) {
      filtered = filtered.filter((movie) => movie.Type === type);
    }
    if (year) {
      filtered = filtered.filter((movie) => movie.Year.includes(year));
    }

    if (filtered.length > 0) {
      return {
        Search: filtered,
        totalResults: String(filtered.length),
        Response: "True"
      };
    }

    return { Response: "False", Error: "Movie not found!" };
  }

  // Live Mode: fetch from OMDb API
  try {
    const url = new URL('https://www.omdbapi.com/');
    url.searchParams.append('s', query);
    url.searchParams.append('apikey', apiKey);
    if (type) url.searchParams.append('type', type);
    if (year) url.searchParams.append('y', year);

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error searching OMDb API:', error);
    return { Response: "False", Error: "Failed to fetch from OMDb server. Please check connection." };
  }
};

/**
 * Gets detailed metadata for a single movie
 */
export const getMovieDetails = async (imdbID, { apiKey = '', offlineMode = false } = {}) => {
  if (offlineMode || !apiKey) {
    await delay(500); // Simulate network speed
    
    // Check direct match in detailed list
    if (mockMovieDetails[imdbID]) {
      return mockMovieDetails[imdbID];
    }

    // fallback: locate the movie in search results and construct a basic details structure
    const allMovies = getUniqueMovies();
    const basicMovie = allMovies.find((m) => m.imdbID === imdbID);
    if (basicMovie) {
      return {
        ...basicMovie,
        Rated: "N/A",
        Released: `01 Jan ${basicMovie.Year}`,
        Runtime: "N/A",
        Genre: "N/A",
        Director: "Unknown Director",
        Writer: "N/A",
        Actors: "N/A",
        Plot: "Plot information is not available in offline mode for this specific title. Please configure your OMDb API key in Settings to fetch full live synopsis, crew lists, and ratings.",
        Language: "English",
        Country: "N/A",
        Awards: "N/A",
        Ratings: [],
        imdbRating: "N/A",
        imdbVotes: "N/A",
        Response: "True"
      };
    }

    return { Response: "False", Error: "Movie details not found!" };
  }

  // Live Mode: fetch details
  try {
    const url = `https://www.omdbapi.com/?i=${imdbID}&plot=full&apikey=${apiKey}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return { Response: "False", Error: "Failed to fetch movie details. Please check connection." };
  }
};
