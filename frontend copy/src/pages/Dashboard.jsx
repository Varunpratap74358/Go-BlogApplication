import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { motion } from "framer-motion";
import api from "../services/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    api.get("/blogs?limit=1000").then((res) => {
      setBlogs(res.data.data.filter((b) => b.author_id === user?.id));
    });
  }, [user]);

  return (
    <div className="min-h-screen mt-16 bg-gray-50 px-4 py-10">
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-gray-800 text-center mb-10"
      >
        📚 My Blogs
      </motion.h2>

      {/* If no blogs */}
      {blogs.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-gray-500 text-center text-lg"
        >
          You haven't written any blogs yet.
        </motion.p>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">
          {blogs.map((b, index) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white shadow-[0_8px_35px_rgba(0,0,0,0.3)] rounded-2xl p-6 border border-gray-100 transition-all duration-300"
            >
              {/* Blog Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {b.title}
              </h3>

              {/* Blog Content Preview */}
              <p className="text-gray-600 text-base leading-relaxed mb-5">
                {b.content.length > 140
                  ? b.content.slice(0, 140) + "..."
                  : b.content}
              </p>

              {/* Buttons */}
              <div className="flex items-center gap-4">
                {/* Open Button */}
                <Link
                  to={`/blogs/${b.id}`}
                  className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow-md 
                             hover:bg-indigo-700 hover:shadow-[0_6px_20px_rgba(79,70,229,0.6)]
                             transition-all duration-300 ease-in-out"
                >
                  <span className="text-white">🔍 Open</span>
                </Link>

                {/* Edit Button */}
                <Link
                  to={`/edit/${b.id}`}
                  className="px-5 py-2 rounded-lg bg-green-600 text-white font-medium shadow-md 
                             hover:bg-green-700 hover:shadow-[0_6px_20px_rgba(34,197,94,0.6)]
                             transition-all duration-300 ease-in-out"
                >
                  <span className="text-white">✏️ Edit</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
