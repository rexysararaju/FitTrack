import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api/api";
import Navbar from "../components/Navbar";
import backgroundImg from "../assets/background.jpg";

function WorkoutForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const prefillDate = location.state?.prefillDate || "";

  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(prefillDate);

  const [exercises, setExercises] = useState([
    {
      name: "",
      type: "",
      sets: null,
      reps: null,
      weight: null,
      duration: null,
      distance: null,
      steps: null,
    },
  ]);

  /* ---------------- PREFILL (EDIT MODE) ---------------- */
  useEffect(() => {
    if (location.state?.workoutToEdit) {
      const workout = location.state.workoutToEdit;
      setEditingId(workout._id);
      setName(workout.name);
      setDescription(workout.description || "");
      setDate(workout.date);

      // restore exercises with UI type inference
      const restored = workout.exercises.map((ex) => {
        let type = "custom";
        if (ex.sets || ex.reps || ex.weight) type = "strength";
        else if (ex.steps) type = "walking";
        else if (ex.distance) type = "running";
        else if (ex.duration) type = "cycling";

        return { ...ex, type };
      });

      setExercises(restored);
    }
  }, [location.state]);

  /* ---------------- HELPERS ---------------- */
  const handleExerciseChange = (index, field, value) => {
    setExercises((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleTypeChange = (index, type) => {
    setExercises((prev) => {
      const updated = [...prev];
      updated[index] = {
        name:
          type === "walking"
            ? "Walking"
            : type === "running"
            ? "Running"
            : type === "cycling"
            ? "Cycling"
            : "",
        type,
        sets: null,
        reps: null,
        weight: null,
        duration: null,
        distance: null,
        steps: null,
      };
      return updated;
    });
  };

  const addExerciseField = () =>
    setExercises((prev) => [
      ...prev,
      {
        name: "",
        type: "",
        sets: null,
        reps: null,
        weight: null,
        duration: null,
        distance: null,
        steps: null,
      },
    ]);

  const removeExerciseField = (index) =>
    setExercises((prev) => prev.filter((_, i) => i !== index));

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    const cleanedExercises = exercises.map(({ type, ...ex }) => ({
      name: ex.name,
      sets: ex.sets ? Number(ex.sets) : null,
      reps: ex.reps ? Number(ex.reps) : null,
      weight: ex.weight ? Number(ex.weight) : null,
      duration: ex.duration ? Number(ex.duration) : null,
      distance: ex.distance ? Number(ex.distance) : null,
      steps: ex.steps ? Number(ex.steps) : null,
    }));

    const payload = {
      name,
      description,
      date,
      exercises: cleanedExercises,
    };

    if (editingId) {
      await API.put(`/workouts/${editingId}`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {
      await API.post("/workouts", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }

    navigate("/dashboard");
  } catch (err) {
    console.error("Save workout failed:", err);
    alert("Failed to save workout");
  }
};

  /* ---------------- UI ---------------- */
return (
  <div className="min-h-screen bg-gray-100 flex">
    <Navbar />

    <div className="flex-1 min-w-0 overflow-y-auto">
      {/* HERO */}
      <div className="relative h-44 rounded-b-3xl overflow-hidden mx-6 mt-4">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${backgroundImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center justify-between text-white">
          <div>
            <h1 className="text-2xl font-semibold">
              {editingId ? "Edit Workout" : "Create Workout"}
            </h1>
            <p className="text-sm opacity-90">
              Log your workout details below
            </p>
          </div>

          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-3 hover:opacity-90 transition"
          >
            <div className="text-right leading-tight">
              <p className="text-sm font-medium">
                Hi, {localStorage.getItem("userName") || "User"}
              </p>
              <p className="text-xs opacity-80">View profile</p>
            </div>
            <img
              src={
                localStorage.getItem("profilePic") ||
                `https://ui-avatars.com/api/?name=${localStorage.getItem(
                  "userName"
                )}`
              }
              alt="Profile"
              className="w-10 h-10 rounded-full border-2 border-white object-cover"
            />
          </button>
        </div>
      </div>

      {/* FORM */}
      <div className="mt-10 px-6 pb-10">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-md p-8">

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* BASIC INFO */}
            <input
              type="text"
              placeholder="Workout Name"
              className="w-full rounded-lg bg-gray-50 px-4 py-3 text-sm
                         border border-gray-200
                         focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200
                         focus:outline-none transition"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <textarea
              rows={3}
              placeholder="Description (optional)"
              className="w-full rounded-lg bg-gray-50 px-4 py-3 text-sm
                         border border-gray-200
                         focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200
                         focus:outline-none transition"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <input
              type="date"
              className="w-full rounded-lg bg-gray-50 px-4 py-3 text-sm
                         border border-gray-200
                         focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200
                         focus:outline-none transition"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            {/* EXERCISES */}
            <h2 className="text-lg font-semibold text-gray-800 pt-4">
              Exercises
            </h2>

            {exercises.map((ex, index) => (
              <div
                key={index}
                className="rounded-xl bg-gray-50 p-6 space-y-4 ring-1 ring-gray-200"
              >
                <select
                  className="w-full rounded-lg bg-white px-4 py-3 text-sm
                             border border-gray-200
                             focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200
                             focus:outline-none transition"
                  value={ex.type}
                  onChange={(e) =>
                    handleTypeChange(index, e.target.value)
                  }
                  required
                >
                  <option value="">Select Exercise</option>
                  <option value="strength">💪 Strength</option>
                  <option value="walking">🚶 Walking</option>
                  <option value="running">🏃 Running</option>
                  <option value="cycling">🚴 Cycling</option>
                  <option value="custom">✏️ Custom</option>
                </select>

                {(ex.type === "strength" || ex.type === "custom") && (
                  <input
                    placeholder="Exercise name"
                    className="w-full rounded-lg bg-white px-4 py-3 text-sm
                               border border-gray-200
                               focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200
                               focus:outline-none transition"
                    value={ex.name}
                    onChange={(e) =>
                      handleExerciseChange(index, "name", e.target.value)
                    }
                    required
                  />
                )}

                {ex.type === "strength" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      placeholder="Sets"
                      type="number"
                      className="rounded-lg bg-white px-3 py-2 text-sm border border-gray-200"
                      onChange={(e) =>
                        handleExerciseChange(index, "sets", e.target.value)
                      }
                    />
                    <input
                      placeholder="Reps"
                      type="number"
                      className="rounded-lg bg-white px-3 py-2 text-sm border border-gray-200"
                      onChange={(e) =>
                        handleExerciseChange(index, "reps", e.target.value)
                      }
                    />
                    <input
                      placeholder="Weight (kg)"
                      type="number"
                      className="rounded-lg bg-white px-3 py-2 text-sm border border-gray-200"
                      onChange={(e) =>
                        handleExerciseChange(index, "weight", e.target.value)
                      }
                    />
                  </div>
                )}

                {ex.type === "walking" && (
                  <input
                    placeholder="Steps"
                    type="number"
                    className="w-full rounded-lg bg-white px-4 py-3 text-sm border border-gray-200"
                    onChange={(e) =>
                      handleExerciseChange(index, "steps", e.target.value)
                    }
                  />
                )}

                {ex.type === "running" && (
                  <input
                    placeholder="Distance (km)"
                    type="number"
                    className="w-full rounded-lg bg-white px-4 py-3 text-sm border border-gray-200"
                    onChange={(e) =>
                      handleExerciseChange(index, "distance", e.target.value)
                    }
                  />
                )}

                {ex.type === "cycling" && (
                  <input
                    placeholder="Duration (min)"
                    type="number"
                    className="w-full rounded-lg bg-white px-4 py-3 text-sm border border-gray-200"
                    onChange={(e) =>
                      handleExerciseChange(index, "duration", e.target.value)
                    }
                  />
                )}

                <button
                  type="button"
                  onClick={() => removeExerciseField(index)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Remove Exercise
                </button>
              </div>
            ))}

            {/* ACTIONS */}
            <div className="flex justify-end gap-4 pt-6">
              <button
                type="button"
                onClick={addExerciseField}
                className="rounded-lg border border-gray-300 px-6 py-2 text-sm hover:bg-gray-100 transition"
              >
                + Add Exercise
              </button>

              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-8 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition shadow"
              >
                {editingId ? "Update Workout" : "Save Workout"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  </div>
);

}

export default WorkoutForm;
