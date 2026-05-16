import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { motion } from "framer-motion";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Add Skill", path: "/add-skill" },
    { name: "Search Users", path: "/search" },
    { name: "Tasks", path: "/tasks" },
  ];

  // ✅ Common Logout Function (FIXED)
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0b1120]/80 backdrop-blur-xl border-b border-white/10 shadow-lg">
      
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <motion.div whileHover={{ scale: 1.03 }}>
          <Link to="/dashboard" className="text-2xl md:text-3xl font-bold text-white tracking-wide">
            Skill<span className="text-indigo-400">Exchange</span>
          </Link>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const active = location.pathname === link.path;

            return (
              <Link key={link.name} to={link.path}>
                <motion.div
                  whileHover={{ y: -2 }}
                  className={`relative text-sm font-medium transition-all ${
                    active ? "text-white" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}

                  {active && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute left-0 -bottom-2 h-[2px] w-full bg-indigo-400 rounded-full"
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}

          {/* ✅ Logout (FIXED) */}
          {currentUser && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleLogout}
              className="px-5 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium shadow-md transition-all"
            >
              Logout
            </motion.button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-white">
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0b1120]/95 backdrop-blur-xl border-t border-white/10 px-6 py-4 space-y-4">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className="block text-gray-300 hover:text-white transition-all"
            >
              {link.name}
            </Link>
          ))}

          {/* ✅ Logout (FIXED) */}
          {currentUser && (
            <button
              type="button"
              onClick={handleLogout}
              className="w-full py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}