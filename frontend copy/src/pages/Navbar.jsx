import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Menu, X, ChevronDown } from "lucide-react"; // Icons

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <nav className="bg-white shadow-lg fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Brand Logo */}
          <Link
            to="/"
            className="text-2xl font-extrabold text-blue-600 hover:text-blue-700 transition duration-300"
          >
            BlogApp
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium"
            >
              Home
            </Link>
            {user && (
              <Link
                to="/create"
                className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium"
              >
                Create Blog
              </Link>
            )}
            {user && (
              <Link
                to="/dashboard"
                className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium"
              >
                My Blogs
              </Link>
            )}

            {/* Profile Dropdown */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileMenu(!profileMenu)}
                  className="flex items-center space-x-2 bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200 transition duration-200 shadow-sm"
                >
                  <img
                    src={`https://ui-avatars.com/api/?name=${user.first_name}+${user.last_name}&background=0D8ABC&color=fff`}
                    alt="avatar"
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-gray-700 font-medium">
                    {user.first_name}
                  </span>
                  <ChevronDown size={16} className="text-gray-600" />
                </button>

                {/* Dropdown Menu */}
                {profileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-lg shadow-xl animate-fade-in">
                    <Link
                      to="/profile"
                      onClick={() => setProfileMenu(false)}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow transition duration-300"
                >
                  <span className="text-white">Login</span>
                </Link>
                <Link
                  to="/register"
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg shadow transition duration-300"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none transition duration-300"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl border-t border-gray-100 animate-slide-down">
          <div className="flex flex-col px-4 pt-3 pb-4 space-y-3">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="text-gray-700 hover:text-blue-600 transition font-medium"
            >
              Home
            </Link>
            {user && (
              <Link
                to="/create"
                onClick={() => setIsOpen(false)}
                className="text-gray-700 hover:text-blue-600 transition font-medium"
              >
                Create
              </Link>
            )}
            {user && (
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="text-gray-700 hover:text-blue-600 transition font-medium"
              >
                My Blogs
              </Link>
            )}
            {user && (
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="text-gray-700 hover:text-blue-600 transition font-medium"
              >
                Profile
              </Link>
            )}
            {!user && (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow transition duration-300 text-center"
              >
                Login
              </Link>
            )}
            {!user && (
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg shadow transition duration-300 text-center"
              >
                Register
              </Link>
            )}
            {user && (
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow transition duration-300"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
