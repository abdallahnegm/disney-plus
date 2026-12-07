import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  HiArrowLeft,
  HiPlay,
  HiStar,
  HiFilm,
  HiTv,
  HiSparkles,
} from "react-icons/hi2";

import MovieRow from "./MovieRow";
import GlobalApi from "../services/GlobalApi";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

const studios = {
  disney: {
    id: 2,
    name: "Disney",
    subtitle: "Where Magic Comes to Life",
    description:
      "Enter a world of imagination, unforgettable characters, magical adventures and stories that bring generations together.",
  },

  pixar: {
    id: 3,
    name: "Pixar",
    subtitle: "Stories That Touch the Heart",
    description:
      "Discover extraordinary worlds, lovable characters and emotional stories created through the magic of animation.",
  },

  marvel: {
    id: 420,
    name: "Marvel Studios",
    subtitle: "The Universe Is Yours",
    description:
      "Enter a universe of superheroes, legendary battles, powerful stories and unforgettable cinematic adventures.",
  },

  starwars: {
    id: 1,
    name: "Lucasfilm",
    subtitle: "A Galaxy Far, Far Away",
    description:
      "Explore legendary galaxies, epic adventures, mysterious forces and stories that have shaped generations.",
  },

  nationalgeographic: {
    id: 7521,
    name: "National Geographic",
    subtitle: "Further. Deeper. Beyond.",
    description:
      "Discover the wonders of our planet through fascinating stories about nature, science, wildlife and exploration.",
  },
};

function StudioDetails() {
  const { studioId } = useParams();

  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [animationMovies, setAnimationMovies] = useState([]);
  const [tvShows, setTvShows] = useState([]);

  const [loading, setLoading] = useState(true);
  const [totalResults, setTotalResults] = useState(0);

  const studio = studios[studioId];

  useEffect(() => {
    if (!studio) return;

    let isMounted = true;

    const fetchStudioContent = async () => {
      setLoading(true);

      setPopularMovies([]);
      setTopRatedMovies([]);
      setActionMovies([]);
      setAnimationMovies([]);
      setTvShows([]);
      setTotalResults(0);

      const requests = await Promise.allSettled([
        GlobalApi.getStudioMovies(studio.id, 1, "popularity.desc"),
        GlobalApi.getStudioMovies(studio.id, 1, "vote_average.desc"),
        GlobalApi.getStudioMovies(studio.id, 1, "popularity.desc", 28),
        GlobalApi.getStudioMovies(studio.id, 1, "popularity.desc", 16),
        GlobalApi.getStudioTV(studio.id),
      ]);

      if (!isMounted) return;

      const getResults = (result) =>
        result.status === "fulfilled" ? result.value.data.results || [] : [];

      const popular = getResults(requests[0]);
      const topRated = getResults(requests[1]);
      const action = getResults(requests[2]);
      const animation = getResults(requests[3]);
      const tv = getResults(requests[4]);

      setPopularMovies(popular);
      setTopRatedMovies(topRated);
      setActionMovies(action);
      setAnimationMovies(animation);

      setTvShows(
        tv.map((show) => ({
          ...show,
          media_type: "tv",
        })),
      );

      if (requests[0].status === "fulfilled") {
        setTotalResults(requests[0].value.data.total_results || 0);
      }

      requests.forEach((result, index) => {
        if (result.status === "rejected") {
          console.error(`Studio request ${index + 1} failed:`, result.reason);
        }
      });

      setLoading(false);
    };

    fetchStudioContent();

    return () => {
      isMounted = false;
    };
  }, [studioId]);

  if (!studio) {
    return (
      <div className="min-h-screen bg-[#070B16] flex items-center justify-center text-white">
        <div className="text-center px-5">
          <h1 className="text-3xl font-bold mb-4">Studio Not Found</h1>

          <Link to="/" className="text-[#02A8E0] hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const heroMovie = popularMovies.find((movie) => movie.backdrop_path);

  const heroBackground = heroMovie?.backdrop_path
    ? `${IMAGE_BASE_URL}${heroMovie.backdrop_path}`
    : null;

  return (
    <main className="min-h-screen bg-[#070B16] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[620px] md:min-h-[680px] flex items-center">
        {heroBackground && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${heroBackground})`,
            }}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-[#070B16] via-[#070B16]/90 to-[#070B16]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-transparent to-[#070B16]/60" />

        <div className="absolute -top-20 -left-20 w-[400px] h-[400px] rounded-full bg-[#02A8E0]/20 blur-[150px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-12 pt-32 pb-24">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-12 text-sm"
          >
            <HiArrowLeft />
            Back to Home
          </Link>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[2px] bg-[#02A8E0]" />

              <span className="text-[#35C6F4] text-xs font-bold tracking-[0.35em] uppercase">
                Explore The Universe
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight mb-5">
              {studio.name}
            </h1>

            <h2 className="text-xl md:text-2xl text-[#35C6F4] font-semibold mb-5">
              {studio.subtitle}
            </h2>

            <p className="text-gray-300 text-sm md:text-lg leading-relaxed max-w-2xl">
              {studio.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a
                href="#popular"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white bg-[#02A8E0] hover:bg-[#35C6F4] transition hover:scale-105 shadow-[0_8px_30px_rgba(2,168,224,0.25)]"
              >
                <HiPlay className="text-lg" />
                Explore Collection
              </a>

              <a
                href="#top-rated"
                className="px-6 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-sm font-semibold hover:bg-white/10 transition"
              >
                Top Rated
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-10 text-xs md:text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <HiFilm className="text-[#02A8E0]" />
                Movies & Entertainment
              </span>

              <span className="flex items-center gap-2">
                <HiSparkles className="text-[#02A8E0]" />
                Studio Collection
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#02A8E0] to-transparent opacity-60" />
      </section>

      {/* Studio Stats */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-12 -mt-5">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          <div className="rounded-2xl border border-white/10 bg-[#111827]/80 backdrop-blur-xl p-5 md:p-7">
            <div className="flex items-center gap-3 mb-3">
              <HiFilm className="text-xl text-[#02A8E0]" />
              <span className="text-gray-400 text-xs md:text-sm">
                Movies Available
              </span>
            </div>

            <p className="text-2xl md:text-3xl font-bold">
              {loading ? "..." : totalResults.toLocaleString()}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111827]/80 backdrop-blur-xl p-5 md:p-7">
            <div className="flex items-center gap-3 mb-3">
              <HiTv className="text-xl text-[#02A8E0]" />
              <span className="text-gray-400 text-xs md:text-sm">TV Shows</span>
            </div>

            <p className="text-2xl md:text-3xl font-bold">
              {loading ? "..." : tvShows.length}
            </p>
          </div>

          <div className="col-span-2 md:col-span-1 rounded-2xl border border-white/10 bg-[#111827]/80 backdrop-blur-xl p-5 md:p-7">
            <div className="flex items-center gap-3 mb-3">
              <HiStar className="text-xl text-[#02A8E0]" />
              <span className="text-gray-400 text-xs md:text-sm">
                Studio Collection
              </span>
            </div>

            <p className="text-2xl md:text-3xl font-bold">{studio.name}</p>
          </div>
        </div>
      </section>

      {/* Popular Movies */}
      <section id="popular" className="pt-16">
        <MovieRow
          title="Popular Movies"
          movies={popularMovies}
          loading={loading}
        />
      </section>

      {/* Top Rated */}
      <section id="top-rated" className="pt-8">
        <MovieRow
          title="Top Rated Movies"
          movies={topRatedMovies}
          loading={loading}
        />
      </section>

      {/* Action Movies */}
      <section className="pt-8">
        <MovieRow
          title="Action & Adventure"
          movies={actionMovies}
          loading={loading}
        />
      </section>

      {/* Animation */}
      <section className="pt-8">
        <MovieRow
          title="Animation"
          movies={animationMovies}
          loading={loading}
        />
      </section>

      {/* TV Shows */}
      <section className="pt-8 pb-24">
        <MovieRow title="TV Shows" movies={tvShows} loading={loading} />
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            Explore the world of {studio.name}
          </p>

          <Link
            to="/"
            className="text-gray-400 hover:text-[#02A8E0] text-xs transition"
          >
            Back to Home
          </Link>
        </div>
      </footer>
    </main>
  );
}

export default StudioDetails;
