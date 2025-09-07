import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../services/api.js";
import { motion, AnimatePresence } from "framer-motion";
import { FiRefreshCw, FiCheckCircle, FiXCircle } from "react-icons/fi";

export default function ResetPassword() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initial = useMemo(
    () => params.get("email_or_phone") || "",
    [location.search]
  );

  const [form, setForm] = useState({
    email_or_phone: initial,
    otp: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ type: "", message: "" });
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Reset Password • OTP Auth";
  }, []);

  // ✅ Show toast & auto-hide after 3 seconds
  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast({ type: "", message: "" }), 3000);
  };

  const resetPassword = async (form) => {
    try {
      setLoading(true);
      const { data } = await api.post("/auth/reset-password", form);
      showToast("success", data.message || "Password reset successfully!");
      setTimeout(() => navigate("/login"), 2500);
    } catch (error) {
      console.log(error);
      showToast(
        "error",
        error?.response?.data?.message || "Failed to reset password"
      );
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    await resetPassword(form);
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-white px-4 relative">
      {/* ✅ Animated Toast Notification */}
      <AnimatePresence>
        {toast.message && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.3 }}
            className={`fixed top-5 z-50 left-1/2 transform -translate-x-1/2 px-5 py-3 rounded-xl shadow-lg flex items-center gap-3 text-white font-medium text-base ${
              toast.type === "success"
                ? "bg-green-500"
                : "bg-red-500"
            }`}
          >
            {toast.type === "success" ? (
              <FiCheckCircle size={22} />
            ) : (
              <FiXCircle size={22} />
            )}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-100"
      >
        {/* Heading */}
        <h2 className="text-4xl font-extrabold text-center text-gray-800">
          Reset Password 🔑
        </h2>
        <p className="text-gray-500 text-center mt-2 text-base font-medium">
          Enter your details below to reset your password
        </p>

        {/* Form */}
        <form className="mt-6 space-y-5" onSubmit={onSubmit}>
          {/* Email or Phone */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Email or Phone
            </label>
            <input
              type="text"
              placeholder="Enter your email or phone"
              className="w-full p-3 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 outline-none border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition text-base shadow-sm"
              value={form.email_or_phone}
              onChange={(e) =>
                setForm({ ...form, email_or_phone: e.target.value })
              }
              required
            />
          </div>

          {/* OTP */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              OTP
            </label>
            <input
              type="text"
              placeholder="123456"
              className="w-full p-3 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 outline-none border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition text-base shadow-sm"
              value={form.otp}
              onChange={(e) => setForm({ ...form, otp: e.target.value })}
              required
            />
          </div>

          {/* New Password */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              New Password
            </label>
            <input
              type="password"
              placeholder="Enter your new password"
              className="w-full p-3 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 outline-none border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition text-base shadow-sm"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              required
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-3 rounded-xl shadow-lg hover:shadow-xl hover:opacity-95 transition font-semibold text-lg disabled:opacity-60"
          >
            <FiRefreshCw size={22} className={loading ? "animate-spin" : ""} />
            {loading ? "Updating..." : "Update Password"}
          </motion.button>
        </form>

        {/* Back to Login */}
        <div className="text-center mt-6">
          <Link
            to="/login"
            className="text-indigo-600 hover:underline font-semibold"
          >
            ← Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
