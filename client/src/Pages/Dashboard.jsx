import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api/api";
import Navbar from "../components/Navbar";
import GoalProgressChart from "../components/GoalProgressChart";
import CalendarView from "../components/CalendarView";
import heroWorkout from "../assets/workout-card.jpg";



function Dashboard() {
  const navigate = useNavigate();
  const [workouts, setWorkouts] = useState([]);

  console.log("📋 Dashboard workouts state:", workouts);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);

  const location = useLocation();  
  
//the avatar state stores the user's profile picture URL retrieved from local storage
  const [avatar, setAvatar] = useState(
    localStorage.getItem("profilePic")
  );

  useEffect(() => {
    // 🔁 runs every time route changes
    setAvatar(localStorage.getItem("profilePic"));
  }, [location.pathname]);


  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  // Convert date object → YYYY-MM-DD string
  const formatDate = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;

// ---------------- FETCH WORKOUTS ----------------
  const fetchWorkouts = async () => {
    try {
      const res = await API.get("/workouts"); 
      setLoading(true);
      // ✅ token automatically attached by interceptor

      const sorted = res.data.sort((a, b) =>
        a.date < b.date ? 1 : -1
      );
      
      setWorkouts(sorted);
    } catch (err) {
      console.error("Error fetching workouts:", err);
    } finally {
      setLoading(false);
    }
  };

// ---------------- STREAK ----------------
  function getStreak(workouts) {
    if (workouts.length === 0) return 0;

    const dates = new Set(workouts.map((w) => w.date));
    let streak = 0;
    let current = new Date();

    while (dates.has(formatDate(current))) {
      streak++;
      current.setDate(current.getDate() - 1);
    }

    return streak;
  }

  const streak = getStreak(workouts);

  // ---------------- EDIT / DELETE ----------------
  const handleEdit = (workout) => {
    navigate("/create-workout", { state: { workoutToEdit: workout } });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this workout?")) return;

    try {
      const token = localStorage.getItem("accessToken");

      await API.delete(`/workouts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setWorkouts((prev) => prev.filter((w) => w._id !== id));
    } catch {
      alert("Failed to delete");
    }
  };

// ---------------- INITIAL LOAD ----------------
  useEffect(() => {
    fetchWorkouts();
  }, []);
  console.log("📋 Dashboard workouts:", workouts);
// ---------------- FILTERED WORKOUTS ----------------
  const selectedDateStr = selectedDate ? formatDate(selectedDate) : null;

  const filteredWorkouts = selectedDateStr
    ? workouts.filter((w) => w.date === selectedDateStr)
    : workouts;

  // ---------------- WEEK RANGE ----------------
  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 6);

  // ---------------- BUILD DATE → COUNT MAP ----------------
  const map = {};

  workouts.forEach((w) => {
    if (!map[w.date]) {
      map[w.date] = 1;
    } else {
      map[w.date]++;
    }
  });

  // ---------------- CHART DATA (🔥 THIS FIXES GRAPH) ----------------
  const chartData = Object.keys(map)
    .filter((date) => {
      const d = new Date(date + "T00:00:00");
      return d >= sevenDaysAgo && d <= today;
    })
    .map((date) => ({
      date,
      count: map[date],
    }));

  // ---------------- WEEKLY COUNT ----------------
  const thisWeekCount = workouts.filter((w) => {
    const d = new Date(w.date + "T00:00:00");
    return d >= sevenDaysAgo && d <= today;
  }).length;

// ---------------- DASHBOARD STATS ----------------

    // 1️⃣ Total steps
  const totalSteps = workouts.reduce((sum, workout) => {
  workout.exercises.forEach((ex) => {
      if (ex.steps) sum += ex.steps;
  });
  return sum;
  }, 0);

  // 2️⃣ Calories estimation (simple logic)
  const totalCalories = workouts.reduce((sum, workout) => {
  workout.exercises.forEach((ex) => {
      if (ex.distance) sum += ex.distance * 60; // running ~60 kcal/km
      if (ex.duration) sum += ex.duration * 8; // cycling ~8 kcal/min
      if (ex.sets && ex.reps) sum += ex.sets * ex.reps * 0.5; // strength
  });
  return Math.round(sum);
  }, 0);

  // 3️⃣ Workouts this week
  const workoutsThisWeek = workouts.filter((w) => {
  const workoutDate = new Date(w.date + "T00:00:00");
  const today = new Date();
  const weekAgo = new Date();
  weekAgo.setDate(today.getDate() - 7);
  return workoutDate >= weekAgo;
  }).length;


 return (
  <div className="h-screen bg-sky-50 flex overflow-y-auto">

    {/* SIDEBAR */}
    <Navbar /> 

    {/* MAIN CONTENT */}
    <div className="flex-1 min-w-0 px-6 py-1 space-y-10">

{/* HEADER */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 -mx-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* LEFT */}
          <div>
            <h1 className="text-3xl font-light text-gray-900">
              {getGreeting()}{" "}
              <span className="inline-block animate-wave">👋</span>
            </h1>
            <p className="text-sm text-gray-500">
              Train hard, turn up, run your best!
            </p>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-5">
            <button className="w-10 h-10 rounded-full bg-white shadow-sm hover:shadow transition flex items-center justify-center">
              🔔
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="flex items-center gap-3 bg-white px-3 py-2 rounded-xl shadow-sm hover:shadow transition"
            >
              <img
                src={
                  avatar ||
                  "https://ui-avatars.com/api/?name=" +
                    localStorage.getItem("userName")
                }
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border"
              />


              <div className="text-left">
                <p className="text-sm font-medium text-gray-800">
                  {localStorage.getItem("userName") || "User"}
                </p>
                <p className="text-xs text-gray-400">
                  View profile
                </p>
              </div>
            </button>
          </div>

        </div>
      </div>

  {/* TOP SECTION: STATS + HERO */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

        {/* LEFT: COMPACT STATS */}
        <div className="grid grid-cols-2 gap-4">
          <DashboardStatCard
            label="Active steps"
            value={totalSteps.toLocaleString()}
            icon="👟"
            accent="bg-green-50"
            text="text-green-900"
          />

          <DashboardStatCard
            label="Workouts this week"
            value={workoutsThisWeek}
            icon="📅"
            accent="bg-green-50"
            text="text-green-900"
          />

          <DashboardStatCard
            label="Calories burned"
            value={`${totalCalories} kcal`}
            icon="🔥"
            accent="bg-green-50"
            text="text-green-900"
          />

          <DashboardStatCard
            label="Current streak"
            value={`${streak} days`}
            icon="⚡"
            accent="bg-green-50"
            text="text-green-900"
          />
        </div>

        {/* RIGHT: HERO / PROMO CARD */}
        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden shadow-sm border border-gray-100 bg-black">

          {/* Background image */}
          <img
            src={heroWorkout}
            alt="Workout"
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />


          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Content */}
          <div className="relative z-10 p-8 h-full flex flex-col justify-between text-white">
            <div>
              <p className="text-sm uppercase tracking-wide opacity-80">
                Your home workout
              </p>
              <h2 className="text-3xl font-semibold mt-2">
                Starts Here 💪
              </h2>
              <p className="mt-3 text-sm opacity-90 max-w-md">
                Personalized programs to keep you consistent, strong, and motivated.
              </p>
            </div>

            <button className="self-start bg-white text-gray-900 px-6 py-3 rounded-full font-medium hover:scale-105 transition">
              Get started →
            </button>
          </div>
        </div>
      </div>

  {/* MAIN GRID BELOW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">

        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">

          {/* GOAL PROGRESS */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Goal Progress
                </h2>
                <p className="text-sm text-gray-500">
                  Weekly workout activity
                </p>
              </div>

              <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                This week
              </span>
            </div>

            <div className="h-56 flex items-center justify-center">
              {workouts.length === 0 ? (
                <p className="text-gray-400 text-sm">
                  No workout data yet
                </p>
              ) : (
                <GoalProgressChart workouts={workouts} />
              )}
            </div>
          </div>

          {/* RECENT WORKOUTS */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-5">
              Recent Workouts
            </h2>

            <div className="space-y-4">
              {filteredWorkouts.slice(0, 3).map((w) => (
                <div
                  key={w._id}
                  className="flex justify-between items-center border-b border-gray-100 pb-4 last:border-none"
                >
                  <div>
                    <p className="font-medium text-gray-700">{w.name}</p>
                    <p className="text-xs text-gray-400">{w.date}</p>
                  </div>

                  <div className="flex gap-4 text-sm">
                    <button
                      onClick={() => handleEdit(w)}
                      className="text-indigo-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(w._id)}
                      className="text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {filteredWorkouts.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-6">
                  No workouts yet — start logging 💪
                </p>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Calendar
            </h2>

            <CalendarView
              workouts={workouts}
              onDateChange={(date) => setSelectedDate(date)}
            />
          </div>
        </div>
      </div>
    </div>
    {
      selectedDate && (
      alert(selectedDate.toDateString())
      )
    }
  </div>    
);
}
function DashboardCard({ title, value, bg }) {
  return (
    <div className={`${bg} rounded-2xl p-5 shadow-sm hover:shadow-md transition`}>
      <p className="text-sm text-gray-500">
        {title}
      </p>
      <h2 className="text-2xl font-bold text-gray-800 mt-2">
        {value}
      </h2>
    </div>
  );
}

//this style represents a waving hand animation using keyframes in CSS
    <style>
    {`
    @keyframes wave {
    0% { transform: rotate(0deg); }
    20% { transform: rotate(20deg); }
    40% { transform: rotate(-10deg); }
    60% { transform: rotate(20deg); }
    80% { transform: rotate(-5deg); }
    100% { transform: rotate(0deg); }
    }
    .animate-wave {
    animation: wave 1.5s infinite;
    transform-origin: 70% 70%;
    }
    `}
    </style>

//this function represents a statistic card on the dashboard, displaying a label, value, and an icon with customizable background and accent colors 
    function DashboardStatCard({ label, value, icon, accent, text }) {
  return (
         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100
                    hover:shadow-md transition flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className={`mt-2 text-2xl font-semibold ${text}`}>
          {value}
        </p>
      </div>

      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center
                    text-2xl ${accent}`}
      >
        {icon}
      </div>
    </div>
  );
}
export default Dashboard;
