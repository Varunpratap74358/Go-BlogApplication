import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function VerifyOtp() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const params = new URLSearchParams(location.search);
  const initial = useMemo(() => params.get("email_or_phone") || "", [location.search]);
  const [form, setForm] = useState({ email_or_phone: initial, otp: "" });

  useEffect(() => {
    document.title = "Verify OTP • OTP Auth";
  }, []);

  const verifyOtp = async (form) => {
    try {
      setLoading(true);
      const { data } = await api.post("/auth/verify-otp", form);
      alert(data.message);
      navigate("/login");
      setLoading(false);
    } catch (error) {
      alert(error?.response?.data?.message || "Failed to verify OTP");
      console.log(error);
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    verifyOtp(form);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-8 transition-all duration-300 hover:shadow-2xl">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">
          Verify OTP
        </h2>
        <p className="text-gray-500 text-center text-sm mb-6">
          Enter the 6-digit code sent to your email or phone.
        </p>

        {/* Form */}
        <form className="space-y-5" onSubmit={onSubmit}>
          {/* Email or Phone */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Email or Phone
            </label>
            <input
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none text-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300"
              value={form.email_or_phone}
              onChange={(e) => setForm({ ...form, email_or_phone: e.target.value })}
              placeholder="Enter your email or phone"
              required
            />
          </div>

          {/* OTP */}
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              OTP
            </label>
            <input
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none text-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300"
              value={form.otp}
              onChange={(e) => setForm({ ...form, otp: e.target.value })}
              placeholder="123456"
              maxLength={6}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition-all duration-300 disabled:bg-indigo-400"
          >
            {loading ? "Verifying..." : "Verify"}
          </button>
        </form>

        {/* Back to login */}
        <div className="mt-5 text-center">
          <Link
            className="text-indigo-600 font-medium hover:underline"
            to="/login"
          >
            ← Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}
