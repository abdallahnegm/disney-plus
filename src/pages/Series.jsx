import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  HiTv,
  HiStar,
  HiChevronLeft,
  HiChevronRight,
  HiPlay,
  HiAdjustmentsHorizontal,
} from "react-icons/hi2";

import GlobalApi from "../services/GlobalApi";
import WatchlistButton from "../components/WatchlistButton";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";

const genres = [
  { id: "", name: "All Genres" },
  { id: 10759, name: "Action & Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 10762, name: "Kids" },
  { id: 9648, name: "Mystery" },
  { id: 10763, name: "News" },
  { id: 10764, name: "Reality" },
  { id: 10765, name: "Sci-Fi & Fantasy" },
  { id: 10766, name: "Soap" },
  { id: 10767, name: "Talk" },
  { id: 10768, name: "War & Politics" },
  { id: 37, name: "Western" },
];

const sortOptions = [
  { value: "popularity.desc", label: "Most Popular" },
  { value: "vote_average.desc", label: "Highest Rated" },
  { value: "first_air_date.desc", label: "Newest First" },
  { value: "first_air_date.asc", label: "Oldest First" },
];

const currentYear = new Date().getFullYear();

const years = Array.from(
  { length: currentYear - 1999 },
  (_, index) => currentYear - index,
);

function Series() {
  const [series, setSeries] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [sortBy, setSortBy] = useState("popularity.desc");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let isActive = true;

    const fetchSeries = async () => {
      setLoading(true);
      setError(false);

      try {
        const response = await GlobalApi.discoverSeries({
          page,
          genre,
          year,
          sortBy,
        });

        if (!isActive) return;

        setSeries(response.data.results || []);
        setTotalPages(Math.min(response.data.total_pages || 1, 500));
      } catch (err) {
        console.error("Series Error:", err);

        if (isActive) {
          setError(true);
          setSeries([]);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchSeries();

    return () => {
      isActive = false;
    };
  }, [page, genre, year, sortBy, retry]);

  const updateFilter = (setter, value) => {
    setter(value);
    setPage(1);
  };

  const featuredSeries = series.find((item) => item.backdrop_path);

  const displayedSeries = series.filter(
    (item) => item.id !== featuredSeries?.id,
  );

  return (
    <main className="min-h-screen bg-[#070B16] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Page Heading */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-[#02A8E0] mb-3">
            <HiTv className="text-2xl" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase">
              Explore Collections
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            TV <span className="text-[#02A8E0]">Series</span>
          </h1>

          <p className="text-gray-400 max-w-2xl">
            Discover popular TV shows, explore different genres, and find your
            next favorite series.
          </p>
        </div>

        {/* Featured Series */}
        {!loading && featuredSeries && (
          <section className="relative min-h-[360px] md:min-h-[440px] rounded-2xl overflow-hidden mb-12 group">
            <img
              src={`${IMAGE_BASE_URL}original${featuredSeries.backdrop_path}`}
              alt={featuredSeries.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#070B16] via-[#070B16]/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent" />

            <div className="relative z-10 flex flex-col justify-end min-h-[360px] md:min-h-[440px] p-6 md:p-10 max-w-2xl">
              <span className="text-[#02A8E0] text-xs font-bold tracking-[0.25em] uppercase mb-4">
                Featured Series
              </span>

              <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
                {featuredSeries.name}
              </h2>

              <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
                {featuredSeries.first_air_date && (
                  <span>{featuredSeries.first_air_date.slice(0, 4)}</span>
                )}

                <span className="flex items-center gap-1 text-yellow-400">
                  <HiStar />
                  {featuredSeries.vote_average?.toFixed(1) || "N/A"}
                </span>
              </div>

              <p className="text-gray-300 text-sm md:text-base line-clamp-3 mb-6">
                {featuredSeries.overview || "Discover this amazing series."}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/tv/${featuredSeries.id}`}
                  className="inline-flex items-center gap-2 bg-[#02A8E0] hover:bg-[#35C6F4] text-[#070B16] font-bold px-6 py-3 rounded-lg transition-colors"
                >
                  <HiPlay className="text-xl" />
                  Explore Series
                </Link>

                <WatchlistButton movie={featuredSeries} mediaType="tv" />
              </div>
            </div>
          </section>
        )}

        {/* Filters */}
        <section className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 md:p-6 mb-10">
          <div className="flex items-center gap-2 mb-5">
            <HiAdjustmentsHorizontal className="text-[#02A8E0] text-xl" />
            <h2 className="font-bold text-lg">Filter Series</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Genre */}
            <div>
              <label className="block text-xs text-gray-400 mb-2">Genre</label>

              <select
                value={genre}
                onChange={(e) => updateFilter(setGenre, e.target.value)}
                className="w-full bg-[#111827] border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#02A8E0]"
              >
                {genres.map((item) => (
                  <option key={item.id || "all"} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Year */}
            <div>
              <label className="block text-xs text-gray-400 mb-2">
                Release Year
              </label>

              <select
                value={year}
                onChange={(e) => updateFilter(setYear, e.target.value)}
                className="w-full bg-[#111827] border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#02A8E0]"
              >
                <option value="">All Years</option>

                {years.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Sorting */}
            <div>
              <label className="block text-xs text-gray-400 mb-2">
                Sort By
              </label>

              <select
                value={sortBy}
                onChange={(e) => updateFilter(setSortBy, e.target.value)}
                className="w-full bg-[#111827] border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#02A8E0]"
              >
                {sortOptions.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Results Heading */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold">Explore Series</h2>
            <p className="text-gray-500 text-sm mt-1">
              Find something worth watching
            </p>
          </div>

          <span className="text-xs text-gray-400 bg-white/5 border border-white/10 rounded-full px-4 py-2">
            Page {page} / {totalPages}
          </span>
        </div>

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
          <div className="text-center py-20 bg-white/[0.03] rounded-2xl border border-white/10">
            <p className="text-red-400 mb-4">
              Something went wrong while loading series.
            </p>

            <button
              onClick={() => setRetry((current) => current + 1)}
              className="bg-[#02A8E0] hover:bg-[#35C6F4] text-[#070B16] font-bold px-6 py-3 rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && series.length === 0 && (
          <div className="text-center py-20">
            <HiTv className="text-5xl text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No Series Found</h3>
            <p className="text-gray-500">
              Try changing the filters to see more results.
            </p>
          </div>
        )}

        {/* Series Grid */}
        {!loading && !error && displayedSeries.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {displayedSeries.map((item) => (
              <article key={item.id} className="group min-w-0">
                <Link
                  to={`/tv/${item.id}`}
                  className="block relative aspect-[2/3] overflow-hidden rounded-xl bg-white/5 border border-white/10"
                >
                  <img
                    src={
                      item.poster_path
                        ? `${IMAGE_BASE_URL}w500${item.poster_path}`
                        : "/placeholder.png"
                    }
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent opacity-80" />

                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold mb-2">
                      <HiStar />
                      {item.vote_average?.toFixed(1) || "N/A"}
                    </div>

                    <h3 className="font-bold text-sm md:text-base line-clamp-2">
                      {item.name}
                    </h3>

                    <p className="text-gray-300 text-xs mt-1">
                      {item.first_air_date?.slice(0, 4) || "Unknown Year"}
                    </p>
                  </div>
                </Link>

                <div className="mt-3">
                  <WatchlistButton movie={item} mediaType="tv" />
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && series.length > 0 && (
          <div className="flex items-center justify-center gap-5 mt-12">
            <button
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page === 1}
              className="w-11 h-11 flex items-center justify-center rounded-full border border-white/10 hover:bg-[#02A8E0] hover:text-[#070B16] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              aria-label="Previous page"
            >
              <HiChevronLeft className="text-xl" />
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
              className="w-11 h-11 flex items-center justify-center rounded-full border border-white/10 hover:bg-[#02A8E0] hover:text-[#070B16] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              aria-label="Next page"
            >
              <HiChevronRight className="text-xl" />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Series;
