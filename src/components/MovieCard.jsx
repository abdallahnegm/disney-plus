import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import GlobalApi from "../services/GlobalApi";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieCard = ({ movie = {}, origin = "center" }) => {
  const [trailer, setTrailer] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const title =
    movie.title ||
    movie.name ||
    movie.original_title ||
    movie.original_name ||
    "Unknown";

  const image = movie.backdrop_path || movie.poster_path;
  const mediaType = movie.media_type === "tv" ? "tv" : "movie";
  const detailsPath = `/${mediaType}/${movie.id}`;

  useEffect(() => {
    if (!movie.id) return;

    let isMounted = true;

    GlobalApi.getMovieVideos(movie.id, mediaType)
      .then((res) => {
        const videos = res.data.results || [];

        const video =
          videos.find(
            (item) =>
              item.site === "YouTube" &&
              item.type === "Trailer" &&
              item.official,
          ) ||
          videos.find(
            (item) => item.site === "YouTube" && item.type === "Trailer",
          );

        if (isMounted) {
          setTrailer(video || null);
        }
      })
      .catch((error) => {
        console.error("Trailer Error:", error);
      });

    return () => {
      isMounted = false;
    };
  }, [movie.id, mediaType]);

  return (
    <div
      className="relative max-w-[300px] w-full group text-white"
      style={{ transformOrigin: `${origin} center` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={detailsPath} className="block w-full">
        <div
          className="relative overflow-hidden rounded-lg border-4 border-transparent
          group-hover:border-[#02A8E0] transition-all duration-300"
        >
          <img
            src={image ? `${IMAGE_BASE_URL}${image}` : "/placeholder.png"}
            alt={title}
            className="w-full aspect-video object-cover"
          />
        </div>
      </Link>

      {trailer ? (
        <a
          href={`https://www.youtube.com/watch?v=${trailer.key}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-2 inline-flex items-center gap-2
            text-xs font-semibold text-[#02A8E0]
            hover:text-[#35C6F4] transition-all duration-300
            ${
              isHovered
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-2 pointer-events-none"
            }`}
        >
          <span
            className="flex items-center justify-center w-7 h-7
            rounded-full bg-[#02A8E0]/15
            group-hover:bg-[#02A8E0]/30
            transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-3.5 h-3.5"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          Watch Trailer
        </a>
      ) : (
        <p className="mt-2 text-xs font-medium text-gray-500">
          No trailer available
        </p>
      )}
    </div>
  );
};

export default MovieCard;
