import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function CalendarView({ workouts = [], onDateChange }) {
  const [value, setValue] = useState(new Date());

  // Dates from DB (YYYY-MM-DD)
  const workoutDates = workouts.map((w) => w.date);

  // ✅ FIX: define function BEFORE return
  const handleDateClick = (date) => {
    setValue(date);
    if (onDateChange) {
      onDateChange(date);
    }
  };

  const tileContent = ({ date, view }) => {
    if (view === "month") {
      const localDateString = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

      if (workoutDates.includes(localDateString)) {
        return <div className="dot"></div>;
      }
    }
    return null;
  };

  return (
  <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
      Attendance <span>📅</span>
    </h3>

    {/* Calendar container */}
    <div className="rounded-2xl border border-green-200 bg-green-50/70 p-5">
      <Calendar
        onChange={handleDateClick}
        value={value}
        tileContent={tileContent}
        formatDay={(locale, date) => date.getDate()}
        className="!border-0 w-full text-sm"
      />
    </div>
  </div>
);
}

export default CalendarView;
