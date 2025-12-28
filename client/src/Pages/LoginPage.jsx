import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";

import logo from "../assets/logo1.png";
import fitnessImg from "../assets/loginFitness.jpg";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await API.post("/auth/login", { email, password });

    // ✅ ONLY store access token
    localStorage.setItem("accessToken", res.data.accessToken);

    // Optional: save role
    localStorage.setItem("role", res.data.user.role);

    navigate("/dashboard");
  } catch (err) {
    const data = err.response?.data;

    if (data?.errors && Array.isArray(data.errors)) {
      setError(data.errors[0]);
      return;
    }

    if (data?.message) {
      setError(data.message);
      return;
    }

    setError("Something went wrong. Please try again.");
  }
};


  return (
  <div className="min-h-screen bg-pink-50 flex items-center justify-center px-10 py-10">
    {/* OUTER GRADIENT FRAME */}
    <div className="w-full max-w-6xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[6px] rounded-[40px]">
      {/* INNER WHITE CARD */}
      <div className="bg-white rounded-[32px] overflow-hidden grid grid-cols-1 md:grid-cols-[42%_58%]">

        {/* LEFT – LOGIN FORM */}
        <div className="p-12 flex flex-col justify-center bg-gradient-to-br from-white to-purple-50">
          <div className="mb-10">
           <div className="mb-10 flex items-center gap-3">
            <img
              src={logo}
              alt="Trainity logo"
              className="w-10 h-10 rounded-md"
            />

            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Trainity
              </h1>
              <p className="text-sm text-gray-500">
                Smart fitness & workout tracking
              </p>
            </div>
          </div>
          </div>

          <h2 className="text-xl font-semibold text-gray-700 mb-6">
            Log in
          </h2>

          <form onSubmit={handleLogin} className="space-y-6">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <div className="flex items-center justify-between text-sm text-gray-500">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-purple-500" />
                Keep me logged in
              </label>
              <span className="hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-black text-white py-4 rounded-xl text-base font-medium hover:bg-gray-900 transition"
            >
              Log in
            </button>
          </form>

          <p className="text-sm text-gray-500 mt-6 text-center">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="text-purple-600 font-medium hover:underline"
            >
              Register
            </Link>
          </p>

          <div className="text-xs text-gray-400 mt-12 text-center">
            Terms of Use · Privacy Policy
          </div>
        </div>

        {/* RIGHT – IMAGE */}
        <div className="hidden md:block relative">
          <img
            src={fitnessImg}
            alt="Fitness"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  </div>
);

}

export default LoginPage;