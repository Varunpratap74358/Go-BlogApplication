import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { motion } from "framer-motion";
import api from "../services/api";

export default function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [err, setErr] = useState("");
  const { token } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post(
        "/blogs",
        { title, content },
        { headers: { Authorization: "Bearer " + token } }
      );
      nav("/dashboard");
    } catch (e) {
      setErr(e.response?.data?.error || "Error creating");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-2xl bg-white shadow-[0_8px_40px_rgba(0,0,0,0.25)] rounded-2xl p-8 border border-gray-100"
      >
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-3xl font-bold text-gray-800 text-center mb-6"
        >
          ✍️ Create a New Blog
        </motion.h2>

        {/* Error Box */}
        {err && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="mb-5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl shadow-sm"
          >
            ⚠ {err}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={submit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Blog Title
            </label>
            <input
              type="text"
              placeholder="Enter your blog title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 shadow-sm"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Blog Content
            </label>
            <textarea
              rows="4"
              placeholder="Write your blog content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 shadow-sm resize-none"
            />
          </div>

          {/* Publish Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="w-full bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 text-white font-semibold 
                       py-3 rounded-xl shadow-[0_6px_25px_rgba(79,70,229,0.5)]
                       hover:shadow-[0_8px_35px_rgba(79,70,229,0.7)]
                       transition-all duration-300"
          >
            🚀 Publish Blog
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
