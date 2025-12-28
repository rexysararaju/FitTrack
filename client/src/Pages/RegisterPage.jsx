import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import logo from "../assets/fitory-logo.jpg";
import registerImg from "../assets/register.jpg";


function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await API.post("/auth/register", { name, email, password });

      alert("Account created!");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

return (
  <div className="min-h-screen bg-pink-50 flex items-center justify-center px-10 py-10">
    {/* OUTER GRADIENT FRAME */}
    <div className="w-full max-w-6xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[6px] rounded-[40px]">
      {/* INNER WHITE CARD */}
      <div className="bg-white rounded-[32px] overflow-hidden grid grid-cols-1 md:grid-cols-[42%_58%] h-[620px]">

        {/* LEFT – IMAGE */}
        <div className="hidden md:block relative">
          <img
            src={registerImg}
            alt="Fitness"
            className="absolute inset-0 w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* RIGHT – REGISTER FORM */}
        <div className="p-12 flex flex-col justify-center h-full bg-gradient-to-br from-white to-purple-50">

          {/* BRAND */}
          <div className="mb-8 flex items-center gap-3">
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

          {/* TITLE */}
          <h2 className="text-xl font-semibold text-gray-700 mb-1">
            Create your account
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Start your fitness journey today
          </p>

          {/* FORM */}
          <form onSubmit={handleRegister} className="space-y-4">

            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3
                         focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            {error && (
              <div className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-xl
                         text-base font-medium hover:bg-gray-900 transition"
            >
              Create account
            </button>
          </form>

          {/* FOOTER */}
          <p className="text-sm text-gray-500 mt-6 text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-purple-600 font-medium hover:underline"
            >
              Log in
            </Link>
          </p>

          <div className="text-xs text-gray-400 mt-8 text-center">
            Terms of Use · Privacy Policy
          </div>

        </div>
      </div>
    </div>
  </div>
);

}
export default RegisterPage;