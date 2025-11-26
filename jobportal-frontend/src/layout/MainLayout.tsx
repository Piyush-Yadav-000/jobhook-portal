import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function MainLayout() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const allowPublic = ["/", "/auth/login", "/auth/register", "/jobs"];
    if (!loading) {
      if (!user && !allowPublic.includes(location.pathname)) {
        navigate("/auth/login", { state: { from: location } });
      } else if (user && ["/auth/login", "/auth/register"].includes(location.pathname)) {
        if (user.role === "EMPLOYER") navigate("/dashboard/employer");
        else navigate("/dashboard/jobseeker");
      }
    }
  }, [user, loading, navigate, location]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-50 text-indigo-700 font-extrabold text-xl tracking-wider select-none">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow w-full mx-auto px-0 py-0">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
