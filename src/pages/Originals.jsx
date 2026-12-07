import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  HiSparkles,
  HiStar,
  HiChevronLeft,
  HiChevronRight,
  HiPlay,
  HiFilm,
} from "react-icons/hi2";

import GlobalApi from "../services/GlobalApi";
import WatchlistButton from "../components/WatchlistButton";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const BACKDROP_BASE_URL = "https://image.tmdb.org/t/p/original";

const STUDIOS = [
  { id: "all", name: "All Studios", companies: [2, 3, 420, 1, 7521] },
  { id: "disney", name: "Disney", companies: [2] },
  { id: "pixar", name: "Pixar", companies: [3] },
  { id: "marvel", name: "Marvel", companies: [420] },
  { id: "starwars", name: "Lucasfilm", companies: [1] },
  { id: "nationalgeographic", name: "National Geographic", companies: [7521] },
];

function Originals() {
  const [selectedStudio, setSelectedStudio] = useState(STUDIOS[0]);
  const [movies, setMovies] = useState([]);
  const [shows, setShows] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchOriginals = async () => {
      setLoading(true);
      setError("");

      try {
        const [moviesResponse, showsResponse] = await Promise.all([
          GlobalApi.getOriginalsMovies(selectedStudio.companies, page),
          GlobalApi.getOriginalsTV(selectedStudio.companies, page),
        ]);

        if (!isMounted) return;

        const movieResults = (moviesResponse.data.results || []).map(
          (item) => ({ ...item, media_type: "movie" }),
        );

        const showResults = (showsResponse.data.results || []).map((item) => ({
          ...item,
          media_type: "tv",
        }));

        setMovies(movieResults);
        setShows(showResults);

        setTotalPages(
          Math.max(
            moviesResponse.data.total_pages || 1,
            showsResponse.data.total_pages || 1,
          ),
        );
      } catch (err) {
        if (!isMounted) return;

        console.error("Originals Error:", err);
        setError("Couldn't load Originals. Please try again.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchOriginals();

    return () => {
      isMounted = false;
    };
  }, [selectedStudio, page, retry]);

  const allResults = [...movies, ...shows].sort(
    (a, b) => (b.popularity || 0) - (a.popularity || 0),
  );

  const featured = allResults.find((item) => item.backdrop_path);
  const remainingResults = allResults.filter(
    (item) =>
      item.id !== featured?.id || item.media_type !== featured?.media_type,
  );

  const getTitle = (item) =>
    item.title || item.name || item.original_title || item.original_name;

  const getYear = (item) => {
    const date = item.release_date || item.first_air_date;
    return date ? date.slice(0, 4) : "Unknown";
  };

  const handleStudioChange = (studio) => {
    setSelectedStudio(studio);
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-[#070B16] text-white pt-28 pb-20">
      {/* Page Heading */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10">
        <div className="flex items-center gap-2 text-[#02A8E0] text-xs font-bold tracking-[0.3em] mb-4">
          <HiSparkles size={17} />
          EXCLUSIVE CONTENT
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          CINEVERSE <span className="text-[#02A8E0]">ORIGINALS</span>
        </h1>

        <p className="text-gray-400 max-w-2xl leading-7">
          Discover movies and series from some of the world's most iconic
          entertainment studios, all in one place.
        </p>
      </section>

      {/* Studio Filters */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10">
        <div className="flex items-center gap-3 overflow-x-auto pb-3 scrollbar-hide">
          {STUDIOS.map((studio) => {
            const active = selectedStudio.id === studio.id;

            return (
              <button
                key={studio.id}
                onClick={() => handleStudioChange(studio)}
                className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 ${
                  active
                    ? "bg-[#02A8E0] border-[#02A8E0] text-white"
                    : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-[#02A8E0]"
                }`}
              >
                {studio.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Original */}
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
              <span className="inline-flex items-center gap-2 text-[#35C6F4] bg-[#02A8E0]/15 border border-[#02A8E0]/30 px-3 py-1.5 rounded-full text-xs font-bold tracking-wider mb-5">
                <HiSparkles />
                FEATURED ORIGINAL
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

                <span>
                  {featured.media_type === "tv" ? "TV Series" : "Movie"}
                </span>
              </div>

              <p className="text-gray-300 text-sm md:text-base leading-7 line-clamp-3 mb-7">
                {featured.overview || "Discover this exclusive title."}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/${featured.media_type}/${featured.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#02A8E0] hover:bg-[#35C6F4] font-bold transition"
                >
                  <HiPlay size={20} />
                  Explore Now
                </Link>

                <WatchlistButton
                  movie={featured}
                  mediaType={featured.media_type}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Results */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-end justify-between mb-7">
          <div>
            <p className="text-[#02A8E0] text-xs font-bold tracking-[0.2em] mb-2">
              EXPLORE THE COLLECTION
            </p>

            <h2 className="text-2xl md:text-3xl font-bold">
              {selectedStudio.name === "All Studios"
                ? "All Originals"
                : `${selectedStudio.name} Originals`}
            </h2>
          </div>

          {!loading && (
            <span className="text-sm text-gray-500">
              {allResults.length} titles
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
            <p className="text-red-400">{error}</p>
            <button
              onClick={() => setRetry((current) => current + 1)}
              className="mt-4 px-5 py-2 rounded-lg bg-[#02A8E0] font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : remainingResults.length === 0 ? (
          <div className="text-center py-20 border border-white/10 rounded-2xl">
            <HiFilm className="mx-auto text-gray-600 mb-4" size={50} />
            <h3 className="text-xl font-bold mb-2">No titles found</h3>
            <p className="text-gray-400">
              There are no results for this studio on this page.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {remainingResults.map((item) => {
              const mediaType = item.media_type;

              return (
                <div key={`${mediaType}-${item.id}`} className="group min-w-0">
                  <Link to={`/${mediaType}/${item.id}`}>
                    <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-white/5 border border-white/10 group-hover:border-[#02A8E0] transition-all">
                      {item.poster_path ? (
                        <img
                          src={`${IMAGE_BASE_URL}${item.poster_path}`}
                          alt={getTitle(item)}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <HiFilm size={45} className="text-gray-600" />
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent opacity-90" />

                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 text-[#35C6F4] text-[10px] font-bold">
                        {mediaType === "tv" ? "TV SHOW" : "MOVIE"}
                      </span>

                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <h3 className="font-bold text-sm line-clamp-2 group-hover:text-[#35C6F4] transition">
                          {getTitle(item)}
                        </h3>

                        <div className="flex justify-between items-center gap-2 mt-2 text-xs text-gray-400">
                          <span>{getYear(item)}</span>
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

export default Originals;
