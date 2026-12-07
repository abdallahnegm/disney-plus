import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  HiFilm,
  HiStar,
  HiChevronLeft,
  HiChevronRight,
  HiPlay,
  HiAdjustmentsHorizontal,
} from "react-icons/hi2";

import GlobalApi from "../services/GlobalApi";
import WatchlistButton from "../components/WatchlistButton";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const BACKDROP_BASE_URL = "https://image.tmdb.org/t/p/original";

const GENRES = [
  { id: "", name: "All Genres" },
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 27, name: "Horror" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
];

const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Most Popular" },
  { value: "vote_average.desc", label: "Top Rated" },
  { value: "primary_release_date.desc", label: "Newest First" },
  { value: "primary_release_date.asc", label: "Oldest First" },
  { value: "revenue.desc", label: "Highest Revenue" },
];

const YEARS = Array.from(
  { length: 2026 - 2000 + 1 },
  (_, index) => 2026 - index,
);

function Movies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [sortBy, setSortBy] = useState("popularity.desc");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchMovies = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await GlobalApi.discoverMovies({
          page,
          genre,
          year,
          sortBy,
        });

        if (!isMounted) return;

        setMovies(response.data.results || []);
        setTotalPages(Math.min(response.data.total_pages || 1, 500));
      } catch (err) {
        if (!isMounted) return;

        console.error("Movies Error:", err);
        setError("Couldn't load movies. Please try again.");
        setMovies([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchMovies();

    return () => {
      isMounted = false;
    };
  }, [page, genre, year, sortBy, retry]);

  const handleFilterChange = (setter, value) => {
    setter(value);
    setPage(1);
  };

  const featured = movies.find((movie) => movie.backdrop_path);

  const getTitle = (movie) => movie.title || movie.original_title || "Unknown";

  const getYear = (movie) =>
    movie.release_date ? movie.release_date.slice(0, 4) : "Unknown";

  return (
    <main className="min-h-screen bg-[#070B16] text-white pt-28 pb-20">
      {/* Heading */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10">
        <p className="flex items-center gap-2 text-[#02A8E0] text-xs font-bold tracking-[0.3em] mb-4">
          <HiFilm size={17} />
          EXPLORE THE COLLECTION
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          DISCOVER <span className="text-[#02A8E0]">MOVIES</span>
        </h1>

        <p className="text-gray-400 max-w-2xl leading-7">
          Explore thousands of movies, discover hidden gems, and find your next
          favorite story.
        </p>
      </section>

      {/* Featured Movie */}
      {!loading && featured && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 mb-14">
          <div className="relative min-h-[380px] md:min-h-[480px] rounded-3xl overflow-hidden flex items-end">
            <img
              src={`${BACKDROP_BASE_URL}${featured.backdrop_path}`}
              alt={getTitle(featured)}
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#070B16] via-[#070B16]/75 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent" />

            <div className="relative z-10 p-6 md:p-12 max-w-2xl">
              <span className="inline-block px-3 py-1.5 rounded-full bg-[#02A8E0]/15 border border-[#02A8E0]/30 text-[#35C6F4] text-xs font-bold tracking-wider mb-5">
                FEATURED MOVIE
              </span>

              <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
                {getTitle(featured)}
              </h2>

              <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
                <span>{getYear(featured)}</span>

                {featured.vote_average > 0 && (
                  <span className="flex items-center gap-1 text-[#35C6F4]">
                    <HiStar />
                    {featured.vote_average.toFixed(1)}
                  </span>
                )}

                <span>Movie</span>
              </div>

              <p className="text-gray-300 text-sm md:text-base leading-7 line-clamp-3 mb-7">
                {featured.overview || "Discover this movie."}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/movie/${featured.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#02A8E0] hover:bg-[#35C6F4] font-bold transition"
                >
                  <HiPlay size={20} />
                  Explore Movie
                </Link>

                <WatchlistButton movie={featured} mediaType="movie" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10">
        <div className="flex items-center gap-2 mb-5">
          <HiAdjustmentsHorizontal className="text-[#02A8E0]" size={22} />
          <h2 className="font-bold text-lg">Explore & Filter</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-gray-400 mb-2">GENRE</label>
            <select
              value={genre}
              onChange={(e) => handleFilterChange(setGenre, e.target.value)}
              className="w-full bg-[#101827] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#02A8E0] text-white"
            >
              {GENRES.map((item) => (
                <option key={item.id || "all"} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-2">
              RELEASE YEAR
            </label>
            <select
              value={year}
              onChange={(e) => handleFilterChange(setYear, e.target.value)}
              className="w-full bg-[#101827] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#02A8E0] text-white"
            >
              <option value="">All Years</option>
              {YEARS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-2">SORT BY</label>
            <select
              value={sortBy}
              onChange={(e) => handleFilterChange(setSortBy, e.target.value)}
              className="w-full bg-[#101827] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#02A8E0] text-white"
            >
              {SORT_OPTIONS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Movies Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-end justify-between mb-7">
          <div>
            <p className="text-[#02A8E0] text-xs font-bold tracking-[0.2em] mb-2">
              YOUR NEXT FAVORITE
            </p>
            <h2 className="text-2xl md:text-3xl font-bold">
              {genre
                ? `${GENRES.find((item) => String(item.id) === String(genre))?.name} Movies`
                : "All Movies"}
            </h2>
          </div>

          {!loading && !error && (
            <span className="text-sm text-gray-500">
              Page {page} of {totalPages}
            </span>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {Array.from({ length: 10 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-[2/3] bg-white/10 rounded-xl" />
                <div className="h-4 bg-white/10 rounded mt-3 w-3/4" />
                <div className="h-3 bg-white/10 rounded mt-2 w-1/2" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-400 mb-4">{error}</p>
            <button
              onClick={() => setRetry((current) => current + 1)}
              className="px-5 py-2 rounded-lg bg-[#02A8E0] font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : movies.length === 0 ? (
          <div className="text-center py-20 border border-white/10 rounded-2xl">
            <HiFilm className="mx-auto text-gray-600 mb-4" size={50} />
            <h3 className="text-xl font-bold mb-2">No movies found</h3>
            <p className="text-gray-400">Try changing your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {movies.map((movie) => (
              <div key={movie.id} className="group min-w-0">
                <Link to={`/movie/${movie.id}`}>
                  <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-white/5 border border-white/10 group-hover:border-[#02A8E0] transition-all">
                    {movie.poster_path ? (
                      <img
                        src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                        alt={getTitle(movie)}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <HiFilm size={45} className="text-gray-600" />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent opacity-90" />

                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <h3 className="font-bold text-sm line-clamp-2 group-hover:text-[#35C6F4] transition">
                        {getTitle(movie)}
                      </h3>

                      <div className="flex justify-between items-center gap-2 mt-2 text-xs text-gray-400">
                        <span>{getYear(movie)}</span>
                        {movie.vote_average > 0 && (
                          <span className="text-[#35C6F4]">
                            ★ {movie.vote_average.toFixed(1)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>

                <div className="mt-2">
                  <WatchlistButton movie={movie} mediaType="movie" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <div className="flex items-center justify-center gap-5 mt-12">
            <button
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page === 1}
              className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#02A8E0] disabled:opacity-30 disabled:cursor-not-allowed transition"
              aria-label="Previous page"
            >
              <HiChevronLeft size={22} />
            </button>

            <span className="text-sm text-gray-400">
              Page <span className="text-white font-bold">{page}</span> of{" "}
              {totalPages}
            </span>

            <button
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              disabled={page >= totalPages}
              className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#02A8E0] disabled:opacity-30 disabled:cursor-not-allowed transition"
              aria-label="Next page"
            >
              <HiChevronRight size={22} />
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Movies;
