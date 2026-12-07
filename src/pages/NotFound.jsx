import { Link } from "react-router-dom";
import { HiHome, HiArrowLeft } from "react-icons/hi2";

function NotFound() {
  return (
    <main className="min-h-screen bg-[#070B16] text-white flex items-center justify-center px-4 pt-24">
      <div className="max-w-xl w-full text-center">
        <p className="text-[#02A8E0] font-bold tracking-[0.35em] text-sm mb-4">
          CINEVERSE
        </p>

        <h1 className="text-[120px] sm:text-[180px] leading-none font-black text-transparent bg-clip-text bg-gradient-to-b from-[#35C6F4] to-[#02658A]">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold mt-6">
          Lost in the Universe?
        </h2>

        <p className="text-gray-400 mt-4 leading-relaxed">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to the movies.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#02A8E0] text-[#070B16] font-bold hover:bg-[#35C6F4] transition"
          >
            <HiHome size={20} />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl border border-white/15 text-white hover:bg-white/10 transition"
          >
            <HiArrowLeft size={20} />
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
