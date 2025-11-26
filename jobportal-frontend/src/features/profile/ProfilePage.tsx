import { useEffect, useState } from "react";
import { getCurrentUser } from "../../services/auth";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser()
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <svg className="animate-spin h-7 w-7 text-indigo-600 mr-2" viewBox="0 0 24 24">
          ircle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"
          <path className="opacity-85" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
        <span className="text-indigo-700 font-bold text-lg">Loading profile...</span>
      </div>
    );
  }

  if (!user) {
    return <p className="text-center py-10 text-gray-500 text-lg font-semibold">User profile not found.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-white rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
      {/* Decorative Gradient */}
      <svg viewBox="0 0 100 100" className="absolute top-0 right-0 w-28 h-28 opacity-30 z-0">
        ircle cx="60" cy="40" r="40" fill="#a5b4fc" 
      </svg>
      {/* Profile Card */}
      <div className="flex flex-col md:flex-row items-center gap-8 z-10 relative">
        {/* Avatar */}
        <div className="shrink-0">
          <img
            src={user.profilePictureUrl || `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=4f46e5&color=fff&size=128`}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-indigo-200 shadow-md object-cover"
          />
        </div>
        {/* Info */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-3 justify-between mb-4">
            <h1 className="text-3xl font-extrabold text-indigo-900 flex items-center gap-2">
              {user.firstName} {user.lastName}
              <span className="text-base font-normal bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full ml-2">{user.role}</span>
            </h1>
          </div>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-gray-700">
              <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M16 12v1a4 4 0 01-8 0v-1M12 8v4m0-8a4 4 0 014 4v1a4 4 0 01-8 0V8a4 4 0 014-4z"/></svg>
              <span>{user.email}</span>
            </li>
            {user.phone && (
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M3 5v3a2 2 0 002 2h3V5a2 2 0 00-2-2H5a2 2 0 00-2 2zM6 10v7a2 2 0 002 2h8a2 2 0 002-2v-7H6z" /></svg>
                <span>{user.phone}</span>
              </li>
            )}
            {user.bio && (
              <li className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M4 17l6-6 4 4 6-6" /></svg>
                <span>{user.bio}</span>
              </li>
            )}
          </ul>
          {/* Add more fields such as skills, education, experience here */}
        </div>
      </div>
      {/* Edit Profile Button (future implementation) */}
      <div className="absolute top-6 right-6 z-20">
        <button
          className="px-5 py-2 font-bold rounded-lg bg-yellow-400 text-indigo-900 shadow hover:bg-yellow-300 transition text-sm"
          title="Edit profile (coming soon)"
          disabled
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
}
