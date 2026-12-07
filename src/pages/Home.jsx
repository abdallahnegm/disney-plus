import { useEffect, useState } from "react";
import { HiExclamationCircle, HiRefresh } from "react-icons/hi";

import Slider from "../components/Slider";
import MovieSpotlight from "../components/MovieSpotlight";
import FeaturedMovies from "../components/FeaturedMovies";
import TopTenTrending from "../components/TopTenTrending";
import RecentlyViewed from "../components/RecentlyViewed";
import ProductionHouse from "../components/ProductionHouse";
import MovieRow from "../components/MovieRow";

import GlobalApi from "../services/GlobalApi";

function Home() {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState([]);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchMovies = async () => {
      setLoading(true);
      setErrors([]);

      const results = await Promise.allSettled([
        GlobalApi.getTreandingVideos(),
        GlobalApi.getTopRatedVideos(),
        GlobalApi.getActionVideos(),
      ]);

      if (!isMounted) return;

      const newErrors = [];

      // Trending Movies
      if (results[0].status === "fulfilled") {
        setTrendingMovies(results[0].value.data.results || []);
      } else {
        console.error("Trending Movies Error:", results[0].reason);
        newErrors.push({
          section: "Trending Movies",
          message:
            results[0].reason?.userMessage || "Could not load trending movies.",
        });
      }

      // Top Rated Movies
      if (results[1].status === "fulfilled") {
        setTopRatedMovies(results[1].value.data.results || []);
      } else {
        console.error("Top Rated Movies Error:", results[1].reason);
        newErrors.push({
          section: "Top Rated Movies",
          message:
            results[1].reason?.userMessage ||
            "Could not load top rated movies.",
        });
      }

      // Action Movies
      if (results[2].status === "fulfilled") {
        setActionMovies(results[2].value.data.results || []);
      } else {
        console.error("Action Movies Error:", results[2].reason);
        newErrors.push({
          section: "Action Movies",
          message:
            results[2].reason?.userMessage || "Could not load action movies.",
        });
      }

      setErrors(newErrors);
      setLoading(false);
    };

    fetchMovies();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  const handleRetry = () => {
    setRetryCount((prev) => prev + 1);
  };

  const allRequestsFailed = errors.length === 3;

  return (
    <>
      <Slider />

      <RecentlyViewed />

      {/* API Error Message */}
      {errors.length > 0 && (
        <section className="bg-[#070B16] px-4 md:px-8 py-5">
          <div className="max-w-7xl mx-auto bg-[#0D1525] border border-red-500/20 rounded-xl p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <HiExclamationCircle className="text-red-400 text-2xl shrink-0 mt-0.5" />

                <div>
                  <h3 className="font-bold text-white">
                    {allRequestsFailed
                      ? "Unable to Load Movies"
                      : "Some Content Could Not Be Loaded"}
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">
                    {allRequestsFailed
                      ? "We couldn't load movie content. Please check your connection and try again."
                      : "Some sections are temporarily unavailable. Other content is still available."}
                  </p>

                  {!allRequestsFailed && (
                    <ul className="mt-3 space-y-1">
                      {errors.map((error) => (
                        <li
                          key={error.section}
                          className="text-xs text-red-400"
                        >
                          {error.section}: {error.message}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <button
                onClick={handleRetry}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 bg-[#02A8E0] hover:bg-[#35C6F4] text-[#070B16] font-bold px-5 py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
              >
                <HiRefresh
                  className={loading ? "animate-spin" : ""}
                  size={18}
                />
                {loading ? "Retrying..." : "Try Again"}
              </button>
            </div>

            {allRequestsFailed && (
              <div className="mt-5 pt-4 border-t border-white/10">
                {errors.map((error) => (
                  <p key={error.section} className="text-xs text-red-400 mb-1">
                    {error.section}: {error.message}
                  </p>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <FeaturedMovies movies={trendingMovies} loading={loading} />

      <TopTenTrending movies={trendingMovies} loading={loading} />

      <MovieSpotlight movies={trendingMovies} />

      <ProductionHouse />

      <div id="popular">
        <MovieRow
          title="Trending Now"
          movies={trendingMovies}
          loading={loading}
        />
      </div>

      <MovieRow
        title="Top Rated Movies"
        movies={topRatedMovies}
        loading={loading}
      />

      <MovieRow title="Action Movies" movies={actionMovies} loading={loading} />
    </>
  );
}

export default Home;
