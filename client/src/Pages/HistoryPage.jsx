import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom"; 
import API from "../api/api";
import Navbar from "../components/Navbar"; 
import CalendarView from "../components/CalendarView";
import GoalProgressChart from "../components/GoalProgressChart";


function HistoryPage() {
  const navigate = useNavigate();
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [message, setMessage] = useState(null);

  // Fetch workouts
  const fetchWorkouts = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await API.get("/workouts", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Sort by date string (YYYY-MM-DD)
      const sorted = res.data.sort((a, b) => (a.date < b.date ? 1 : -1));
      setWorkouts(sorted);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching workouts:", err);
      setLoading(false);
    }
  };

  const handleEdit = (workout) => {
    navigate("/create-workout", { state: { workoutToEdit: workout } });
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("accessToken");
      await API.delete(`/workouts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setWorkouts(workouts.filter((w) => w._id !== id));
      setMessage("Workout deleted.");
      setTimeout(() => setMessage(null), 2000);
    } catch (err) {
      setMessage("Failed to delete.");
      setTimeout(() => setMessage(null), 2000);
    }
  };

  useEffect(() => {
    fetchWorkouts();
  }, []);

  // Selected date → YYYY-MM-DD
  const selectedDateStr = selectedDate
    ? selectedDate.toISOString().split("T")[0]
    : null;

  const filteredWorkouts = selectedDateStr
    ? workouts.filter((w) => w.date === selectedDateStr)
    : workouts;

  return (
    <div className="dashboard-layout">
      <Navbar />

      <main className="main-content">
        <div className="content-card">

          {/* Header */}
          <div className="page-header-row">
            {message && <div className="notice-banner">{message}</div>}

            <h1 className="page-title">
              {selectedDate
                ? selectedDate.toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                  })
                : "My Workout Log"}
            </h1>

            <Link to="/create-workout" className="btn-record">
              + Record Workout
            </Link>
          </div>

          {/* Calendar */}
          {!loading && (
            <div style={{ marginBottom: "30px" }}>
              <CalendarView
                workouts={workouts}
                onDateChange={setSelectedDate}
              />
              <GoalProgressChart workouts={workouts} />


              {selectedDate && (
                <button
                  className="btn-record selected-add-btn"
                  onClick={() =>
                    navigate("/create-workout", {
                      state: {
                        prefillDate: selectedDate
                          .toISOString()
                          .split("T")[0],
                      },
                    })
                  }
                  style={{ marginBottom: "20px" }}
                >
                  + Add Workout on {selectedDate.toLocaleDateString()}
                </button>
              )}
            </div>
          )}

          {/* Section title */}
          <div className="section-header">
            <h2 className="section-title">
              {selectedDate
                ? `Workouts on ${selectedDate.toLocaleDateString()}`
                : "All History"}
            </h2>

            {selectedDate && (
              <button
                className="btn-show-all"
                onClick={() => setSelectedDate(null)}
              >
                Show All
              </button>
            )}
          </div>

          {/* Workout list */}
          {loading ? (
            <p>Loading...</p>
          ) : filteredWorkouts.length === 0 ? (
            <div className="empty-state">
              <p>
                {selectedDate
                  ? "No workouts found on this day."
                  : "No workouts recorded yet."}
              </p>
            </div>
          ) : (
            <div className="workout-grid">
              {filteredWorkouts.map((w) => (
                <div key={w._id} className="workout-card">

                  <div className="card-header">
                    <h3>{w.name}</h3>
                    <span className="workout-date">{w.date}</span>
                  </div>

                  {w.description && (
                    <p className="workout-desc">{w.description}</p>
                  )}

                  <div className="exercise-list">
                    {w.exercises.map((ex, idx) => (
                      <div key={idx} className="exercise-item">
                        <span className="ex-name">{ex.name}</span>
                        <span className="ex-detail">
                          {ex.sets && `${ex.sets}x${ex.reps}`}
                          {ex.weight && ` (${ex.weight}kg)`}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="card-actions" style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => handleEdit(w)}
                      className="btn edit"
                    >
                      Edit
                    </button>

                    <button
                      className={
                        confirmDelete === w._id
                          ? "delete-confirm"
                          : "delete-button"
                      }
                      onClick={() => {
                        if (confirmDelete !== w._id) {
                          setConfirmDelete(w._id);
                          setTimeout(() => setConfirmDelete(null), 3000);
                          return;
                        }
                        handleDelete(w._id);
                        setConfirmDelete(null);
                      }}
                    >
                      {confirmDelete === w._id ? "Confirm?" : "Delete"}
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default HistoryPage;
