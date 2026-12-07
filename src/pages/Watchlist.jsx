import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiBookmark, HiTrash } from "react-icons/hi2";

import { useAuth } from "../context/AuthContext";
import {
  subscribeWatchlist,
  toggleWatchlist,
} from "../services/watchlistStorage";
import { showToast } from "../utils/toast";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function Watchlist() {
  const { user } = useAuth();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    if (!user?.uid) {
      setMovies([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(false);

    const unsubscribe = subscribeWatchlist(
      user.uid,
      (updatedMovies) => {
        setMovies(updatedMovies);
        setLoading(false);
        setError(false);
      },
      () => {
        setLoading(false);
        setError(true);
        showToast("Failed to load your watchlist.", "error");
      },
    );

    return () => unsubscribe();
  }, [user?.uid]);

  const handleRemove = async (movie) => {
    if (!user?.uid || removingId !== null) return;

    const key = `${movie.media_type}-${movie.id}`;

    try {
      setRemovingId(key);

      await toggleWatchlist(user.uid, movie, movie.media_type);

      showToast(
        `"${movie.title || movie.name}" removed from your watchlist.`,
        "success",
      );
    } catch (error) {
      console.error("Failed to remove movie:", error);

      showToast("Failed to remove this title. Please try again.", "error");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#070B16] text-white pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-10">
          <p className="text-[#02A8E0] text-xs font-bold tracking-[0.25em] mb-2">
            YOUR PERSONAL COLLECTION
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold flex items-center gap-3">
            <HiBookmark className="text-[#02A8E0]" />
            My Watchlist
          </h1>

          <p className="text-gray-400 mt-3">
            All your saved movies and TV shows in one place.
          </p>
        </div>

        {loading ? (
          <div className="min-h-[350px] flex items-center justify-center">
            <div className="w-10 h-10 border-4 border-[#02A8E0] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          <div className="min-h-[350px] flex flex-col items-center justify-center text-center">
            <h2 className="text-xl font-bold mb-3">Something went wrong</h2>

            <p className="text-gray-400">
              We couldn't load your watchlist. Please try again.
            </p>
          </div>
        ) : movies.length === 0 ? (
          <div className="min-h-[350px] flex flex-col items-center justify-center text-center border border-white/10 rounded-2xl bg-white/[0.02] p-8">
            <HiBookmark className="text-[#02A8E0] text-6xl mb-5" />

            <h2 className="text-xl md:text-2xl font-bold mb-2">
              Your watchlist is empty
            </h2>

            <p className="text-gray-400 mb-6 max-w-md">
              Explore movies and shows, then add your favorites to your list.
            </p>

            <Link
              to="/"
              className="px-6 py-3 rounded-xl bg-[#02A8E0] hover:bg-[#35C6F4] font-bold transition"
            >
              Explore Movies
            </Link>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-400 text-sm">
                {movies.length} {movies.length === 1 ? "title" : "titles"} saved
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
              {movies.map((movie) => {
                const mediaType = movie.media_type === "tv" ? "tv" : "movie";
                const key = `${mediaType}-${movie.id}`;

                return (
                  <div key={key} className="group relative">
                    <Link to={`/${mediaType}/${movie.id}`}>
                      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-white/5 border border-white/10 group-hover:border-[#02A8E0] transition">
                        <img
                          src={
                            movie.poster_path
                              ? `${IMAGE_BASE_URL}${movie.poster_path}`
                              : movie.backdrop_path
                                ? `${IMAGE_BASE_URL}${movie.backdrop_path}`
                                : "/placeholder.png"
                          }
                          alt={movie.title || movie.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent opacity-90" />

                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <h3 className="font-bold text-sm line-clamp-2 group-hover:text-[#35C6F4] transition">
                            {movie.title || movie.name}
                          </h3>

                          <p className="text-xs text-gray-400 mt-2">
                            {mediaType === "tv" ? "TV Series" : "Movie"}
                            {movie.vote_average > 0 &&
                              ` • ★ ${movie.vote_average.toFixed(1)}`}
                          </p>
                        </div>
                      </div>
                    </Link>

                    <button
                      onClick={() => handleRemove(movie)}
                      disabled={removingId === key}
                      aria-label={`Remove ${movie.title || movie.name} from watchlist`}
                      className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 backdrop-blur-sm text-white hover:bg-red-500 transition flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 disabled:opacity-50"
                    >
                      <HiTrash size={17} />
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Watchlist;
