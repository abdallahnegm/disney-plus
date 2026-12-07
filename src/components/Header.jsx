import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

import logo from "./../assets/Images/logo.png";

import {
  HiHome,
  HiMagnifyingGlass,
  HiStar,
  HiPlayCircle,
  HiTv,
  HiUserCircle,
  HiArrowRightOnRectangle,
  HiUser,
} from "react-icons/hi2";

import { HiPlus, HiDotsVertical } from "react-icons/hi";

import HeaderItem from "./HeaderItem";
import { useAuth } from "../context/AuthContext";

const DEFAULT_AVATAR =
  "https://ps.w.org/user-avatar-reloaded/assets/icon-256x256.png?rev=2540745";

function Header() {
  const [toggle, setToggle] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const { user, logout } = useAuth();

  const menu = [
    { name: "HOME", icon: HiHome, path: "/" },
    { name: "SEARCH", icon: HiMagnifyingGlass, path: "/search" },
    { name: "WATCH LIST", icon: HiPlus, path: "/watchlist" },
    { name: "ORIGINALS", icon: HiStar, path: "/originals" },
    { name: "MOVIES", icon: HiPlayCircle, path: "/movies" },
    { name: "SERIES", icon: HiTv, path: "/series" },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      setProfileOpen(false);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <header className="absolute top-0 left-0 w-full z-[100] flex items-center justify-between p-5 max-w-7xl mx-auto right-0">
      <div className="flex items-center gap-8">
        <NavLink to="/" className="shrink-0">
          {logoError ? (
            <span className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Disney<span className="text-[#02A8E0]">+</span>
            </span>
          ) : (
            <img
              src={logo}
              alt="Disney+"
              onError={() => setLogoError(true)}
              className="w-20 md:w-28.75 object-contain"
            />
          )}
        </NavLink>

        <nav className="hidden lg:flex gap-8">
          {menu.map((item) => (
            <HeaderItem
              key={item.path}
              name={item.name}
              Icon={item.icon}
              path={item.path}
            />
          ))}
        </nav>

        <div className="flex lg:hidden items-center gap-5">
          {menu.slice(0, 3).map((item) => (
            <HeaderItem
              key={item.path}
              name=""
              Icon={item.icon}
              path={item.path}
            />
          ))}

          <div className="relative">
            <button
              onClick={() => setToggle(!toggle)}
              className="text-white hover:text-[#02A8E0] transition"
              aria-label="Toggle menu"
            >
              <HiDotsVertical size={24} />
            </button>

            {toggle && (
              <nav className="absolute top-full right-0 mt-3 min-w-48 bg-[#121212] border border-gray-700 rounded-xl p-4 shadow-xl">
                {menu.slice(3).map((item) => (
                  <div key={item.path} onClick={() => setToggle(false)}>
                    <HeaderItem
                      name={item.name}
                      Icon={item.icon}
                      path={item.path}
                    />
                  </div>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>

      <div className="relative">
        <button
          onClick={() => setProfileOpen((prev) => !prev)}
          className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white/20 hover:border-[#02A8E0] transition-all duration-300 hover:scale-105"
          aria-label="User account menu"
          aria-expanded={profileOpen}
        >
          <img
            src={user?.photoURL || DEFAULT_AVATAR}
            alt="User profile"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = DEFAULT_AVATAR;
            }}
          />

          {user && (
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#070B16] rounded-full" />
          )}
        </button>

        {profileOpen && (
          <div className="absolute top-full right-0 mt-4 w-72 bg-[#0D1525] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
            {user ? (
              <>
                <div className="p-5 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <img
                      src={user.photoURL || DEFAULT_AVATAR}
                      alt="User"
                      className="w-12 h-12 rounded-full object-cover border border-[#02A8E0]/50"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = DEFAULT_AVATAR;
                      }}
                    />

                    <div className="min-w-0">
                      <h3 className="font-bold text-white truncate">
                        {user.displayName || "Disney+ User"}
                      </h3>
                      <p className="text-xs text-gray-400 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-2">
                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-[#02A8E0]/10 hover:text-[#02A8E0] transition"
                  >
                    <HiUserCircle className="text-xl" />
                    <span className="text-sm font-medium">My Profile</span>
                  </Link>

                  <Link
                    to="/watchlist"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-[#02A8E0]/10 hover:text-[#02A8E0] transition"
                  >
                    <HiPlus className="text-xl" />
                    <span className="text-sm font-medium">My Watchlist</span>
                  </Link>
                </div>

                <div className="p-2 border-t border-white/10">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition"
                  >
                    <HiArrowRightOnRectangle className="text-xl" />
                    <span className="text-sm font-medium">Sign Out</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="p-5 text-center border-b border-white/10">
                  <HiUserCircle className="text-5xl text-[#02A8E0] mx-auto mb-3" />

                  <h3 className="text-white font-bold mb-2">
                    Welcome to Disney+
                  </h3>

                  <p className="text-sm text-gray-400 leading-relaxed">
                    Sign in to access your profile, save your favorite movies
                    and manage your watchlist.
                  </p>
                </div>

                <div className="p-4 space-y-3">
                  <Link
                    to="/login"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#02A8E0] hover:bg-[#35C6F4] text-[#070B16] font-bold transition"
                  >
                    Sign In
                    <HiArrowRightOnRectangle />
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-white/10 text-white hover:bg-white/5 transition"
                  >
                    Create Account
                    <HiUser />
                  </Link>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
