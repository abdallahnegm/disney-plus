import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiPlus, HiCheck } from "react-icons/hi2";

import { useAuth } from "../context/AuthContext";
import { getWatchlist, toggleWatchlist } from "../services/watchlistStorage";
import { showToast } from "../utils/toast";

function WatchlistButton({ movie, mediaType = "movie" }) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [isAdded, setIsAdded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;

    const updateStatus = async () => {
      if (!user?.uid || !movie?.id) {
        setIsAdded(false);
        return;
      }

      try {
        const watchlist = await getWatchlist(user.uid);

        if (active) {
          setIsAdded(
            watchlist.some(
              (item) => item.id === movie.id && item.media_type === mediaType,
            ),
          );
        }
      } catch (error) {
        console.error("Failed to load watchlist:", error);
      }
    };

    updateStatus();

    window.addEventListener("watchlistUpdated", updateStatus);

    return () => {
      active = false;
      window.removeEventListener("watchlistUpdated", updateStatus);
    };
  }, [user?.uid, movie?.id, mediaType]);

  const handleToggle = async () => {
    if (!movie?.id || isSaving || loading) return;

    if (!user) {
      showToast("Please log in to manage your watchlist.", "info");
      navigate("/login");
      return;
    }

    try {
      setIsSaving(true);

      const added = await toggleWatchlist(user.uid, movie, mediaType);

      setIsAdded(added);

      showToast(
        added
          ? "Added to your watchlist successfully!"
          : "Removed from your watchlist.",
        "success",
      );
    } catch (error) {
      console.error("Watchlist error:", error);
      showToast("Something went wrong. Please try again.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  if (!movie?.id) return null;

  return (
    <button
      onClick={handleToggle}
      disabled={isSaving || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 font-semibold transition-all duration-300 disabled:opacity-50 ${
        isAdded
          ? "border-[#02A8E0] bg-[#02A8E0]/15 text-[#35C6F4]"
          : "border-white/20 bg-white/10 text-white hover:bg-white/20"
      }`}
    >
      {isAdded ? <HiCheck size={20} /> : <HiPlus size={20} />}

      {isSaving ? "Saving..." : isAdded ? "Added to My List" : "Add to My List"}
    </button>
  );
}

export default WatchlistButton;
