import axios from "axios";

const movieBaseUrl = "https://api.themoviedb.org/3";
const apiKey = "34d3f2d2b5c18ea86789c17cefc32e67";

const api = axios.create({
  baseURL: movieBaseUrl,
  timeout: 15000,
  params: {
    api_key: apiKey,
  },
});

// Centralized API Error Handler
const getErrorMessage = (error) => {
  // Request timeout
  if (error.code === "ECONNABORTED") {
    return "The request took too long. Please try again.";
  }

  // Network error
  if (!error.response) {
    return "Unable to connect. Please check your internet connection.";
  }

  const status = error.response.status;

  switch (status) {
    case 400:
      return "Invalid request. Please try again.";

    case 401:
      return "API authentication failed. Please check the API configuration.";

    case 403:
      return "You don't have permission to access this content.";

    case 404:
      return "The requested content could not be found.";

    case 429:
      return "Too many requests. Please wait a moment and try again.";

    case 500:
    case 501:
    case 502:
    case 503:
    case 504:
      return "The movie service is temporarily unavailable. Please try again later.";

    default:
      return (
        error.response.data?.status_message ||
        "Something went wrong. Please try again."
      );
  }
};

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Keep canceled requests unchanged
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    const originalMessage = error.message;

    error.originalMessage = originalMessage;
    error.userMessage = getErrorMessage(error);
    error.message = error.userMessage;

    console.error("TMDB API Error:", {
      message: error.userMessage,
      status: error.response?.status,
      originalError: originalMessage,
    });

    return Promise.reject(error);
  },
);

// Home APIs
const getTreandingVideos = () => {
  return api.get("/trending/all/day");
};

const getTopRatedVideos = () => {
  return api.get("/movie/top_rated");
};

const getActionVideos = () => {
  return api.get("/discover/movie", {
    params: {
      with_genres: 28,
    },
  });
};

// Movie Details APIs
const getMovieDetails = (id, mediaType = "movie") => {
  return api.get(`/${mediaType}/${id}`);
};

const getMovieVideos = (id, mediaType = "movie") => {
  return api.get(`/${mediaType}/${id}/videos`);
};

const getMovieCredits = (id, mediaType = "movie") => {
  return api.get(`/${mediaType}/${id}/credits`);
};

const getMovieRecommendations = (id, mediaType = "movie") => {
  return api.get(`/${mediaType}/${id}/recommendations`);
};

const getSimilarMovies = (id, mediaType = "movie") => {
  return api.get(`/${mediaType}/${id}/similar`);
};

// Studio APIs
const getStudioMovies = (
  companyId,
  page = 1,
  sortBy = "popularity.desc",
  genreId,
) =>
  api.get("/discover/movie", {
    params: {
      with_companies: companyId,
      sort_by: sortBy,
      page,
      ...(genreId ? { with_genres: genreId } : {}),
    },
  });

const getStudioTV = (companyId, page = 1) =>
  api.get("/discover/tv", {
    params: {
      with_companies: companyId,
      sort_by: "popularity.desc",
      page,
    },
  });

const searchMovies = (query, page = 1) =>
  api.get("/search/multi", {
    params: {
      query,
      page,
      include_adult: false,
    },
  });

const getOriginalsMovies = (companyIds, page = 1) =>
  api.get("/discover/movie", {
    params: {
      with_companies: companyIds.join("|"),
      sort_by: "popularity.desc",
      page,
      include_adult: false,
    },
  });

const getOriginalsTV = (companyIds, page = 1) =>
  api.get("/discover/tv", {
    params: {
      with_companies: companyIds.join("|"),
      sort_by: "popularity.desc",
      page,
      include_adult: false,
    },
  });

const discoverMovies = ({
  page = 1,
  genre = "",
  year = "",
  sortBy = "popularity.desc",
} = {}) =>
  api.get("/discover/movie", {
    params: {
      page,
      sort_by: sortBy,
      include_adult: false,
      ...(genre ? { with_genres: genre } : {}),
      ...(year ? { primary_release_year: year } : {}),
    },
  });

const discoverSeries = ({
  page = 1,
  genre = "",
  year = "",
  sortBy = "popularity.desc",
} = {}) =>
  api.get("/discover/tv", {
    params: {
      page,
      sort_by: sortBy,
      include_adult: false,
      ...(genre ? { with_genres: genre } : {}),
      ...(year ? { first_air_date_year: year } : {}),
    },
  });

export default {
  getTreandingVideos,
  getTopRatedVideos,
  getActionVideos,
  getMovieDetails,
  getMovieVideos,
  getMovieCredits,
  getMovieRecommendations,
  getSimilarMovies,
  getStudioMovies,
  getStudioTV,
  searchMovies,
  getOriginalsMovies,
  getOriginalsTV,
  discoverMovies,
  discoverSeries,
};
