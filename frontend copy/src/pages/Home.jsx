import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const [data, setData] = useState({
    data: [],
    total: 0,
    page: 1,
    limit: 10,
    likes: {},
    likedByUser: {}, // ✅ add this
  });
  const [sp, setSp] = useSearchParams();
  const page = Number(sp.get("page") || 1);
  const { token,user } = useAuth();

  useEffect(() => {
    api.get(`/blogs?page=${page}&limit=6`).then((res) => setData(res.data));
  }, [page]);

  const totalPages = Math.ceil(data.total / data.limit) || 1;

  const listVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, ease: "easeOut" },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  // ✅ Get logged-in user data
  const loggedInUser = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="pt-20 px-4 sm:px-6 lg:px-8 bg-gray-50 min-h-screen">
      <motion.h2
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8"
      >
        ✍️ Latest Blogs
      </motion.h2>

      <motion.div
        className="max-w-3xl mx-auto space-y-6"
        variants={listVariants}
        initial="hidden"
        animate="show"
      >
        {data.data.map((b) => {
          const isLiked =
            loggedInUser && data.likedByUser[b.id]?.includes(loggedInUser.id);

          return (
            <motion.article
              key={b.id}
              variants={cardVariants}
              whileHover={{
                y: -2,
                scale: 1.005,
              }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.10)] transition-shadow duration-300"
            >
              {/* Title + Likes */}
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 leading-snug">
                  {b.title}
                </h3>

                {/* ✅ Like badge with dynamic color */}
                <span
                  className={`shrink-0 px-3 py-1 rounded-full text-sm font-medium shadow-sm border ${
                    b?.liked_by.includes(user?.id)
                      ? "bg-red-500 text-white border-red-500"
                      : "bg-white text-red-500 border-red-200"
                  }`}
                >
                  ❤ {data.likes[b.id] || 0}
                </span>
              </div>

              {/* Author & Date */}
              <p className="mt-2 text-sm text-gray-500">
                By{" "} 
                <span className="font-medium text-gray-700">
                  {b.author?.first_name} {b.author?.last_name}
                </span>
                {b.created_at ? (
                  <> • {new Date(b.created_at).toLocaleDateString()}</>
                ) : null}
              </p>

              {/* Preview */}
              <p className="mt-4 text-gray-700 leading-relaxed">
                {b.content.slice(0, 180)}
                {b.content.length > 180 ? "..." : ""}
              </p>

              {/* Read More */}
              <motion.div
                className="mt-5"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <Link
                  to={`/blogs/${b.id}`}
                  className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-indigo-500/20 ring-1 ring-indigo-500/30 transition-all duration-300 hover:shadow-indigo-500/40"
                >
                  <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"></span>
                  <span className="relative tracking-wide text-white">
                    Read More <span aria-hidden>→</span>
                  </span>
                </Link>
              </motion.div>
            </motion.article>
          );
        })}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="max-w-3xl mx-auto flex justify-center items-center gap-4 mt-10">
          <motion.button
            disabled={page <= 1}
            onClick={() => setSp({ page: String(page - 1) })}
            whileHover={page > 1 ? { scale: 1.04, y: -1 } : {}}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className={`px-5 py-2 rounded-xl font-medium text-white shadow-md transition-all ${
              page <= 1
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-400/40"
            }`}
          >
            ← Prev
          </motion.button>

          <span className="px-5 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 font-semibold shadow-sm">
            Page {page} / {totalPages}
          </span>

          <motion.button
            disabled={page >= totalPages}
            onClick={() => setSp({ page: String(page + 1) })}
            whileHover={page < totalPages ? { scale: 1.04, y: -1 } : {}}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className={`px-5 py-2 rounded-xl font-medium text-white shadow-md transition-all ${
              page >= totalPages
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-400/40"
            }`}
          >
            Next →
          </motion.button>
        </div>
      )}
    </div>
  );
}
