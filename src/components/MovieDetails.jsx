import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

import "swiper/css";

import WatchlistButton from "./WatchlistButton";
import GlobalApi from "../services/GlobalApi";
import Header from "./Header";
import MovieRow from "./MovieRow";

import { useAuth } from "../context/AuthContext";
import { addRecentlyViewed } from "../services/watchlistStorage";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";
const PROFILE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function MovieDetails() {
  const { id, mediaType } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [similarMovies, setSimilarMovies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  const [castSwiper, setCastSwiper] = useState(null);

  // Fetch Movie Details
  useEffect(() => {
    let isMounted = true;

    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(false);

        setMovie(null);
        setCast([]);
        setTrailer(null);
        setRecommendations([]);
        setSimilarMovies([]);

        if (!["movie", "tv"].includes(mediaType)) {
          throw new Error("Invalid media type");
        }

        const results = await Promise.allSettled([
          GlobalApi.getMovieDetails(id, mediaType),
          GlobalApi.getMovieCredits(id, mediaType),
          GlobalApi.getMovieVideos(id, mediaType),
          GlobalApi.getMovieRecommendations(id, mediaType),
          GlobalApi.getSimilarMovies(id, mediaType),
        ]);

        const [details, credits, videos, recommended, similar] = results;

        if (details.status === "rejected") {
          throw details.reason;
        }

        if (!isMounted) return;

        const movieData = details.value.data;

        setMovie(movieData);

        setCast(
          credits.status === "fulfilled"
            ? credits.value.data.cast?.slice(0, 10) || []
            : [],
        );

        // Trailer
        if (videos.status === "fulfilled") {
          const videosList = videos.value.data.results || [];

          const selectedTrailer =
            videosList.find(
              (video) =>
                video.site === "YouTube" &&
                video.type === "Trailer" &&
                video.official,
            ) ||
            videosList.find(
              (video) => video.site === "YouTube" && video.type === "Trailer",
            ) ||
            null;

          setTrailer(selectedTrailer);
        } else {
          setTrailer(null);
        }

        // Recommendations
        setRecommendations(
          recommended.status === "fulfilled"
            ? (recommended.value.data.results || []).map((item) => ({
                ...item,
                media_type: mediaType,
              }))
            : [],
        );

        // Similar Movies
        setSimilarMovies(
          similar.status === "fulfilled"
            ? (similar.value.data.results || []).map((item) => ({
                ...item,
                media_type: mediaType,
              }))
            : [],
        );
      } catch (err) {
        console.error("Movie Details Error:", err);

        if (isMounted) {
          setError(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMovieDetails();

    return () => {
      isMounted = false;
    };
  }, [id, mediaType]);

  // Save Movie to Firestore Recently Viewed
  useEffect(() => {
    if (!user?.uid || !movie?.id) return;

    const saveRecentlyViewed = async () => {
      try {
        await addRecentlyViewed(user.uid, movie, mediaType);
      } catch (err) {
        console.error("Recently Viewed Error:", err);
      }
    };

    saveRecentlyViewed();
  }, [user?.uid, movie, mediaType]);

  const title = movie?.title || movie?.name || "Unknown";

  const backdrop = movie?.backdrop_path || movie?.poster_path;

  const releaseDate = movie?.release_date || movie?.first_air_date;

  const runtime = movie?.runtime || movie?.episode_run_time?.[0];

  const rating = movie?.vote_average ? movie.vote_average.toFixed(1) : "N/A";

  const formattedRuntime = runtime
    ? `${Math.floor(runtime / 60)}h ${runtime % 60}m`
    : null;

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#070B16] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#02A8E0] border-t-transparent rounded-full animate-spin" />

          <p className="text-gray-400 text-sm tracking-widest animate-pulse">
            PREPARING YOUR EXPERIENCE
          </p>
        </div>
      </div>
    );
  }

  // Error
  if (error || !movie) {
    return (
      <div className="min-h-screen bg-[#070B16] text-white flex flex-col items-center justify-center gap-5">
        <h2 className="text-3xl font-bold">Movie Not Found</h2>

        <p className="text-gray-400">
          We couldn't load this movie. Please try again.
        </p>

        <button
          onClick={() => navigate(-1)}
          className="bg-[#02A8E0] px-6 py-3 rounded-xl font-semibold hover:bg-[#35C6F4] transition"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#070B16] text-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-end">
        {backdrop && (
          <img
            src={`${IMAGE_BASE_URL}${backdrop}`}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B16] via-[#070B16]/75 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/20 to-[#070B16]/30" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(2,168,224,0.15),transparent_55%)]" />

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-16">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-300 hover:text-[#02A8E0] transition mb-10"
          >
            <span className="text-xl">←</span>
            Back
          </button>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="px-3 py-1 rounded-full bg-[#02A8E0]/15 border border-[#02A8E0]/30 text-[#35C6F4] text-xs font-bold tracking-widest">
                {mediaType === "tv" ? "TV SERIES" : "MOVIE"}
              </span>

              <span className="text-gray-400 text-xs tracking-[0.25em]">
                CINEMATIC EXPERIENCE
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-6 animate-[fadeIn_0.8s_ease-out]">
              {title}
            </h1>

            {/* Movie Information */}
            <div className="flex flex-wrap items-center gap-3 md:gap-5 mb-6 text-sm text-gray-300">
              {releaseDate && <span>{releaseDate.slice(0, 4)}</span>}

              {formattedRuntime && (
                <>
                  <span className="text-gray-600">•</span>
                  <span>{formattedRuntime}</span>
                </>
              )}

              {movie.number_of_seasons && (
                <>
                  <span className="text-gray-600">•</span>
                  <span>{movie.number_of_seasons} Seasons</span>
                </>
              )}

              <span className="text-gray-600">•</span>

              <span className="flex items-center gap-1 text-[#35C6F4] font-bold">
                ★ {rating}
                <span className="text-gray-500 font-normal">/ 10</span>
              </span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-7">
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-xs text-gray-200"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Overview */}
            <p className="max-w-2xl text-gray-300 leading-8 text-sm md:text-base mb-8">
              {movie.overview || "No description available."}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setShowTrailer(true)}
                disabled={!trailer}
                className="flex items-center gap-3 px-7 py-3.5 rounded-xl bg-[#02A8E0] hover:bg-[#35C6F4] text-white font-bold transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(2,168,224,0.25)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <span className="text-xl">▶</span>
                {trailer ? "Watch Trailer" : "Trailer Unavailable"}
              </button>

              <WatchlistButton movie={movie} mediaType={mediaType} />

              <div className="flex items-center gap-3 px-5 py-3.5 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xl">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#35C6F4] font-bold text-sm"
                  style={{
                    background: `conic-gradient(#02A8E0 ${
                      Number(movie.vote_average || 0) * 10
                    }%, #ffffff20 0)`,
                  }}
                >
                  <span className="w-7 h-7 bg-[#111827] rounded-full flex items-center justify-center">
                    {rating}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-gray-400">TMDB Rating</p>
                  <p className="text-sm font-bold">Audience Score</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Movie Information */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-8">
            <p className="text-[#02A8E0] text-xs font-bold tracking-[0.25em] mb-4">
              THE STORY
            </p>

            <h2 className="text-2xl font-bold mb-4">About {title}</h2>

            <p className="text-gray-400 leading-8 text-sm md:text-base">
              {movie.overview || "No description available."}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-8">
            <p className="text-[#02A8E0] text-xs font-bold tracking-[0.25em] mb-5">
              DETAILS
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-gray-500 text-xs mb-1">Release Date</p>
                <p className="font-semibold">{releaseDate || "Unknown"}</p>
              </div>

              <div>
                <p className="text-gray-500 text-xs mb-1">Original Language</p>
                <p className="font-semibold uppercase">
                  {movie.original_language || "Unknown"}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-xs mb-1">Status</p>
                <p className="font-semibold">{movie.status || "Unknown"}</p>
              </div>

              {movie.budget > 0 && (
                <div>
                  <p className="text-gray-500 text-xs mb-1">Budget</p>
                  <p className="font-semibold">
                    ${movie.budget.toLocaleString()}
                  </p>
                </div>
              )}

              {movie.revenue > 0 && (
                <div>
                  <p className="text-gray-500 text-xs mb-1">Revenue</p>
                  <p className="font-semibold">
                    ${movie.revenue.toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Cast Section - Swiper */}
      {cast.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-8">
          <div className="flex items-end justify-between mb-7">
            <div>
              <p className="text-[#02A8E0] text-xs font-bold tracking-[0.25em] mb-2">
                THE PEOPLE BEHIND IT
              </p>

              <h2 className="text-2xl md:text-3xl font-bold">Meet The Cast</h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-gray-500 text-xs hidden sm:block">
                {cast.length} Cast Members
              </span>

              <button
                onClick={() => castSwiper?.slidePrev()}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#02A8E0] transition"
                aria-label="Previous cast members"
              >
                <HiChevronLeft size={22} />
              </button>

              <button
                onClick={() => castSwiper?.slideNext()}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#02A8E0] transition"
                aria-label="Next cast members"
              >
                <HiChevronRight size={22} />
              </button>
            </div>
          </div>

          <Swiper
            spaceBetween={16}
            slidesPerView={2}
            onSwiper={setCastSwiper}
            breakpoints={{
              480: {
                slidesPerView: 3,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 4,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 6,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 7,
                spaceBetween: 20,
              },
            }}
            className="!py-3"
          >
            {cast.map((person) => (
              <SwiperSlide key={person.id}>
                <div className="group text-center">
                  <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 mb-3 transition-all duration-300 group-hover:border-[#02A8E0] group-hover:-translate-y-2">
                    <img
                      src={
                        person.profile_path
                          ? `${PROFILE_BASE_URL}${person.profile_path}`
                          : "/placeholder.png"
                      }
                      alt={person.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <h3 className="text-sm font-semibold truncate">
                    {person.name}
                  </h3>

                  <p className="text-xs text-gray-500 truncate mt-1">
                    {person.character || "Cast"}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <MovieRow
          title="Recommended For You"
          movies={recommendations}
          loading={false}
        />
      )}

      {/* Similar Movies */}
      {similarMovies.length > 0 && (
        <MovieRow
          title="You May Also Like"
          movies={similarMovies}
          loading={false}
        />
      )}

      {/* Trailer Modal */}
      {showTrailer && trailer && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-[#02A8E0] text-white text-xl transition"
              aria-label="Close trailer"
            >
              ✕
            </button>

            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(2,168,224,0.15)]">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`}
                title={`${title} Trailer`}
                className="absolute inset-0 w-full h-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>

            <p className="text-center text-gray-400 text-sm mt-4">
              Now Playing: {title} - Official Trailer
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

export default MovieDetails;
