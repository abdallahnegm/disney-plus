import { useState } from "react";
import { Link } from "react-router-dom";
import { HiStar, HiArrowRight } from "react-icons/hi2";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w780";

function FeaturedMovies({ movies = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const featuredMovies = movies
    .filter((movie) => movie.poster_path)
    .slice(0, 5);

  if (!featuredMovies.length) return null;

  return (
    <section className="relative bg-[#070B16] px-4 md:px-8 lg:px-12 py-12 md:py-16 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-10 left-1/4 w-80 h-64 bg-[#02A8E0]/[0.04] blur-[100px] rounded-full pointer-events-none" />

      {/* Section Heading */}
      <div className="max-w-7xl mx-auto mb-8 relative z-10">
        <p className="text-[#02A8E0] text-[10px] md:text-xs font-bold tracking-[0.3em] mb-2">
          HANDPICKED FOR YOU
        </p>

        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-white text-2xl md:text-3xl font-bold">
              Featured Movies
            </h2>

            <p className="text-gray-500 text-xs md:text-sm mt-2">
              Discover movies worth watching
            </p>
          </div>

          <span className="hidden sm:block text-gray-500 text-xs tracking-widest">
            TOP 05
          </span>
        </div>
      </div>

      {/* Movies Accordion */}
      <div
        className="max-w-7xl mx-auto flex gap-3 md:gap-2 h-[390px] sm:h-[450px] md:h-[480px] overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-hide relative z-10"
        onMouseLeave={() => setActiveIndex(null)}
      >
        {featuredMovies.map((movie, index) => {
          const isActive = activeIndex === index;
          const title = movie.title || movie.name;
          const mediaType = movie.media_type === "tv" ? "tv" : "movie";

          const releaseDate = movie.release_date || movie.first_air_date;

          const year = releaseDate ? releaseDate.slice(0, 4) : "N/A";

          const rating = movie.vote_average
            ? movie.vote_average.toFixed(1)
            : "N/A";

          return (
            <Link
              key={movie.id}
              to={`/${mediaType}/${movie.id}`}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              className={`
                group relative flex-none w-[72vw] sm:w-[45vw]
                md:w-auto md:min-w-0 rounded-2xl overflow-hidden
                border border-white/10 bg-[#111827]
                transition-all duration-700 ease-in-out
                hover:border-[#02A8E0]/60
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-[#02A8E0]
                ${isActive ? "md:flex-[2.8]" : "md:flex-1"}
              `}
            >
              {/* Poster */}
              <img
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={title}
                loading="lazy"
                className={`
                  absolute inset-0 w-full h-full object-cover
                  transition-transform duration-700
                  ${isActive ? "md:scale-105" : "group-hover:scale-105"}
                `}
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-black/10 to-black/20" />

              {/* Active Overlay */}
              <div
                className={`
                  absolute inset-0 bg-gradient-to-t
                  from-[#070B16] via-[#070B16]/30 to-transparent
                  transition-opacity duration-500
                  ${isActive ? "opacity-100" : "opacity-70"}
                `}
              />

              {/* Movie Number */}
              <div className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center">
                <span className="text-white text-xs font-bold">
                  0{index + 1}
                </span>
              </div>

              {/* Movie Info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                {/* Rating & Year */}
                <div
                  className={`
                    flex items-center gap-3 mb-3
                    transition-all duration-500
                    ${isActive ? "opacity-100" : "md:opacity-0"}
                  `}
                >
                  <span className="flex items-center gap-1 text-yellow-400 text-xs font-semibold">
                    <HiStar className="text-sm" />
                    {rating}
                  </span>

                  <span className="text-gray-400 text-xs">{year}</span>

                  <span className="text-[#02A8E0] text-[10px] uppercase tracking-wider font-bold">
                    {mediaType}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className={`
                    text-white font-bold leading-tight
                    transition-all duration-500
                    ${
                      isActive
                        ? "text-xl md:text-2xl"
                        : "text-base md:text-sm md:[writing-mode:vertical-rl] md:rotate-180 md:whitespace-nowrap md:mb-2"
                    }
                  `}
                >
                  {title}
                </h3>

                {/* Expanded Details */}
                <div
                  className={`
                    overflow-hidden transition-all duration-500
                    md:transition-all
                    ${
                      isActive
                        ? "max-h-40 opacity-100 mt-3"
                        : "max-h-0 opacity-0 mt-0 md:max-h-0"
                    }
                    max-md:max-h-40 max-md:opacity-100 max-md:mt-3
                  `}
                >
                  <p className="text-gray-300 text-xs md:text-sm leading-6 line-clamp-3 max-w-lg">
                    {movie.overview || "Discover more about this title."}
                  </p>

                  <div className="flex items-center gap-2 mt-4 text-[#02A8E0] text-xs font-bold tracking-wider">
                    VIEW DETAILS
                    <HiArrowRight className="text-sm" />
                  </div>
                </div>
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#02A8E0] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default FeaturedMovies;
