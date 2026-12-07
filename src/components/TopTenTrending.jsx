import { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { HiChevronLeft, HiChevronRight, HiFire } from "react-icons/hi2";

import "swiper/css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function TopTenTrending({ movies = [], loading }) {
  const [swiper, setSwiper] = useState(null);
  const [canGoPrev, setCanGoPrev] = useState(false);
  const [canGoNext, setCanGoNext] = useState(true);

  const updateNavigation = (instance) => {
    if (!instance) return;

    setCanGoPrev(!instance.isBeginning);
    setCanGoNext(!instance.isEnd);
  };

  const handleSwiper = (instance) => {
    setSwiper(instance);
    updateNavigation(instance);
  };

  const topTenMovies = movies.filter((movie) => movie.poster_path).slice(0, 10);

  if (!loading && topTenMovies.length === 0) return null;

  return (
    <section className="relative bg-[#070B16] py-12 md:py-16 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-10 left-0 w-80 h-80 bg-[#02A8E0]/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 relative">
        {/* Heading */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <HiFire className="text-[#02A8E0] text-xl" />

              <span className="text-[#02A8E0] text-[10px] md:text-xs font-bold tracking-[0.3em]">
                WHAT'S HOT RIGHT NOW
              </span>
            </div>

            <h2 className="text-white text-2xl md:text-3xl font-bold">
              Top 10 <span className="text-[#02A8E0]">Trending</span>
            </h2>

            <p className="text-gray-500 text-xs md:text-sm mt-2">
              The most popular movies and shows right now
            </p>
          </div>

          {/* Navigation */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => swiper?.slidePrev()}
              disabled={!canGoPrev}
              className="w-10 h-10 rounded-full border border-white/10 text-white flex items-center justify-center hover:bg-[#02A8E0] hover:border-[#02A8E0] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous movies"
            >
              <HiChevronLeft className="text-xl" />
            </button>

            <button
              onClick={() => swiper?.slideNext()}
              disabled={!canGoNext}
              className="w-10 h-10 rounded-full border border-white/10 text-white flex items-center justify-center hover:bg-[#02A8E0] hover:border-[#02A8E0] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next movies"
            >
              <HiChevronRight className="text-xl" />
            </button>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="flex gap-5 overflow-hidden">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="min-w-[220px] h-[245px] rounded-2xl bg-white/5 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <Swiper
            onSwiper={handleSwiper}
            onSlideChange={updateNavigation}
            slidesPerView="auto"
            spaceBetween={12}
            className="!overflow-visible"
            breakpoints={{
              640: {
                spaceBetween: 18,
              },
              1024: {
                spaceBetween: 22,
              },
            }}
          >
            {topTenMovies.map((movie, index) => {
              const title = movie.title || movie.name;
              const mediaType =
                movie.media_type || (movie.first_air_date ? "tv" : "movie");

              const releaseDate = movie.release_date || movie.first_air_date;

              const year = releaseDate ? releaseDate.slice(0, 4) : "N/A";

              return (
                <SwiperSlide
                  key={`${mediaType}-${movie.id}`}
                  className="!w-[220px] sm:!w-[245px]"
                >
                  <Link
                    to={`/${mediaType}/${movie.id}`}
                    className="group relative block h-[245px] w-full"
                  >
                    {/* Ranking Number */}
                    <span className="absolute left-0 bottom-[-24px] z-0 text-[190px] leading-none font-black italic text-transparent select-none [-webkit-text-stroke:2px_rgba(255,255,255,0.17)] transition-all duration-500 group-hover:[-webkit-text-stroke:2px_rgba(2,168,224,0.8)]">
                      {index + 1}
                    </span>

                    {/* Poster */}
                    <div className="absolute right-2 top-2 bottom-2 w-[145px] rounded-xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:border-[#02A8E0]/60 group-hover:shadow-[0_10px_35px_rgba(2,168,224,0.2)]">
                      <img
                        src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                        alt={title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Poster Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-transparent opacity-70" />

                      {/* Hover Details */}
                      <div className="absolute inset-x-0 bottom-0 p-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[#02A8E0] text-[10px] font-bold">
                            ★ {movie.vote_average?.toFixed(1) || "N/A"}
                          </span>

                          <span className="text-gray-300 text-[10px]">
                            {year}
                          </span>
                        </div>

                        <h3 className="text-white text-xs font-bold line-clamp-2">
                          {title}
                        </h3>

                        <span className="inline-block mt-2 text-[9px] text-[#02A8E0] font-bold tracking-widest">
                          VIEW DETAILS →
                        </span>
                      </div>
                    </div>

                    {/* Default Rank Label */}
                    <span className="absolute top-3 left-2 z-10 text-[9px] font-bold tracking-widest text-gray-500 group-hover:text-[#02A8E0] transition-colors">
                      TOP
                    </span>
                  </Link>
                </SwiperSlide>
              );
            })}
          </Swiper>
        )}

        {/* Mobile Hint */}
        <p className="sm:hidden text-center text-gray-600 text-[10px] tracking-widest mt-6">
          SWIPE TO EXPLORE
        </p>
      </div>
    </section>
  );
}

export default TopTenTrending;
