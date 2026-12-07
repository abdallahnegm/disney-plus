import { useState } from "react";
import { Link } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";

import { HiEnvelope, HiArrowLeft, HiCheckCircle } from "react-icons/hi2";

import { auth } from "../firebase/firebase";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      await sendPasswordResetEmail(auth, email.trim());

      setSuccess(true);
    } catch (err) {
      console.error("Password Reset Error:", err);

      if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else if (err.code === "auth/too-many-requests") {
        setError("Too many attempts. Please try again later.");
      } else {
        setError("Could not send the reset email. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#070B16] text-white flex items-center justify-center px-4 py-28">
      <div className="w-full max-w-md">
        <Link to="/" className="block text-center mb-8">
          <span className="text-3xl font-black tracking-wider">
            CINE<span className="text-[#02A8E0]">VERSE</span>
          </span>
        </Link>

        <div className="bg-[#0D1525] border border-white/10 rounded-2xl p-6 sm:p-8">
          <div className="w-14 h-14 rounded-full bg-[#02A8E0]/10 flex items-center justify-center mx-auto mb-5">
            <HiEnvelope className="text-3xl text-[#02A8E0]" />
          </div>

          <h1 className="text-2xl font-extrabold text-center mb-2">
            Forgot Password?
          </h1>

          <p className="text-gray-400 text-sm text-center mb-8">
            Enter your email and we'll send you a link to reset your password.
          </p>

          {success ? (
            <div className="text-center">
              <HiCheckCircle className="text-4xl text-green-400 mx-auto mb-3" />

              <h2 className="font-bold text-lg mb-2">Check Your Email</h2>

              <p className="text-gray-400 text-sm mb-6">
                If an account matches that email, Firebase will send a password
                reset link. Check your inbox and spam folder.
              </p>

              <Link
                to="/login"
                className="block w-full bg-[#02A8E0] hover:bg-[#35C6F4] text-[#070B16] font-bold py-3 rounded-xl transition"
              >
                Back to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <HiEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@email.com"
                    autoComplete="email"
                    className="w-full bg-[#070B16] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-[#02A8E0]"
                  />
                </div>
              </div>

              {error && (
                <p className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg p-3">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#02A8E0] hover:bg-[#35C6F4] text-[#070B16] font-bold py-3.5 rounded-xl transition disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
          )}

          <Link
            to="/login"
            className="flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-[#02A8E0] mt-7"
          >
            <HiArrowLeft />
            Back to Login
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ForgotPassword;
