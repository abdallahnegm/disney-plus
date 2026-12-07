import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiClock, HiXMark } from "react-icons/hi2";

import "swiper/css";

import { useAuth } from "../context/AuthContext";

import {
  subscribeRecentlyViewed,
  clearRecentlyViewed,
} from "../services/watchlistStorage";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function RecentlyViewed() {
  const { user, loading: authLoading } = useAuth();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);
  const [error, setError] = useState("");

  // Subscribe to Firestore Recently Viewed
  useEffect(() => {
    if (authLoading) return;

    if (!user?.uid) {
      setMovies([]);
      setLoading(false);
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    const unsubscribe = subscribeRecentlyViewed(
      user.uid,
      (updatedMovies) => {
        setMovies(Array.isArray(updatedMovies) ? updatedMovies : []);
        setLoading(false);
        setError("");
      },
      (err) => {
        console.error("Recently Viewed Error:", err);
        setMovies([]);
        setLoading(false);
        setError("Could not load your recently viewed movies.");
      },
    );

    return () => unsubscribe();
  }, [user?.uid, authLoading]);

  // Clear History
  const handleClearHistory = async () => {
    if (!user?.uid || clearing) return;

    try {
      setClearing(true);
      setError("");

      await clearRecentlyViewed(user.uid);

      setMovies([]);
    } catch (err) {
      console.error("Clear Recently Viewed Error:", err);
      setError("Could not clear your viewing history. Please try again.");
    } finally {
      setClearing(false);
    }
  };

  // Avoid showing the section while authentication is loading
  if (authLoading || loading) return null;

  // Show nothing for guests or empty history
  if (!user || (!movies.length && !error)) return null;

  return (
    <section className="bg-[#070B16] text-white py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[#02A8E0] text-xs font-bold tracking-[0.25em] mb-2">
              PICK UP WHERE YOU LEFT OFF
            </p>

            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
              <HiClock className="text-[#02A8E0]" />
              Recently Viewed
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Your recently explored movies and shows
            </p>
          </div>

          {movies.length > 0 && (
            <button
              onClick={handleClearHistory}
              disabled={clearing}
              className="text-xs sm:text-sm text-gray-400 hover:text-red-400 transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <HiXMark size={17} />
              {clearing ? "Clearing..." : "Clear History"}
            </button>
          )}
        </div>

        {error && <p className="text-red-400 text-sm mb-5">{error}</p>}

        {movies.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {movies.map((movie) => {
              const mediaType = movie.media_type === "tv" ? "tv" : "movie";

              const image = movie.backdrop_path || movie.poster_path;

              return (
                <Link
                  key={`${mediaType}-${movie.id}`}
                  to={`/${mediaType}/${movie.id}`}
                  className="group relative block overflow-hidden rounded-xl border border-white/10 hover:border-[#02A8E0] transition-all duration-300"
                >
                  <div className="aspect-video overflow-hidden bg-white/5">
                    <img
                      src={
                        image ? `${IMAGE_BASE_URL}${image}` : "/placeholder.png"
                      }
                      alt={movie.title || "Movie"}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/placeholder.png";
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent opacity-90" />

                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="font-bold text-sm truncate group-hover:text-[#35C6F4] transition">
                      {movie.title || "Unknown"}
                    </h3>

                    <div className="flex items-center justify-between gap-2 mt-2 text-xs text-gray-400">
                      <span>{mediaType === "tv" ? "TV Series" : "Movie"}</span>

                      {movie.vote_average > 0 && (
                        <span className="text-[#35C6F4]">
                          ★ {Number(movie.vote_average).toFixed(1)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default RecentlyViewed;
