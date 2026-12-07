import { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { HiPlay, HiStar, HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import WatchlistButton from "./WatchlistButton";
import "swiper/css";
import "swiper/css/effect-fade";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

function MovieSpotlight({ movies = [] }) {
  const [swiper, setSwiper] = useState(null);

  const featuredMovies = movies
    .filter((movie) => movie.backdrop_path)
    .slice(0, 5);

  if (!featuredMovies.length) return null;

  return (
    <section className="relative bg-[#070B16] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[#02A8E0] text-xs font-bold tracking-[0.25em] mb-2">
              EDITOR'S PICK
            </p>
            <h2 className="text-2xl md:text-3xl font-bold">Movie Spotlight</h2>
          </div>

          <div className="hidden sm:flex gap-3">
            <button
              onClick={() => swiper?.slidePrev()}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-[#02A8E0] transition flex items-center justify-center"
              aria-label="Previous movie"
            >
              <HiChevronLeft size={22} />
            </button>

            <button
              onClick={() => swiper?.slideNext()}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-[#02A8E0] transition flex items-center justify-center"
              aria-label="Next movie"
            >
              <HiChevronRight size={22} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
          loop={featuredMovies.length > 1}
          onSwiper={setSwiper}
          className="rounded-3xl overflow-hidden"
        >
          {featuredMovies.map((movie) => {
            const title =
              movie.title ||
              movie.name ||
              movie.original_title ||
              movie.original_name ||
              "Unknown";

            const mediaType =
              movie.media_type === "tv" || movie.first_air_date
                ? "tv"
                : "movie";

            const releaseDate = movie.release_date || movie.first_air_date;

            return (
              <SwiperSlide key={`${mediaType}-${movie.id}`}>
                <div className="relative min-h-[430px] md:min-h-[520px] flex items-end">
                  <img
                    src={`${IMAGE_BASE_URL}${movie.backdrop_path}`}
                    alt={title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-r from-[#070B16] via-[#070B16]/80 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-[#070B16]/20" />

                  <div className="relative z-10 w-full max-w-2xl p-6 md:p-12">
                    <span className="inline-flex px-3 py-1 rounded-full bg-[#02A8E0]/20 border border-[#02A8E0]/40 text-[#35C6F4] text-xs font-bold tracking-widest mb-5">
                      FEATURED {mediaType === "tv" ? "SERIES" : "MOVIE"}
                    </span>

                    <h3 className="text-3xl md:text-5xl font-extrabold leading-tight mb-5">
                      {title}
                    </h3>

                    <div className="flex items-center gap-4 text-sm text-gray-300 mb-5">
                      {releaseDate && <span>{releaseDate.slice(0, 4)}</span>}

                      <span className="flex items-center gap-1 text-[#35C6F4]">
                        <HiStar />
                        {movie.vote_average
                          ? movie.vote_average.toFixed(1)
                          : "N/A"}
                      </span>
                    </div>

                    <p className="text-gray-300 text-sm md:text-base leading-7 line-clamp-3 mb-7">
                      {movie.overview || "Discover more about this title."}
                    </p>

                    <Link
                      to={`/${mediaType}/${movie.id}`}
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[#02A8E0] hover:bg-[#35C6F4] font-bold mr-2 transition-all hover:scale-105"
                    >
                      <HiPlay size={21} />
                      Explore Movie
                    </Link>
                    <WatchlistButton movie={movie} mediaType={mediaType} />
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}

export default MovieSpotlight;
