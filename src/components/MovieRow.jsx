import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { HiChevronLeft, HiChevronRight, HiFilm } from "react-icons/hi2";

import MovieCard from "./MovieCard";
import MovieCardSkeleton from "./MovieCardSkeleton";

import "swiper/css";

const MovieRow = ({ title, movies = [], loading }) => {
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

  return (
    <section className="relative bg-[#070B16] overflow-hidden py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 w-full">
        {/* Heading */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <HiFilm className="text-[#02A8E0] text-xl" />

              <span className="text-[#02A8E0] text-[10px] md:text-xs font-bold tracking-[0.3em]">
                EXPLORE COLLECTION
              </span>
            </div>

            <h2 className="text-white text-2xl md:text-3xl font-bold">
              {title}
            </h2>

            <p className="text-gray-500 text-xs md:text-sm mt-2">
              Discover movies and shows picked for you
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

        {/* Movies Slider */}
        <div className="relative">
          <Swiper
            spaceBetween={12}
            slidesPerView={2}
            breakpoints={{
              640: {
                slidesPerView: 3,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 5,
                spaceBetween: 22,
              },
            }}
            onSwiper={handleSwiper}
            onSlideChange={updateNavigation}
            className="!overflow-visible"
          >
            {loading
              ? Array.from({ length: 5 }).map((_, index) => (
                  <SwiperSlide key={index}>
                    <MovieCardSkeleton />
                  </SwiperSlide>
                ))
              : movies.map((movie) => (
                  <SwiperSlide key={movie.id}>
                    <MovieCard movie={movie} />
                  </SwiperSlide>
                ))}
          </Swiper>
        </div>

        {/* Mobile Hint */}
        {!loading && movies.length > 0 && (
          <p className="sm:hidden text-center text-gray-600 text-[10px] tracking-widest mt-6">
            SWIPE TO EXPLORE
          </p>
        )}
      </div>
    </section>
  );
};

export default MovieRow;
