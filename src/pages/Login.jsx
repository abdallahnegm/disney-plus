import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";

import {
  HiEye,
  HiEyeSlash,
  HiEnvelope,
  HiLockClosed,
  HiArrowRight,
} from "react-icons/hi2";

import { auth } from "../firebase/firebase";
import { showToast } from "../utils/toast";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      const message = "Please enter your email and password.";
      setError(message);
      showToast(message, "error");
      return;
    }

    try {
      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        formData.email.trim(),
        formData.password,
      );

      showToast("You have signed in successfully!", "success");

      navigate("/", { replace: true });
    } catch (err) {
      console.error("Login Error:", err);

      let message;

      switch (err.code) {
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
          message = "Invalid email or password.";
          break;

        case "auth/invalid-email":
          message = "Please enter a valid email address.";
          break;

        case "auth/too-many-requests":
          message = "Too many attempts. Please try again later.";
          break;

        case "auth/network-request-failed":
          message = "Network error. Please check your connection.";
          break;

        default:
          message = "Something went wrong. Please try again.";
      }

      setError(message);
      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-[#070B16] text-white flex items-center justify-center px-4 py-28 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#02A8E0]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* PROJECT BRANDING */}
        <Link to="/" className="flex justify-center mb-8">
          <span className="text-3xl font-extrabold tracking-tight">
            Movie
            <span className="text-[#02A8E0]">Explorer</span>
          </span>
        </Link>

        <div className="bg-[#0D1525]/90 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold mb-2">Welcome Back</h1>

            <p className="text-gray-400 text-sm">
              Sign in to access your Movie Explorer demo account.
            </p>
          </div>

          {/* INDEPENDENT PROJECT NOTICE */}
          <div className="bg-[#02A8E0]/5 border border-[#02A8E0]/20 rounded-xl p-3 mb-6">
            <p className="text-gray-400 text-xs text-center leading-relaxed">
              This is an independent educational portfolio project created by
              Abdallah Negm. It is not affiliated with Disney or any streaming
              service.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* EMAIL */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>

              <div className="relative">
                <HiEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  autoComplete="email"
                  required
                  className="w-full bg-[#070B16] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-600 outline-none focus:border-[#02A8E0] transition-colors"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-300">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs text-[#02A8E0] hover:text-[#35C6F4] transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full bg-[#070B16] border border-white/10 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder:text-gray-600 outline-none focus:border-[#02A8E0] transition-colors"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#02A8E0]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <HiEyeSlash /> : <HiEye />}
                </button>
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <div
                role="alert"
                className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg p-3"
              >
                {error}
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#02A8E0] hover:bg-[#35C6F4] text-[#070B16] font-bold py-3.5 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Sign In"}

              {!loading && <HiArrowRight className="text-lg" />}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-7">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-[#02A8E0] font-semibold hover:text-[#35C6F4]"
            >
              Create Account
            </Link>
          </p>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          © {new Date().getFullYear()} Abdallah Negm. All rights reserved.
        </p>
      </div>
    </main>
  );
}

export default Login;
