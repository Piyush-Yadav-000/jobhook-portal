import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../../services/auth";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await loginUser({ email, password });
      localStorage.setItem("jwt", res.token);
      await login(res.token);
      if (res.role === "EMPLOYER") {
        navigate("/dashboard/employer", { replace: true });
      } else if (res.role === "JOBSEEKER") {
        navigate("/dashboard/jobseeker", { replace: true });
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      setError(err.message || "Login failed");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 via-white to-purple-50 px-2 py-8">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
        {/* Illustration */}
        <div className="bg-gradient-to-b from-yellow-50 via-white to-purple-50 md:w-1/2 flex flex-col justify-center items-center py-8 px-6 relative">
          <svg width="180" height="180" className="absolute top-2 right-2 opacity-20" viewBox="0 0 100 100">
            ircle cx="50" cy="50" r="48" fill="#a5b4fc"
          </svg>
          <img
            src="https://img.freepik.com/free-vector/mobile-login-concept-illustration_114360-135.jpg?w=400"
            alt="login graphic"
            className="w-48 h-48 object-contain z-10"
            loading="lazy"
          />
          <div className="mt-6 font-bold text-xl text-indigo-800 z-10">Welcome Back!</div>
          <div className="text-sm text-gray-500 text-center z-10">Sign in to access your Jobhook dashboard.</div>
        </div>
        {/* Login Form */}
        <div className="flex-1 py-10 px-7 md:px-12">
          <div className="mb-8 text-center">
            <span className="text-xl font-extrabold text-yellow-400 tracking-wide">Jobhook</span>
            <h2 className="text-3xl font-bold font-sans text-gray-900 mt-2 mb-1">Login</h2>
            <div className="text-gray-400 font-medium text-sm mb-4">
              Connecting talent with opportunities
            </div>
          </div>
          {error && <p className="text-sm text-red-600 mb-4">{error}</p>}
          <form onSubmit={handleSubmit}>
            <label className="block mb-2 font-semibold text-gray-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mb-6 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-200 transition"
              autoComplete="email"
              placeholder="you@email.com"
            />
            <label className="block mb-2 font-semibold text-gray-700">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mb-6 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-200 transition"
              autoComplete="current-password"
              placeholder="Enter password"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg shadow-md hover:shadow-xl transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          <div className="mt-5 text-gray-400 text-xs text-center">
            Not registered?{" "}
            <a href="/auth/register" className="text-yellow-500 hover:underline font-bold">Create account</a>
          </div>
        </div>
      </div>
    </div>
  );
}
