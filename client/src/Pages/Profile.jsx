import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import API from '../api/api';
//import { LuUser, LuMail, LuCalendar, LuShield } from "react-icons/lu";
import imageCompression from "browser-image-compression";

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState("");
    const [editEmail, setEditEmail] = useState("");

    const [avatar, setAvatar] = useState(null);


//This function handles image upload and compression before sending it to the server
    const handleImageUpload = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      try {
        // 🔽 Compress image BEFORE upload
        const compressedFile = await imageCompression(file, {
          maxSizeMB: 0.3,          // 👈 final size ~300KB
          maxWidthOrHeight: 800,   // keeps good quality
          useWebWorker: true,
        });

        const formData = new FormData();
        formData.append("avatar", compressedFile);

        const token = localStorage.getItem("accessToken");

        const res = await API.put(
          "/users/profile/avatar",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

                // ✅ Save for dashboard header
        localStorage.setItem("profilePic", res.data.profilePic);

        setAvatar(res.data.profilePic);
      } catch (err) {
        console.error("Image upload failed", err);
      }
};


          useEffect(() => {
        const fetchProfile = async () => {
          try {
            const token = localStorage.getItem("accessToken");

            const res = await API.get("/users/profile", {
              headers: { Authorization: `Bearer ${token}` }
            });

            setUser(res.data);
            setEditName(res.data.name);
            setEditEmail(res.data.email);

            // ✅ THIS IS THE KEY LINE
            setAvatar(res.data.profilePic || null);


            // ✅ keep dashboard in sync on refresh
            if (res.data.profilePic) {
              localStorage.setItem("profilePic", res.data.profilePic);
            }

            setLoading(false);
          } catch (err) {
            console.error("Failed to fetch profile", err);
            setLoading(false);
          }
        };

        fetchProfile();
      }, []);


    const handleUpdate = async () => {
        try {
            const token = localStorage.getItem("accessToken");
            const res = await API.put("/users/profile", {
                name: editName,
                email: editEmail
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setUser(res.data);
            setIsEditing(false);
            alert("Profile updated successfully!");
        } catch (err) {
            alert("Failed to update profile");
        }
    };

  return (
    <div className="h-screen bg-sky-50 flex overflow-hidden">
      {/* SIDEBAR */}
      <Navbar />

      {/* RIGHT CONTENT */}
      <div className="flex-1 overflow-y-auto">

          {/* TOP BAR */}
        <div className="bg-white">
          <div className="max-w-7xl mx-auto px-8 py-6 flex items-center">

            {/* LEFT */}
            <div className="flex-1">
              <h1 className="text-2xl font-semibold text-gray-900">
                My Profile
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Manage your personal information
              </p>
            </div>

            {/* RIGHT */}
            <div className="shrink-0">
              <img
                src={
                  avatar ||
                  "https://ui-avatars.com/api/?name=" + user?.name
                }
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border border-gray-200"
              />
            </div>

          </div>
        </div>

        {/* PAGE CONTENT */}
        <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

          {loading ? (
            <p>Loading...</p>
          ) : (
            <>
              {/* CENTER COLUMN */}
              <div className="lg:col-span-2 space-y-8">

                {/* PROFILE SUMMARY */}
                <div className="bg-white rounded-2xl shadow-sm p-6 flex gap-6 items-center">
                  <div className="relative">
                    <img
                      src={
                        avatar ||
                        "https://ui-avatars.com/api/?name=" + user.name
                      }
                      alt="Avatar"
                      className="w-28 h-28 rounded-full object-cover border"
                    />

                    <label className="absolute bottom-1 right-1 bg-indigo-600 text-white p-2 rounded-full cursor-pointer hover:bg-indigo-700 shadow">
                      📷
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                    </label>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold text-gray-800">
                      {user.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      Member
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Joined {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* PERSONAL INFO */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-800">
                      Personal Information
                    </h3>

                    {!isEditing && (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
                      >
                        ✏️ Edit
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-500">Name</label>
                      {isEditing ? (
                        <input
                          className="w-full border rounded-lg px-3 py-2"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                        />
                      ) : (
                        <p className="font-medium">{user.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="text-sm text-gray-500">Email</label>
                      {isEditing ? (
                        <input
                          className="w-full border rounded-lg px-3 py-2"
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                        />
                      ) : (
                        <p className="font-medium">{user.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="text-sm text-gray-500">Role</label>
                      <p className="font-medium">Member</p>
                    </div>

                    <div>
                      <label className="text-sm text-gray-500">Joined</label>
                      <p className="font-medium">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex gap-4 mt-8">
                      <button
                        onClick={handleUpdate}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          setEditName(user.name);
                          setEditEmail(user.email);
                        }}
                        className="border px-6 py-2 rounded-lg"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="space-y-6">

                {/* ACHIEVEMENT */}
                <div className="rounded-2xl p-6 bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm">
                  <h3 className="text-lg font-semibold">
                    🌟 Fitness Star
                  </h3>
                  <p className="text-sm mt-2 opacity-90">
                    You’re maintaining great consistency. Keep it up 💪
                  </p>
                </div>

                {/* ACCOUNT ACTIONS */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Account
                  </h3>

                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between hover:text-indigo-600 cursor-pointer">
                      My workouts <span>›</span>
                    </li>
                    <li className="flex justify-between hover:text-indigo-600 cursor-pointer">
                      Workout reminders <span>›</span>
                    </li>
                    <li className="flex justify-between hover:text-red-500 cursor-pointer">
                      Log out <span>›</span>
                    </li>
                  </ul>
                </div>

              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
