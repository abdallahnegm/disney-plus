import { Link } from "react-router-dom";

import logo from "../assets/Images/logo.png";

import {
  HiArrowUpRight,
  HiFilm,
  HiHome,
  HiTv,
  HiSparkles,
  HiArrowUp,
  HiGlobeAlt,
} from "react-icons/hi2";

import { FaLinkedinIn, FaGithub } from "react-icons/fa";

function Footer() {
  const studios = [
    { name: "Disney", path: "/studio/disney" },
    { name: "Pixar", path: "/studio/pixar" },
    { name: "Marvel", path: "/studio/marvel" },
    { name: "Star Wars", path: "/studio/starwars" },
    {
      name: "National Geographic",
      path: "/studio/nationalgeographic",
    },
  ];

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "LinkedIn",
      description: "Connect with me professionally",
      url: "https://www.linkedin.com/in/abdullah-najm-3b1251175/",
      icon: FaLinkedinIn,
    },
    {
      name: "Portfolio",
      description: "Explore my work and projects",
      url: "https://portofilio-chi.vercel.app/",
      icon: HiGlobeAlt,
    },
    {
      name: "GitHub",
      description: "Explore my code and repositories",
      url: "https://github.com/abdallahnegm",
      icon: FaGithub,
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const linkClass =
    "flex items-center gap-3 text-gray-400 hover:text-[#35C6F4] text-sm transition-colors duration-300";

  return (
    <footer className="relative bg-[#070B16] border-t border-white/[0.08] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#02A8E0]/[0.07] blur-[110px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-[300px] h-[200px] bg-[#02A8E0]/[0.04] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-10 lg:px-12 pt-16 pb-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10 pb-14">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <img
                src={logo}
                alt="Website Logo"
                className="w-24 md:w-28 object-contain"
              />
            </Link>

            <p className="text-gray-400/80 text-sm leading-7 max-w-xs">
              Your destination for discovering movies, TV shows and
              unforgettable stories from the world's biggest studios.
            </p>

            <div className="flex items-center gap-2 mt-6">
              <span className="w-2 h-2 rounded-full bg-[#02A8E0] shadow-[0_0_10px_#02A8E0]" />

              <span className="text-gray-500 text-[10px] tracking-[0.18em] font-semibold">
                YOUR WORLD OF ENTERTAINMENT
              </span>
            </div>
          </div>

          {/* Discover */}
          <div>
            <h3 className="text-white font-bold text-sm mb-7">Discover</h3>

            <ul className="space-y-5">
              <li>
                <Link to="/" className={linkClass}>
                  <HiHome className="text-lg" />
                  Home
                </Link>
              </li>

              <li>
                <Link to="/#popular" className={linkClass}>
                  <HiFilm className="text-lg" />
                  Popular Movies
                </Link>
              </li>

              <li>
                <Link to="/#studios" className={linkClass}>
                  <HiSparkles className="text-lg" />
                  Studios
                </Link>
              </li>

              <li>
                <a
                  href="https://www.themoviedb.org/"
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  <HiTv className="text-lg" />
                  TMDB
                  <HiArrowUpRight className="text-xs" />
                </a>
              </li>
            </ul>
          </div>

          {/* Studios */}
          <div>
            <h3 className="text-white font-bold text-sm mb-7">
              Explore Studios
            </h3>

            <ul className="space-y-5">
              {studios.map((studio) => (
                <li key={studio.path}>
                  <Link
                    to={studio.path}
                    className="text-gray-400 hover:text-[#35C6F4] text-sm transition-colors duration-300"
                  >
                    {studio.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-bold text-sm mb-7">
              Connect With Me
            </h3>

            <p className="text-gray-400/80 text-sm leading-7 mb-6">
              Interested in my work? Feel free to explore my portfolio or
              connect with me.
            </p>

            <div className="space-y-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-3 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-[#02A8E0]/[0.08] hover:border-[#02A8E0]/30 transition-all duration-300"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-[#02A8E0]/10 text-[#02A8E0] flex items-center justify-center group-hover:bg-[#02A8E0] group-hover:text-white transition-all duration-300">
                      <Icon size={19} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-white text-sm font-semibold">
                        {social.name}
                      </h4>

                      <p className="text-gray-500 text-xs mt-1">
                        {social.description}
                      </p>
                    </div>

                    <HiArrowUpRight className="text-gray-500 group-hover:text-[#35C6F4] transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/[0.08] pt-7 flex flex-col lg:flex-row items-center justify-between gap-5">
          <div className="text-center lg:text-left">
            <p className="text-gray-400 text-xs">
              © {currentYear}{" "}
              <span className="text-white font-semibold">Abdallah Negm</span>.
              All rights reserved.
            </p>

            <p className="text-gray-600 text-[11px] mt-2">
              Designed & Developed with care.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <span className="text-gray-600 text-[11px] text-center max-w-lg leading-5">
              This product uses the TMDB API but is not endorsed or certified by
              TMDB.
            </span>

            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="shrink-0 w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#02A8E0] hover:border-[#02A8E0] transition-all duration-300"
            >
              <HiArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
