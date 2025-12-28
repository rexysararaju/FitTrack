import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuUser,
  LuHistory,
  LuTrendingUp,
  LuUsers,
  LuLogOut,
} from "react-icons/lu";

import logo from "../assets/logoWhite.png";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem("role");

  //this handlelogout function clears user data from local storage and redirects to the login page
  const handleLogout = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("role");
  localStorage.removeItem("userName");
  localStorage.removeItem("profilePic");

  navigate("/login", { replace: true });
};

  const linkClass = (path) =>
  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
   ${
     location.pathname === path
       ? "bg-emerald-900 text-white shadow-sm"
       : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-900"
   }`;

return (
  <aside className="w-64 min-h-screen bg-white border-r border-gray-100 flex flex-col">

    {/* LOGO */}
    <div className="px-6 py-6 flex items-center gap-3">
      <img
        src={logo}
        alt="Logo"
        className="w-9 h-9 object-contain"
      />
      <span className="text-lg font-semibold text-gray-900">
        FITORY
      </span>
    </div>

    {/* NAV LINKS */}
    <nav className="flex-1 px-3 space-y-1">
      <Link
        to="/dashboard"
        className={linkClass("/dashboard")}
      >
        <LuLayoutDashboard size={18} />
        <span>Dashboard</span>
      </Link>

      <Link
        to="/profile"
        className={linkClass("/profile")}
      >
        <LuUser size={18} />
        <span>My Profile</span>
      </Link>

      <Link
        to="/history"
        className={linkClass("/history")}
      >
        <LuHistory size={18} />
        <span>History</span>
      </Link>

      <Link
        to="/progress"
        className={linkClass("/progress")}
      >
        <LuTrendingUp size={18} />
        <span>Progress</span>
      </Link>

      <Link
        to="/create-workout"
        className={linkClass("/create-workout")}
      >
        <LuUsers size={18} />
        <span>Workouts</span>
      </Link>

      {role === "admin" && (
        <Link
          to="/users"
          className={linkClass("/users")}
        >
          <LuUsers size={18} />
          <span>Users</span>
        </Link>
      )}
    </nav>

    {/* PREMIUM CARD */}
    <div className="mx-4 mb-4 p-4 rounded-xl bg-green-50 border border-green-100 text-center">
      <p className="text-sm font-medium text-green-900">
        Get Premium Now!
      </p>
      <p className="text-xs text-green-700 mt-1">
        Unlock advanced features
      </p>
      <button className="mt-3 w-full bg-green-700 text-white text-sm py-2 rounded-lg hover:bg-green-800 transition">
        Subscribe
      </button>
    </div>

    {/* LOGOUT */}
    <div className="p-4 border-t border-gray-100">
      <button
        onClick={handleLogout}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-gray-100 transition"
      >
        <LuLogOut size={18} />
        Logout
      </button>
    </div>

  </aside>
);


}

export default Navbar;
