import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { updateProfile } from "firebase/auth";

import {
  HiPencil,
  HiCheck,
  HiXMark,
  HiFilm,
  HiClock,
  HiStar,
  HiEnvelope,
  HiShieldCheck,
  HiLockClosed,
  HiArrowRightOnRectangle,
} from "react-icons/hi2";

import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/firebase";
import { showToast } from "../utils/toast";

import {
  subscribeWatchlist,
  subscribeRecentlyViewed,
} from "../services/watchlistStorage";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const DEFAULT_AVATAR =
  "https://ps.w.org/user-avatar-reloaded/assets/icon-256x256.png?rev=2540745";

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [watchlist, setWatchlist] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  // Sync user data
  useEffect(() => {
    setName(user?.displayName || "");
    setPhotoURL(user?.photoURL || "");
  }, [user]);

  // Firestore Watchlist
  useEffect(() => {
    if (!user?.uid) {
      setWatchlist([]);
      return;
    }

    const unsubscribe = subscribeWatchlist(
      user.uid,
      (movies) => {
        setWatchlist(Array.isArray(movies) ? movies : []);
      },
      (err) => {
        console.error("Profile Watchlist Error:", err);
        setWatchlist([]);
      },
    );

    return () => unsubscribe();
  }, [user?.uid]);

  // Firestore Recently Viewed
  useEffect(() => {
    if (!user?.uid) {
      setRecentlyViewed([]);
      return;
    }

    const unsubscribe = subscribeRecentlyViewed(
      user.uid,
      (movies) => {
        setRecentlyViewed(Array.isArray(movies) ? movies : []);
      },
      (err) => {
        console.error("Profile Recently Viewed Error:", err);
        setRecentlyViewed([]);
      },
    );

    return () => unsubscribe();
  }, [user?.uid]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim()) {
      const message = "Name cannot be empty.";
      setError(message);
      showToast(message, "error");
      return;
    }

    try {
      setLoading(true);

      await updateProfile(auth.currentUser, {
        displayName: name.trim(),
        photoURL: photoURL.trim() || null,
      });

      await auth.currentUser.reload();

      setEditing(false);
      setSuccess("Your profile has been updated.");
      showToast("Your profile has been updated successfully.", "success");
    } catch (err) {
      console.error("Profile Update Error:", err);

      const message = "Could not update your profile. Please try again.";
      setError(message);
      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();

      showToast("You have signed out successfully.", "success");
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Logout Error:", err);

      const message = "Could not sign out. Please try again.";
      setError(message);
      showToast(message, "error");
    }
  };

  const getDetailsPath = (item) => {
    const type =
      item.media_type === "tv" || item.first_air_date ? "tv" : "movie";

    return `/${type}/${item.id}`;
  };

  return (
    <main className="min-h-screen bg-[#070B16] text-white pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-[#02A8E0] text-xs font-bold tracking-[0.3em] mb-3">
            DISNEY+ ACCOUNT
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold">
            My <span className="text-[#02A8E0]">Profile</span>
          </h1>

          <p className="text-gray-400 mt-2">
            Manage your account, security and entertainment library.
          </p>
        </div>

        {/* Profile Information */}
        <section className="bg-[#0D1525] border border-white/10 rounded-2xl p-6 md:p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <img
              src={user?.photoURL || DEFAULT_AVATAR}
              alt="Profile"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = DEFAULT_AVATAR;
              }}
              className="w-24 h-24 rounded-full object-cover border-2 border-[#02A8E0] mx-auto md:mx-0"
            />

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold">
                {user?.displayName || "Disney+ User"}
              </h2>

              <p className="text-gray-400 mt-1 break-all">{user?.email}</p>

              <p className="text-xs text-gray-500 mt-3">
                Member since{" "}
                {user?.metadata?.creationTime
                  ? new Date(user.metadata.creationTime).toLocaleDateString()
                  : "Unknown"}
              </p>
            </div>

            <button
              onClick={() => {
                setName(user?.displayName || "");
                setPhotoURL(user?.photoURL || "");
                setEditing((prev) => !prev);
                setError("");
                setSuccess("");
              }}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#02A8E0]/40 text-[#02A8E0] hover:bg-[#02A8E0]/10 transition"
            >
              {editing ? <HiXMark /> : <HiPencil />}
              {editing ? "Cancel" : "Edit Profile"}
            </button>
          </div>

          {editing && (
            <form
              onSubmit={handleUpdateProfile}
              className="mt-8 pt-8 border-t border-white/10 space-y-5"
            >
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Display Name
                </label>

                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                  className="w-full bg-[#070B16] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#02A8E0]"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Profile Image URL
                </label>

                <input
                  type="url"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  className="w-full bg-[#070B16] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#02A8E0]"
                  placeholder="https://example.com/avatar.jpg"
                />
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-[#02A8E0] hover:bg-[#35C6F4] text-[#070B16] font-bold px-6 py-3 rounded-xl disabled:opacity-50"
              >
                <HiCheck />
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </form>
          )}

          {error && !editing && (
            <p className="text-red-400 text-sm mt-4">{error}</p>
          )}

          {success && <p className="text-green-400 text-sm mt-4">{success}</p>}
        </section>

        {/* Account Settings */}
        <section className="bg-[#0D1525] border border-white/10 rounded-2xl p-6 md:p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <HiShieldCheck className="text-2xl text-[#02A8E0]" />
            <h2 className="text-xl font-bold">Account Settings</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#070B16] border border-white/5 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <HiEnvelope className="text-xl text-[#02A8E0]" />
                <h3 className="font-semibold">Email Address</h3>
              </div>

              <p className="text-sm text-gray-400 break-all">
                {user?.email || "No email available"}
              </p>

              <p
                className={`text-xs mt-3 ${
                  user?.emailVerified ? "text-green-400" : "text-yellow-400"
                }`}
              >
                {user?.emailVerified ? "Email Verified" : "Not Verified"}
              </p>
            </div>

            <div className="bg-[#070B16] border border-white/5 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <HiLockClosed className="text-xl text-[#02A8E0]" />
                <h3 className="font-semibold">Password & Security</h3>
              </div>

              <p className="text-sm text-gray-400 mb-4">
                Reset your password using a link sent to your email.
              </p>

              <Link
                to="/forgot-password"
                className="inline-flex items-center gap-2 text-sm text-[#02A8E0] hover:text-[#35C6F4] transition"
              >
                Reset Password
              </Link>
            </div>
          </div>
        </section>

        {/* Account Statistics */}
        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="bg-[#0D1525] border border-white/10 rounded-xl p-5">
            <HiFilm className="text-[#02A8E0] text-2xl mb-3" />
            <p className="text-3xl font-extrabold">{watchlist.length}</p>
            <p className="text-gray-400 text-sm mt-1">Watchlist Items</p>
          </div>

          <div className="bg-[#0D1525] border border-white/10 rounded-xl p-5">
            <HiClock className="text-[#02A8E0] text-2xl mb-3" />
            <p className="text-3xl font-extrabold">{recentlyViewed.length}</p>
            <p className="text-gray-400 text-sm mt-1">Recently Viewed</p>
          </div>
        </div>

        {/* Watchlist */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">My Watchlist</h2>

              <p className="text-sm text-gray-500 mt-1">
                Your saved movies and series
              </p>
            </div>

            <Link
              to="/watchlist"
              className="text-[#02A8E0] text-sm hover:text-[#35C6F4]"
            >
              View All
            </Link>
          </div>

          {watchlist.length === 0 ? (
            <p className="bg-[#0D1525] border border-white/10 rounded-xl p-8 text-center text-gray-400">
              Your watchlist is empty.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {watchlist.slice(0, 5).map((item) => (
                <Link
                  key={`${item.media_type}-${item.id}`}
                  to={getDetailsPath(item)}
                  className="group min-w-0"
                >
                  <div className="aspect-[2/3] rounded-xl overflow-hidden bg-white/5">
                    <img
                      src={
                        item.poster_path
                          ? `${IMAGE_BASE_URL}${item.poster_path}`
                          : "/placeholder.png"
                      }
                      alt={item.title || "Movie"}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/placeholder.png";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <p className="text-sm font-semibold mt-2 line-clamp-1">
                    {item.title}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Recently Viewed */}
        <section className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Recently Viewed</h2>

            <p className="text-sm text-gray-500 mt-1">
              Movies and series you visited recently
            </p>
          </div>

          {recentlyViewed.length === 0 ? (
            <p className="bg-[#0D1525] border border-white/10 rounded-xl p-8 text-center text-gray-400">
              No recently viewed content yet.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {recentlyViewed.slice(0, 5).map((item) => (
                <Link
                  key={`${item.media_type}-${item.id}`}
                  to={getDetailsPath(item)}
                  className="group min-w-0"
                >
                  <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-white/5">
                    <img
                      src={
                        item.poster_path
                          ? `${IMAGE_BASE_URL}${item.poster_path}`
                          : item.backdrop_path
                            ? `${IMAGE_BASE_URL}${item.backdrop_path}`
                            : "/placeholder.png"
                      }
                      alt={item.title || "Movie"}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/placeholder.png";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    <div className="absolute top-2 right-2 bg-black/70 rounded-md px-2 py-1 flex items-center gap-1 text-xs text-yellow-400">
                      <HiStar />
                      {Number(item.vote_average) > 0
                        ? Number(item.vote_average).toFixed(1)
                        : "N/A"}
                    </div>
                  </div>

                  <p className="text-sm font-semibold mt-2 line-clamp-1">
                    {item.title}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Sign Out */}
        <section className="bg-red-500/[0.04] border border-red-500/20 rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-2">Sign Out</h2>

          <p className="text-sm text-gray-400 mb-5">
            Sign out of your Disney+ account on this device.
          </p>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-semibold px-5 py-3 rounded-lg transition"
          >
            <HiArrowRightOnRectangle />
            Sign Out
          </button>
        </section>
      </div>
    </main>
  );
}

export default Profile;
