import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

import {
  HiEye,
  HiEyeSlash,
  HiUser,
  HiEnvelope,
  HiLockClosed,
  HiArrowRight,
} from "react-icons/hi2";

import { auth } from "../firebase/firebase";
import { showToast } from "../utils/toast";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    const { name, email, password, confirmPassword } = formData;

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      const message = "Please fill in all fields.";
      setError(message);
      showToast(message, "error");
      return;
    }

    if (password.length < 6) {
      const message = "Password must be at least 6 characters.";
      setError(message);
      showToast(message, "error");
      return;
    }

    if (password !== confirmPassword) {
      const message = "Passwords do not match.";
      setError(message);
      showToast(message, "error");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

      await updateProfile(userCredential.user, {
        displayName: name.trim(),
      });

      showToast("Your demo account has been created successfully!", "success");

      navigate("/", { replace: true });
    } catch (err) {
      console.error("Registration Error:", err);

      let message;

      switch (err.code) {
        case "auth/email-already-in-use":
          message = "This email is already registered.";
          break;

        case "auth/invalid-email":
          message = "Please enter a valid email address.";
          break;

        case "auth/weak-password":
          message = "Password is too weak.";
          break;

        case "auth/network-request-failed":
          message = "Network error. Please try again.";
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
            <h1 className="text-3xl font-extrabold mb-2">Create Account</h1>

            <p className="text-gray-400 text-sm">
              Create your account and explore movies and TV shows.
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

          <form onSubmit={handleRegister} className="space-y-5">
            {/* NAME */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name
              </label>

              <div className="relative">
                <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                  className="w-full bg-[#070B16] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-600 outline-none focus:border-[#02A8E0] transition-colors"
                />
              </div>
            </div>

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
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>

              <div className="relative">
                <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  minLength={6}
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

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <HiLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  required
                  className="w-full bg-[#070B16] border border-white/10 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder:text-gray-600 outline-none focus:border-[#02A8E0] transition-colors"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#02A8E0]"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? <HiEyeSlash /> : <HiEye />}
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
              {loading ? "Creating Account..." : "Create Demo Account"}

              {!loading && <HiArrowRight className="text-lg" />}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-7">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#02A8E0] font-semibold hover:text-[#35C6F4]"
            >
              Sign In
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

export default Register;
