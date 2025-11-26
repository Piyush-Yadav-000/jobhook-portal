import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const profileLetter = user?.firstName?.charAt(0).toUpperCase() || "";

  return (
    <header className="w-full bg-white/90 border-b border-gray-200 shadow-sm sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        <div
          tabIndex={0}
          role="button"
          onClick={() => navigate("/")}
          onKeyDown={(e) => { if (e.key === "Enter") navigate("/"); }}
          className="flex items-center gap-2 cursor-pointer font-extrabold text-gray-900 text-2xl md:text-3xl tracking-tight select-none"
          aria-label="Go to homepage"
        >
          <span className="w-3 h-3 bg-yellow-400 rounded-full block shadow mr-1"></span>
          Jobhook
        </div>
        <ul className="flex items-center gap-8 font-semibold text-gray-700 text-base">
          <li>
            <Link to="/jobs" className="hover:text-yellow-500 transition">Jobs</Link>
          </li>
          {!user && (
            <>
              <li><Link to="/auth/login" className="hover:text-yellow-500 transition">Login</Link></li>
              <li><Link to="/auth/register" className="hover:text-yellow-500 transition">Register</Link></li>
            </>
          )}
          {user && (
            <>
              {user.role === "EMPLOYER" && <li><Link to="/dashboard/employer" className="hover:text-yellow-500 transition">Employer Dashboard</Link></li>}
              {user.role === "JOBSEEKER" && <li><Link to="/dashboard/jobseeker" className="hover:text-yellow-500 transition">Jobseeker Dashboard</Link></li>}
              <li>
                <div className="relative select-none" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen((v) => !v)}
                    onDragStart={e => e.preventDefault()}
                    className="flex items-center justify-center w-10 h-10 bg-yellow-400 text-white font-bold rounded-full shadow ring-2 ring-yellow-100 ring-offset-1 focus:ring-2 focus:ring-yellow-600 focus:outline-none transition"
                    aria-haspopup="true"
                    aria-expanded={profileOpen}
                    aria-label="Open profile menu"
                  >
                    {profileLetter}
                  </button>
                  {profileOpen && (
                    <div className="absolute top-12 right-0 w-56 bg-white rounded-2xl shadow-xl border border-gray-50 py-3 z-50 animate-fade-in">
                      <div className="px-5 pb-2 border-b border-gray-100">
                        <div className="font-semibold text-gray-700">{user.firstName} {user.lastName}</div>
                        <div className="text-xs text-gray-400 break-all">{user.email}</div>
                      </div>
                      <Link
                        to="/profile"
                        className="block px-5 py-2 hover:bg-yellow-50 text-gray-700 transition"
                        onClick={() => setProfileOpen(false)}
                      >Profile</Link>
                      <button
                        onClick={() => { setProfileOpen(false); handleLogout(); }}
                        className="w-full text-left px-5 py-2 text-red-500 hover:bg-yellow-50 transition"
                      >Logout</button>
                    </div>
                  )}
                </div>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
