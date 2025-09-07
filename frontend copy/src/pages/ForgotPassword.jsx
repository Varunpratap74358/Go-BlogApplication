import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function ForgotPassword() {
  const [email_or_phone, setEmailOrPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, type: "", message: "" });
  const navigate = useNavigate();

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, type: "", message: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const forgotPassword = async (data) => {
    try {
      setLoading(true);
      const { data: response } = await api.post("/auth/forgot-password", data);

      // Show success toast
      setToast({
        show: true,
        type: "success",
        message: response.message || "OTP sent successfully!",
      });

      // Navigate after 1.5 sec
      setTimeout(() => {
        navigate(
          `/reset-password?email_or_phone=${encodeURIComponent(email_or_phone)}`
        );
      }, 1500);
    } catch (error) {
      console.error(error);
      setToast({
        show: true,
        type: "error",
        message: error?.response?.data?.message || "Failed to send OTP",
      });
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    forgotPassword({ email_or_phone });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 px-4">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8 transition-all duration-300 hover:shadow-2xl">
        
        {/* Toast inside card */}
        {toast.show && (
          <div
            className={`absolute left-1/2 transform -translate-x-1/2 top-4
                        max-w-xs w-[90%] text-center px-5 py-3 rounded-lg shadow-xl
                        font-semibold text-white text-sm animate-toast z-20 ${
              toast.type === "success" ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {toast.message}
          </div>
        )}

        {/* Heading */}
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-2 mt-4">
          Forgot Password?
        </h2>
        <p className="text-gray-500 text-center text-sm mb-6">
          We’ll send you an OTP to reset your password.
        </p>

        {/* Form */}
        <form className="space-y-5" onSubmit={onSubmit}>
          {/* Email or Phone */}
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Email or Phone
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300"
              value={email_or_phone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              placeholder="Enter your email or phone"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition-all duration-300 disabled:bg-indigo-400 disabled:cursor-not-allowed"
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>

        {/* Back to login */}
        <div className="mt-6 text-center">
          <Link
            className="text-indigo-600 font-medium hover:underline transition"
            to="/login"
          >
            ← Back to login
          </Link>
        </div>
      </div>

      {/* Toast Animation */}
      <style>{`
        @keyframes toastSlide {
          0% {
            transform: translate(-50%, -30px);
            opacity: 0;
          }
          15% {
            transform: translate(-50%, 0);
            opacity: 1;
          }
          85% {
            transform: translate(-50%, 0);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -30px);
            opacity: 0;
          }
        }
        .animate-toast {
          animation: toastSlide 3s ease forwards;
        }
      `}</style>
    </div>
  );
}
