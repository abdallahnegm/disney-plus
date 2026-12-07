import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  HiMagnifyingGlass,
  HiXMark,
  HiFilm,
  HiTv,
  HiSparkles,
} from "react-icons/hi2";

import GlobalApi from "../services/GlobalApi";
import WatchlistButton from "../components/WatchlistButton";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [filter, setFilter] = useState("all");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmedQuery = query.trim();

      if (trimmedQuery) {
        setSearchParams({ q: trimmedQuery }, { replace: true });
      } else {
        setSearchParams({}, { replace: true });
      }

      if (!trimmedQuery) {
        setResults([]);
        setLoading(false);
        setError("");
        return;
      }

      let isMounted = true;

      const fetchResults = async () => {
        setLoading(true);
        setError("");

        try {
          const response = await GlobalApi.searchMovies(trimmedQuery);
          if (!isMounted) return;

          const filteredResults = (response.data.results || []).filter(
            (item) => item.media_type === "movie" || item.media_type === "tv",
          );

          setResults(filteredResults);
        } catch (err) {
          if (!isMounted) return;

          console.error("Search Error:", err);
          setError("Something went wrong. Please try again.");
          setResults([]);
        } finally {
          if (isMounted) setLoading(false);
        }
      };

      fetchResults();

      return () => {
        isMounted = false;
      };
    }, 500);

    return () => clearTimeout(timer);
  }, [query, setSearchParams]);

  const filteredResults = results.filter((item) => {
    if (filter === "all") return true;
    return item.media_type === filter;
  });

  const getTitle = (item) =>
    item.title || item.name || item.original_title || item.original_name;

  const getMediaType = (item) => (item.media_type === "tv" ? "tv" : "movie");

  const getReleaseYear = (item) => {
    const date = item.release_date || item.first_air_date;
    return date ? date.slice(0, 4) : "Unknown year";
  };

  const filters = [
    { id: "all", label: "All", icon: HiSparkles },
    { id: "movie", label: "Movies", icon: HiFilm },
    { id: "tv", label: "TV Shows", icon: HiTv },
  ];

  return (
    <main className="min-h-screen bg-[#070B16] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="mb-10">
          <p className="text-[#02A8E0] text-xs font-bold tracking-[0.25em] mb-3">
            DISCOVER SOMETHING NEW
          </p>

          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
            Search <span className="text-[#02A8E0]">CineVerse</span>
          </h1>

          <p className="text-gray-400">
            Find your next favorite movie or TV show.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative mb-8">
          <HiMagnifyingGlass
            className="absolute left-5 top-1/2 -translate-y-1/2 text-[#02A8E0]"
            size={23}
          />

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies and TV shows..."
            className="w-full bg-white/[0.05] border border-white/10 focus:border-[#02A8E0] rounded-2xl py-5 pl-14 pr-14 outline-none transition text-white placeholder:text-gray-500"
          />

          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
              aria-label="Clear search"
            >
              <HiXMark size={22} />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {filters.map((item) => {
            const Icon = item.icon;
            const active = filter === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-semibold transition ${
                  active
                    ? "bg-[#02A8E0] border-[#02A8E0] text-white"
                    : "bg-white/5 border-white/10 text-gray-400 hover:border-[#02A8E0] hover:text-white"
                }`}
              >
                <Icon size={17} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Results Heading */}
        {query.trim() && !loading && !error && (
          <div className="mb-5 text-gray-400 text-sm">
            {filteredResults.length} results for{" "}
            <span className="text-white font-semibold">"{query}"</span>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {Array.from({ length: 10 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-[2/3] rounded-xl bg-white/10" />
                <div className="h-4 bg-white/10 rounded mt-3 w-3/4" />
                <div className="h-3 bg-white/10 rounded mt-2 w-1/2" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-20">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Results */}
        {!loading && !error && filteredResults.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {filteredResults.map((item) => {
              const mediaType = getMediaType(item);
              const title = getTitle(item);

              return (
                <div
                  key={`${mediaType}-${item.id}`}
                  className="group relative min-w-0"
                >
                  <Link to={`/${mediaType}/${item.id}`}>
                    <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-white/5 border border-white/10 group-hover:border-[#02A8E0] transition-all duration-300">
                      {item.poster_path ? (
                        <img
                          src={`${IMAGE_BASE_URL}${item.poster_path}`}
                          alt={title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          <HiFilm size={45} />
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent opacity-90" />

                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur text-xs text-[#35C6F4]">
                        {mediaType === "tv" ? "TV SHOW" : "MOVIE"}
                      </span>

                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <h3 className="font-bold text-sm line-clamp-2 group-hover:text-[#35C6F4] transition">
                          {title}
                        </h3>

                        <div className="flex items-center justify-between gap-2 mt-2 text-xs text-gray-400">
                          <span>{getReleaseYear(item)}</span>

                          {item.vote_average > 0 && (
                            <span className="text-[#35C6F4]">
                              ★ {item.vote_average.toFixed(1)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>

                  <div className="mt-2">
                    <WatchlistButton movie={item} mediaType={mediaType} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty Results */}
        {!loading && !error && query.trim() && filteredResults.length === 0 && (
          <div className="text-center py-20">
            <HiMagnifyingGlass
              size={55}
              className="mx-auto text-gray-600 mb-5"
            />

            <h2 className="text-xl font-bold mb-2">No results found</h2>

            <p className="text-gray-400">
              Try another title or change the selected filter.
            </p>
          </div>
        )}

        {/* Initial State */}
        {!query.trim() && (
          <div className="text-center py-20 border border-white/10 rounded-2xl bg-white/[0.02]">
            <HiMagnifyingGlass
              size={55}
              className="mx-auto text-[#02A8E0] mb-5"
            />

            <h2 className="text-xl font-bold mb-2">
              What are you looking for?
            </h2>

            <p className="text-gray-400">
              Start typing to discover movies and TV shows.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default Search;
