import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import WatchlistButton from "./WatchlistButton";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import { HiChevronLeft, HiChevronRight, HiPlay, HiStar } from "react-icons/hi2";

import "swiper/css";
import "swiper/css/effect-fade";

import GlobalApi from "../services/GlobalApi";

const IMG_URL = "https://image.tmdb.org/t/p/original";

function Slider() {
  const [movies, setMovies] = useState([]);
  const [swiper, setSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    GlobalApi.getTreandingVideos()
      .then((res) => {
        if (isMounted) {
          setMovies((res.data.results || []).slice(0, 8));
        }
      })
      .catch((err) => {
        console.error("Slider API Error:", err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="w-full h-[600px] md:h-[680px] bg-[#070B16] animate-pulse">
        <div className="max-w-7xl mx-auto h-full flex flex-col justify-end px-6 md:px-12 pb-24 gap-5">
          <div className="w-32 h-5 bg-white/10 rounded-full" />
          <div className="w-2/3 max-w-xl h-14 bg-white/10 rounded-xl" />
          <div className="w-full max-w-lg h-16 bg-white/10 rounded-xl" />
          <div className="w-40 h-12 bg-white/10 rounded-xl" />
        </div>
      </section>
    );
  }

  if (!movies.length) return null;

  return (
    <section className="relative w-full bg-[#070B16] overflow-hidden">
      <div className="relative group">
        <Swiper
          modules={[Autoplay, EffectFade]}
          slidesPerView={1}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop={movies.length > 1}
          autoplay={{
            delay: 5500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={900}
          onSwiper={setSwiper}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
          }}
          className="w-full"
        >
          {movies.map((movie) => {
            const title = movie.title || movie.name || "Untitled";
            const mediaType = movie.media_type === "tv" ? "tv" : "movie";
            const releaseDate = movie.release_date || movie.first_air_date;
            const rating = movie.vote_average
              ? movie.vote_average.toFixed(1)
              : "N/A";
            const image = movie.backdrop_path || movie.poster_path;

            return (
              <SwiperSlide key={movie.id}>
                <div className="relative h-[620px] md:h-[680px] lg:h-[740px] bg-[#070B16]">
                  {image && (
                    <img
                      src={`${IMG_URL}${image}`}
                      alt={title}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                  )}

                  {/* Cinematic overlays */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#070B16] via-[#070B16]/70 to-transparent" />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/20 to-[#070B16]/35" />

                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(2,168,224,0.12),transparent_55%)]" />

                  {/* Content */}
                  <div className="relative z-10 max-w-7xl mx-auto h-full flex items-end px-6 md:px-12 lg:px-16 pb-24 md:pb-28">
                    <div className="w-full max-w-3xl">
                      <div className="flex items-center gap-3 mb-5">
                        <span className="px-3 py-1.5 rounded-full bg-[#02A8E0]/15 border border-[#02A8E0]/30 text-[#35C6F4] text-[10px] md:text-xs font-bold tracking-[0.2em]">
                          TRENDING NOW
                        </span>

                        <span className="text-gray-300/80 text-xs tracking-widest uppercase">
                          {mediaType === "tv" ? "TV SERIES" : "MOVIE"}
                        </span>
                      </div>

                      <h2 className="max-w-3xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-2xl mb-5">
                        {title}
                      </h2>

                      <div className="flex flex-wrap items-center gap-4 mb-5 text-sm">
                        {releaseDate && (
                          <span className="text-gray-300">
                            {releaseDate.slice(0, 4)}
                          </span>
                        )}

                        <span className="flex items-center gap-1.5 text-yellow-400 font-semibold">
                          <HiStar size={17} />
                          {rating}
                          <span className="text-gray-400 font-normal">
                            / 10
                          </span>
                        </span>

                        <span className="px-2.5 py-1 rounded-md border border-white/20 text-gray-300 text-xs uppercase">
                          HD
                        </span>
                      </div>

                      <p className="max-w-2xl text-gray-300/90 text-sm md:text-base leading-7 line-clamp-3 mb-8">
                        {movie.overview ||
                          "Discover this trending title and explore more details."}
                      </p>

                      <div className="flex flex-wrap items-center gap-4">
                        <Link
                          to={`/${mediaType}/${movie.id}`}
                          className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-[#02A8E0] text-white font-bold text-sm hover:bg-[#35C6F4] hover:scale-105 transition-all duration-300 shadow-[0_8px_30px_rgba(2,168,224,0.25)]"
                        >
                          <HiPlay size={21} />
                          Explore Details
                        </Link>
                        <WatchlistButton
                          movie={movie}
                          mediaType={
                            movie.media_type === "tv" || movie.first_air_date
                              ? "tv"
                              : "movie"
                          }
                        />

                        <span className="text-gray-400 text-xs md:text-sm">
                          Discover your next favorite
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Navigation */}
        {movies.length > 1 && (
          <>
            <button
              onClick={() => swiper?.slidePrev()}
              aria-label="Previous slide"
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 border border-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-[#02A8E0] hover:border-[#02A8E0] transition-all duration-300"
            >
              <HiChevronLeft size={25} />
            </button>

            <button
              onClick={() => swiper?.slideNext()}
              aria-label="Next slide"
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 border border-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-[#02A8E0] hover:border-[#02A8E0] transition-all duration-300"
            >
              <HiChevronRight size={25} />
            </button>
          </>
        )}

        {/* Pagination */}
        {movies.length > 1 && (
          <div className="absolute bottom-8 right-6 md:right-12 z-30 flex items-center gap-2">
            {movies.map((movie, index) => (
              <button
                key={movie.id}
                onClick={() => swiper?.slideToLoop(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  activeIndex === index
                    ? "w-9 bg-[#02A8E0]"
                    : "w-3 bg-white/40 hover:bg-white"
                }`}
              />
            ))}
          </div>
        )}

        {/* Counter */}
        <div className="absolute bottom-8 left-6 md:left-12 z-20 text-white/70 text-xs tracking-widest">
          <span className="text-white font-bold">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <span className="mx-2">/</span>
          {String(movies.length).padStart(2, "0")}
        </div>
      </div>
    </section>
  );
}

export default Slider;
