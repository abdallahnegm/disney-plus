import { Link } from "react-router-dom";
import {
  HiArrowLeft,
  HiEnvelope,
  HiLockClosed,
  HiShieldCheck,
  HiArrowRightOnRectangle,
} from "react-icons/hi2";

import { useAuth } from "../context/AuthContext";

function Settings() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <main className="min-h-screen bg-[#070B16] text-white pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <Link
          to="/profile"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-[#02A8E0] mb-8"
        >
          <HiArrowLeft />
          Back to Profile
        </Link>

        <div className="mb-10">
          <p className="text-[#02A8E0] text-xs font-bold tracking-[0.3em] mb-3">
            ACCOUNT MANAGEMENT
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold">
            Account <span className="text-[#02A8E0]">Settings</span>
          </h1>

          <p className="text-gray-400 mt-2">
            Manage your account and security preferences.
          </p>
        </div>

        {/* Account Information */}
        <section className="bg-[#0D1525] border border-white/10 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <HiUserCircleFallback />
            <h2 className="text-xl font-bold">Account Information</h2>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-xs text-gray-500 mb-2">Display Name</p>
              <p className="font-medium">
                {user?.displayName || "CineVerse User"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-2">Email Address</p>
              <div className="flex items-center gap-2 text-gray-300 break-all">
                <HiEnvelope className="text-[#02A8E0] shrink-0" />
                {user?.email}
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-2">Email Verification</p>
              <p
                className={
                  user?.emailVerified ? "text-green-400" : "text-yellow-400"
                }
              >
                {user?.emailVerified ? "Verified" : "Not verified"}
              </p>
            </div>
          </div>

          <Link
            to="/profile"
            className="inline-block mt-6 text-sm text-[#02A8E0] hover:text-[#35C6F4]"
          >
            Edit Profile
          </Link>
        </section>

        {/* Security */}
        <section className="bg-[#0D1525] border border-white/10 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <HiShieldCheck className="text-2xl text-[#02A8E0]" />
            <h2 className="text-xl font-bold">Security</h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold">Password</h3>
              <p className="text-sm text-gray-400 mt-1">
                Send a password reset link to your email.
              </p>
            </div>

            <Link
              to="/forgot-password"
              className="inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:border-[#02A8E0] rounded-lg px-4 py-3 text-sm transition"
            >
              <HiLockClosed className="text-[#02A8E0]" />
              Reset Password
            </Link>
          </div>
        </section>

        {/* Sign Out */}
        <section className="bg-red-500/[0.04] border border-red-500/20 rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-2">Sign Out</h2>

          <p className="text-sm text-gray-400 mb-5">
            Sign out of your CineVerse account on this device.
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

function HiUserCircleFallback() {
  return <HiEnvelope className="text-2xl text-[#02A8E0]" />;
}

export default Settings;
